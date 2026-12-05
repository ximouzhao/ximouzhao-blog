---
title: "进程被 kill 之后，Redis 里还剩什么？"
slug: "redis-persistence-rdb-aof"
date: 2026-08-14
updated: 2026-08-20
category: "技术分享"
tags: ["开发"]
summary: "用重启事故讲清 RDB、AOF 与 appendfsync 各自承诺的丢失窗口，以及混合持久化怎么选。"
cover: "/images/posts/redis-persistence-rdb-aof/cover.png"
draft: false
---
> 🛒 单机 Redis 扛着购物车、登录 session 和商品缓存。运维重启机器，或进程被 kill 之后，有人发现购物车「没了」，有人发现「差点没了」。本文只回答一件事：进程没了之后，磁盘上还能剩什么、丢多少取决于什么配置。缓存怎么写穿、穿透击穿雪崩是另一类问题——同站另有一篇讲缓存策略的文章；这里不重复那一套。整张压力地图见[从单机到分片](https://ximouzhao.com/article/redis-standalone-to-cluster)。

系列压力阶梯（全系列同一张图；本篇钉住「落盘(A1)」）。整图说明见[从单机到分片](https://ximouzhao.com/article/redis-standalone-to-cluster)。

```mermaid
flowchart LR
  A["单机内存"] --> B["淘汰(A4)"]
  B --> C["落盘(A1)"]
  C --> D["主从+Sentinel(A2)"]
  D --> E["16384槽(A3)"]
```

### 重启之后，购物车为什么「没了」？

事故现场通常很像这样：App 一直在写 Redis，监控里命令都成功了；进程一没，再连上来，键空间却空了一截，甚至整库空了。

先分清三个角色，后面整篇文章都围着它们转：

- **你 / App**：发出 `SET`、`HSET` 等写命令，等 Redis 回成功。
- **Redis 进程内存**：真正对外服务的那份数据；进程没了，这份就没了。
- **磁盘上的持久化文件**：可选的 RDB / AOF；只有它们在，重启才有机会「把库装回来」。
「写成功了」往往只表示：**内存里已经改完，并且客户端拿到了应答**。它**不等于**「磁盘上已经安全留下了同一笔写」。若当时没开持久化，或持久化的丢失窗口刚好盖住了事故时段，你就会看到购物车「没了」或「差点没了」。

### 数据先在内存里，落盘是第二件事

Redis 默认是内存数据库：读、写、过期、淘汰都先在内存里完成。持久化（Persistence，把内存状态落到磁盘以便崩溃后恢复）是可选能力，不是「每条写命令自动双写到盘」的隐含承诺。

官方可选组合很直接：只开 **RDB**、只开 **AOF**、都不开，或 **RDB + AOF** 一起开。都不开时，进程被 kill 或机器重启后，内存数据就没了——磁盘上没有可加载的恢复源。

一次普通写入的因果链是：

```mermaid
sequenceDiagram
    participant App as "你 / App"
    participant Mem as "Redis 内存"
    participant Disk as "磁盘 RDB/AOF"

    App->>Mem: 写命令（如 SET 购物车）
    Mem-->>App: 应答成功（ACK）
    Note over Mem,Disk: 落盘是另一条路径，可关、可延迟、可按策略刷盘
    Mem-->>Disk: 可选：按 RDB 快照或 AOF 追加
```

读这张图时抓住一点：**ACK 发生在内存侧**。磁盘侧是否跟上、跟上多少，由你有没有开持久化、以及 appendfsync / 快照节奏决定。持久化**不**把 Redis 变成「每次写都强同步到盘才回包」的引擎——除非你显式选了最严的 AOF 刷盘策略，且仍要接受性能代价。

### RDB 快照能救什么、救不了什么？

**RDB（Redis Database，点时间快照）** 是把某一时刻的内存数据集写成一个紧凑的二进制文件。它适合备份、适合较快地从快照恢复；官方也强调它用 fork() 拉起子进程去做落盘，父进程继续对外服务。

它能救的是：**最后一次成功快照那一刻**的全库样子。进程被 kill 后，若磁盘上还有这份文件，重启可以把库装回快照点。

它救不了的是：**两次成功快照之间**发生的全部写入。若你依赖「每隔一段时间存一次」，崩溃刚好落在两次保存中间，那几分钟（或你配置的间隔）里的购物车变更就会丢。RDB **不**承诺「刚 ACK 的那一笔一定进盘」；它只承诺「有一份可用的历史切片」。

另外，fork() 会带来短暂的资源压力（父子共享页、写时复制），高写入负载下可能抖一下——这是机制成本，不是「开了 RDB 就零代价」。

### AOF 是在记「做过的写」，还是保证「永不丢」？

**AOF（Append Only File，仅追加文件）** 把写命令追加进日志；恢复时重放这些命令，重建数据集。AOF 还会做 rewrite（重写）：在合适时机生成一份更短、但仍等价的命令集，避免日志无限膨胀。

AOF 记的是「做过的写」，不是口头上的「永不丢」。真正决定丢失窗口的，是配置项 appendfsync（把 AOF 刷到磁盘的策略）：

| appendfsync | 大致做什么 | 崩溃时可能丢什么 | 代价直觉 |
| --- | --- | --- | --- |
| always | 每条写都 fsync | 官方称最安全；仍受盘/系统故障边界约束 | 最慢 |
| everysec | 大约每秒 fsync | 官方说明：可能丢掉约 1 秒的数据 | 常用折中 |
| no | 交给操作系统决定何时刷盘 | 窗口依赖内核与负载；勿写成「固定总是 N 秒」 | 通常更快、更不可控 |

所以：AOF **缩小**了相对纯 RDB 间隔的丢失窗口，尤其是 everysec / always；它**不**等于分布式强一致，也**不**等于「App 收到 ACK 后，副本 / 别的机器上也一定有这份写」（那是复制话题）。

<details class="notion-toggle">
<summary>appendfsync no 为什么不能写死「Linux 总是 30 秒」？</summary>

官方文档会提到：在 appendfsync no 时，刷盘时机由操作系统决定，并举例 Linux 上常见量级可能到约 30 秒量级。那是说明「窗口可以很大、且不由 Redis 精确保证」，不是给你一张「永远 30 秒」的 SLA。选型时请写成：依赖 OS / 内核刷新行为，丢失窗口不可用固定秒数硬编码进事故预案。

</details>

### 为什么常建议 RDB+AOF 一起开？

当 **RDB 与 AOF 同时启用** 时，官方重启加载规则是：优先用 **AOF**，因为它通常更完整（覆盖到更近的写入）。决策可以画成：

```mermaid
flowchart TD
    Start["进程重启，准备装库"] --> Both{"磁盘上同时有 RDB 和 AOF？"}
    Both -->|"是"| LoadAOF["优先加载 AOF"]
    Both -->|"否"| OnlyOne{"只有哪一种？"}
    OnlyOne -->|"仅 AOF"| LoadAOF2["加载 AOF"]
    OnlyOne -->|"仅 RDB"| LoadRDB["加载 RDB 快照"]
    OnlyOne -->|"都没有"| Empty["空实例：内存从零开始"]
    LoadAOF --> Ready["对外服务"]
    LoadAOF2 --> Ready
    LoadRDB --> Ready
    Empty --> Ready
```

耐久性真的重要时，官方更倾向 **两者一起开**：AOF 负责更细的恢复粒度，RDB 仍适合备份与某些重启/运维路径。文档也会提醒：在部分备份与重启相关考量上，不宜把「只开 AOF」当成唯一习惯——具体取舍以当前版本文档为准，但主结论可以收成一句：**要尽量剩数据，优先 RDB+AOF，而不是赌单一机制**。

双开**不**消灭丢失窗口：AOF 仍受 appendfsync 约束；RDB 仍只保证快照点。它改善的是「恢复用哪份更完整、备份与日常落盘怎么分工」，不是「从此零丢失」。

> ⚠️ 还有一个比「本机丢几秒」更狠的坑：若 **master 没开持久化**，又被自动拉起成空实例，副本可能跟着同步这份「空主」，把原来还在的数据冲掉。单机持久化解决不了复制拓扑里的这个问题；系列下一篇会专门讲复制与 Sentinel。现在只要记住：无持久化 + 自动重启，危险面比「本机购物车丢了」更大。

### Redis 7 之后 AOF 文件长什么样？

若你的 Redis **≥ 7.0**，AOF 不再只是「一个越写越长的 append 文件」这一种心智：官方采用 **multi-part AOF（多文件 AOF）**——通常包括 base、增量（incremental）以及 **manifest（清单）** 来描述如何组装恢复。运维时要按版本文档看待目录与文件集合，而不是只盯一个 `.aof` 文件名。

<details class="notion-toggle">
<summary>多文件 AOF 对你运维意味着什么？</summary>

恢复时 Redis 按 manifest 把 base 与增量部分拼成完整重放输入。备份、拷贝实例目录、做磁盘容量规划时，要按「一组相关文件」处理，避免只复制了其中一部分却以为「AOF 齐了」。版本低于 7 时，不要把「multipart」当成你环境里的默认事实；升级前后对照官方 Persistence 文档。

</details>

<details class="notion-toggle">
<summary>（非通用）Redis ≥ 8.10 的 BACKUP 命令族</summary>

官方 Persistence 文档提到 **BACKUP** 相关能力出现在较新版本（≥ 8.10.0）。它不是「所有线上 Redis 都已具备」的默认工具，也**不应**写进「你今天必须怎么选 RDB/AOF」的主结论。若你的版本够新，再单独对照该版本文档评估是否纳入备份流程。

</details>

### 你该怎么选：缓存可丢 vs 必须尽量剩

回到购物车场景：先问数据**丢了能不能从别处重建**，再选持久化强度。

- [ ] **商品缓存、可回源的读模型**：丢了能打回数据库重建 → 可以接受较弱持久化，甚至（在充分理解风险后）不为「缓存层」追求最强耐久；但仍要警惕上一节的「空主拖死副本」。
- [ ] **购物车 / session 等不好立刻重建、丢了直接伤体验或登录态**：至少认真评估 **AOF**，常用折中是 appendfsync everysec（官方：可能丢约 1 秒）；更不能丢再评估 always 与性能。
- [ ] **耐久性重要**：优先 **RDB + AOF**；重启时按官方规则偏向加载更完整的 AOF，RDB 继续承担备份/运维角色。
- [ ] **只开 RDB**：接受「两次快照之间的写入可能整段丢」；适合你明确只要点时间备份、能容忍分钟级窗口的场景。
- [ ] **只开 AOF**：可以，但请对照官方关于备份与重启的建议，不要把它当成「已经覆盖 RDB 全部用途」的自动结论。
- [ ] **版本门控**：≥7 按 multi-part AOF 运维目录与文件集合（具体见上一节 Toggle）。
- [ ] **范围外**：托管云厂商控制台专有行为、本机「感觉很快所以一定没丢」——都不能替代上述配置事实。
> 进程 ACK 的是内存；磁盘承诺的是你配置的丢失窗口。

### 一句话收束

你写入 → Redis **内存**先改并应答 →（可选）**RDB** 留下点时间切片、**AOF** 按 appendfsync 追加写日志 → 进程被 kill 后，能恢复的只有磁盘上那份，且窗口由快照间隔与刷盘策略决定 → 双开时重启更偏 AOF；无持久化的自动拉起还可能在复制场景里放大成空主事故。缓存策略（怎么跟数据库配合）是另一篇文章的问题；本文只钉死「崩溃后磁盘上还剩什么」。

<details class="notion-toggle">
<summary>来源与更深阅读</summary>

证据复核日期：2026-08-14。

主文档（持久化选项、RDB、AOF、appendfsync、双开加载偏好、≥7 multi-part AOF、BACKUP 版本门控）：[https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/](https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/)

复制文档（无持久化 master 自动重启可能清空已同步副本的警告）：[https://redis.io/docs/latest/operate/oss_and_stack/management/replication/](https://redis.io/docs/latest/operate/oss_and_stack/management/replication/)

系列下一篇将展开：异步复制、丢失窗口与 Sentinel 自动切换——与本文的「本机磁盘还剩什么」衔接，但不替代持久化选型。

</details>
