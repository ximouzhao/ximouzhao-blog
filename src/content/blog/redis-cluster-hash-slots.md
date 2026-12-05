---
title: "Redis 扩容靠的不是一致性哈希：16384 个槽如何托住水平扩展？"
slug: "redis-cluster-hash-slots"
date: 2026-08-15
updated: 2026-08-20
category: "技术分享"
tags: ["开发"]
summary: "纠正「Redis=一致性哈希」的常见误解，讲清 16384 哈希槽、hash tag、MOVED/ASK 与常见 3+3 部署边界。"
cover: "/images/posts/redis-cluster-hash-slots/cover.png"
draft: false
---
> 💡 购物车与商品缓存已经塞满一台 Redis。你会立刻想到「上一致性哈希（Consistent Hashing）环」——但官方 Redis Cluster 明确说：它不用一致性哈希，而用固定的 16384 个哈希槽（hash slots）。本篇接在 [持久化](https://ximouzhao.com/article/redis-persistence-rdb-aof) 与 [复制 / Sentinel](https://ximouzhao.com/article/redis-replication-sentinel) 之后，讲水平扩展这一层承诺什么、不承诺什么。整张地图见[从单机到分片](https://ximouzhao.com/article/redis-standalone-to-cluster)。

系列压力阶梯（全系列同一张图；本篇钉住「16384槽(A3)」）。整图说明见[从单机到分片](https://ximouzhao.com/article/redis-standalone-to-cluster)。

```mermaid
flowchart LR
  A["单机内存"] --> B["淘汰(A4)"]
  B --> C["落盘(A1)"]
  C --> D["主从+Sentinel(A2)"]
  D --> E["16384槽(A3)"]
```

### 单机内存不够时，你以为会做「一致性哈希」

一台 master 内存触顶之后，常见直觉是：把键空间切到多台机器上，用一致性哈希环减少「加减节点时整库搬家」。很多客户端或代理分片方案确实走这条路。

Redis Cluster 的官方答案不同：不使用一致性哈希，而是把键空间切成固定数量的哈希槽，再把槽分配给各 master。扩容、缩容时移动的是「槽」（及其上的键），不是重新在环上找邻居。

> ⚠️ 记住边界：社区口头常说「Redis 用一致性哈希」——那通常指客户端/代理自建分片。官方 Cluster 协议明确否定一致性哈希，主机制是 16384 个哈希槽。

开篇先对照两种切法（对比客户端/代理思路 vs Cluster；不涉及任何具名代理的具体算法）：

| 维度 | 客户端 / 代理一致性哈希（常见对比） | Redis Cluster（官方） |
| --- | --- | --- |
| 切分对象 | 按哈希环把键映射到节点 | 固定 16384 哈希槽，键先入槽再跟槽走节点 |
| 加减节点 | 环上邻居范围变化；实现各异 | 在节点间搬迁部分槽，无需停服切分 |
| 多键命令 | 取决于你的分片约定 | 同一命令 / 事务 / Lua 涉及的键须同槽 |
| 路由谁负责 | 客户端或代理算节点 | 客户端算槽；连错则节点返回重定向，默认不代答 |

你这边的 App 仍直接连 Redis；要换的是「怎么知道某个键在哪台机器」，以及「多键操作能不能跨机」。

### 官方 Cluster 到底怎么切键空间？

键空间被切成 16384 个哈希槽。每个 master 负责其中一部分。稳定时，一个槽只由一个 master 服务（其副本可在读扩展场景下提供可能滞后的副本读）。

映射公式是：哈希槽 = CRC16(键) mod 16384（CRC16 取 XMODEM 变体；实现上常用低 14 位，等价于对 16384 取模）。

```mermaid
flowchart LR
  K["键名"] --> C["CRC16"]
  C --> S["槽号 0..16383"]
  S --> N["负责该槽的 master"]
```

举例：三节点起步时，槽可以按区间分给 Node A / B / C；加 Node D 时，从 A、B、C 各挪一部分槽过去即可。挪槽可以在线进行：移动的是槽归属与槽内键，不是「把整台机器从环上摘掉再重哈希一切」。

客户端侧的因果链是：

1. App 给出键名。
2. 客户端（或你自己）按公式算出槽。
3. 查本地「槽 → 节点」映射，直连对应节点。
4. 映射过期或连错时，节点用重定向把你纠正回来（下一节）。
节点之间另有集群总线（cluster bus）做故障检测与配置传播；客户端只应打命令端口，不要去打总线端口。

### `{user:42}` 在救什么？又会制造什么热点？

多键命令、事务、Lua 脚本在 Cluster 里有硬约束：一次执行里涉及的所有键必须落在同一个哈希槽。否则节点会拒绝这类跨槽操作。

哈希标签（hash tag）就是为同槽而生的例外规则：若键名里出现成对的花括号，且 `{` 与其后第一个 `}` 之间有至少一个字符，则只哈希花括号内的子串来算槽。

因此 `user:{123}:profile` 与 `user:{123}:account` 保证同槽，可以一起做多键操作。官方示例里，`{user1000}.following` 与 `{user1000}.followers` 同理。

规则也有「看起来有花括号其实无效」的情况：例如中间为空的标签，整键照常哈希。写键名时要按规范核对，不要凭感觉。

它救的是：购物车里「同一用户的多条相关键」要原子或同次脚本处理。它制造的风险是：若大量热键共用同一个标签（例如全站都用 `{shop}`），它们会挤进同一槽、同一 master——水平扩展在容量上失效，热点仍然打在一台机器上。

标签是「强制同槽」的工具，不是「自动打散热点」的工具。

### 连错节点时，MOVED 和 ASK 差在哪？

Cluster 节点默认不代理请求。你连到「当前不负责该槽」的节点时，它返回重定向错误，让客户端改连。两种重定向语义不同：

```mermaid
flowchart TD
  Client["客户端发命令"] --> Node["某 Cluster 节点"]
  Node --> Check{"该槽归我管吗?"}
  Check -->|"稳定且归别人"| Moved["MOVED：永久改映射，下次直连新节点"]
  Check -->|"槽正在迁出/迁入"| Ask["ASK：仅下一次，先发 ASKING 再打目标"]
  Moved --> Update["更新本地槽表"]
  Ask --> Once["不更新槽表为永久归属"]
```

- MOVED：集群认为该槽已经（或应被视作）由另一节点长期负责。客户端应更新本地「槽 → 节点」映射，后续直接打新地址。
- ASK：常见于槽正在从 A 迁到 B 的窗口。A 上若键已不在本地，会让你这一次去 B 试；客户端应对 B 先发 ASKING，再发原命令，且不要把槽永久改记到 B。迁完之后才会出现 MOVED，再固化映射。
成熟的 Cluster 客户端会在启动和收到 MOVED 时刷新槽表（例如用 CLUSTER SLOTS / CLUSTER SHARDS），平时直连正确节点，把重定向变成偶发事件。若客户端既不懂 MOVED 也不懂 ASK，就不能算完整的 Cluster 客户端。

<details class="notion-toggle">
<summary>迁槽期间多键操作为什么可能看到 TRYAGAIN？</summary>

即使所有键名义上同槽，迁槽过程中键可能暂时一部分还在源节点、一部分已在目标节点。此时针对「不存在或已拆开」的多键操作可能返回 TRYAGAIN：客户端可稍后重试，或把错误上报给调用方。单键操作在迁槽期间仍可按 MOVED/ASK 规则继续；迁槽结束后，该槽上的多键操作恢复可用。

</details>

### 为什么多键事务/Lua 在 Cluster 里动不动就报错？

根因通常不是「事务坏了」，而是跨槽。

- `MSET a 1 b 2`：若 a 与 b 算出不同槽 → 失败。
- MULTI / EXEC 包住多键、或 Lua 里访问多个键：同样要求整次执行落在同一槽。
- 没有共同哈希标签、又按业务随意起名的键，很容易散落在不同槽。
可行路径只有两条：

1. 把必须一起动的键设计进同一哈希标签；或
2. 改成多次单键命令，由应用自己拼一致性（并接受失去单次多键原子语义）。
从「能跑的单机 Redis」迁到 Cluster 时，官方也把「多键且无相同标签」列为必须改应用的一类。Pipeline 减的是往返次数，不取消同槽约束；同槽细节若要展开，属于客户端效率专题，本篇只钉住 Cluster 的硬边界。

### 生产常见 6 节点在防哪些挂法？

最小可运行的 Cluster 需要至少 3 个 master（多数派故障判定与选举需要足够的 master）。生产上官方强烈建议 6 节点：3 个 master + 3 个 replica（每个 master 一根副本）。

```mermaid
flowchart TB
  subgraph masters ["3 masters 分摊 16384 槽"]
    A["Master A"]
    B["Master B"]
    C["Master C"]
  end
  subgraph replicas ["3 replicas"]
    A1["Replica A1"]
    B1["Replica B1"]
    C1["Replica C1"]
  end
  A --> A1
  B --> B1
  C --> C1
```

这套拓扑在防什么：

| 挂法 | 大约会发生什么 |
| --- | --- |
| 单个 master 挂 | 对应 replica 可被提升，该槽区间继续服务 |
| 某 master 与其唯一 replica 同时挂 | 这些槽无法服务；覆盖不全时集群可能拒写（视配置） |
| 少数派网络分区 | 少数侧写窗口有上限；多数侧在超时后可选举并恢复可用 |

可用性条件可以记成：多数 master 可达，且每个故障 master 至少还有可达副本可顶上。副本迁移（replicas migration）还能在「某个 master 变孤儿」时，从「副本较多」的 master 挪一根副本过去，降低「先后两次单点故障打穿同一分片」的概率——但若一对 master+replica 同时没了，槽仍会空洞。

对比上一篇的 Sentinel：Sentinel 解决的是单分片自动切主；当你确认「数据集已经装不进一台 master」时，才需要 Cluster 这种按槽水平切开的拓扑。

### Cluster 承诺可用性，不承诺你刚写入永不丢

官方写得很直：Redis Cluster 不保证强一致性（strong consistency）。在特定故障下，已经向客户端确认（acknowledged）的写入仍可能丢失。

主因与 [复制篇](https://ximouzhao.com/article/redis-replication-sentinel) 同源：主从复制默认是异步的。典型顺序是：

1. 客户端写到 master B；
2. B 先回复 OK；
3. B 再把写传播给副本。
若 B 在传播前崩溃，且未收到该写的副本被提升为新主，这次已确认写入就没了。WAIT 可以把「等副本确认」做进路径，降低丢失概率，但官方仍明确：即便使用同步复制语义，Cluster 也不因此变成强一致。

另一类窗口出现在网络分区：客户端与少数派（含某 master）困在一侧时，仍可能短暂写入；多数派超时后提升副本，少数派上的写入会丢。节点超时（cluster-node-timeout）既约束「多久算失败、可被 failover」，也约束少数派「多久之后停止接受写入」——因此丢失窗口有上限，但上限之内的已确认写并不安全。

所以：Cluster 帮你把键空间摊到多机，并在「多数派 + 有副本可顶」时维持分片可用；它不把「写成功回包」升级成跨故障的永不丢承诺。需要更窄丢失窗口时，仍要回到持久化策略与复制确认（见系列前文），并在业务层接受最终一致或补偿。

### 因果收束：从「环」到「槽」

你以为扩容靠一致性哈希环；官方 Cluster 用的是固定 16384 槽：键 → CRC16 → 槽 → 节点。哈希标签把多键拧进同槽，也会把热点拧进同槽。连错节点时，MOVED 改永久映射，ASK 只改下一次（配合 ASKING）。多键事务与 Lua 报错，多半是跨槽。生产常见 3+3 防的是单 master 挂；主从双挂仍会让槽不可用。可用性有条件，已确认写入在异步复制与分区下仍可能丢。

上线前可自检：

- [ ] 客户端是 Cluster 感知的，能处理 MOVED 与 ASK
- [ ] 必须同事务 / 同 Lua 的键已用哈希标签对齐，并评估热槽
- [ ] 至少 3 个 master；生产按 3 master + 3 replica 部署，且故障域分开
- [ ] 业务接受「非强一致」；关键写结合持久化与复制确认策略
- [ ] 迁槽 / 扩容窗口预留重试（含可能的 TRYAGAIN）
<details class="notion-toggle">
<summary>Sources</summary>

证据复核日期：2026-08-15。

Scale with Redis Cluster：[https://redis.io/docs/latest/operate/oss_and_stack/management/scaling/](https://redis.io/docs/latest/operate/oss_and_stack/management/scaling/)

Redis cluster specification：[https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/](https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/)

系列前文：[https://ximouzhao.com/article/redis-persistence-rdb-aof](https://ximouzhao.com/article/redis-persistence-rdb-aof) · [https://ximouzhao.com/article/redis-replication-sentinel](https://ximouzhao.com/article/redis-replication-sentinel)

</details>
