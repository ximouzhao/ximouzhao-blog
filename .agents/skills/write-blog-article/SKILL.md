---
name: write-blog-article
description: End-to-end 95-point technical writing and diagram-first workflow for ximouzhao-blog (Astro 5 + MDX + Mermaid v11 + inline SVG + KaTeX). Enforces single ABT spine, 4 genre archetypes, 70/20/10 asymmetric depth budget, Read-See-Play visual architecture, Show-the-Wire physical evidence, 1-concept-per-beat pacing, sparse signal budget, and 8 binary pre-publish gates. Use whenever creating a new blog post, rewriting/polishing an existing post, or turning a complex topic into a high-craft explainer.
---

# Write Blog Article — 95 分技术写作与图解工作流

核心理念：**文章读起来“没重点、很空”，从来不是文笔问题，而是“百科平铺 + 隐藏全貌的伪交互 + 零一手实证 + 过度排版信号”共同导致的认知失焦。**

写出一篇让人读完、收藏并愿意截图转发的好文，靠的是四件事：**做减法（单一主轴）、造梯度（70/20/10 主峰）、画全景（Read → See → Play）、亮实证（Show the Artifact / Wire）**。

> **跨领域与系列专栏联动**：
> - 若要规划多篇循序渐进的系列专栏（系统底层、LeetCode 算法、职场英语等），请先执行 `.agents/skills/plan-blog-series/SKILL.md`。
> - 若撰写**非后端系统**题材（如 **LeetCode 算法思维**、**职场英语与跨文化沟通**、**科技评测与理性生活**），请同步读取同目录 [domain-packs.md](./domain-packs.md) 切换对应领域的实证载体、视觉图型与溯源标准，底层 8 条硬门禁与单步坡度铁律完全通用。

---

## 阶段一：立项定调与事实锚定（Scope, Spine & Fact Gate）

动笔前先在思路或对话中敲定 5 件事（简明列出，不搞形式主义长文档）：

### 1. 锁定唯一 Diátaxis 象限
在 **Explanation（解释机制）**、**How-To（实战指南）**、**Reference（参数速查）**、**Tutorial（零基础上手）** 中**只选一个**。绝不把机制深挖写成参数百科，也不把实战选型写成抽象理论导论。

### 2. 选定 4 类高分体裁原型之一

| 体裁原型 | 开篇与 TL;DR 策略 | 65%–70% 主战场节奏 | 必配核心视觉骨架 | 反套路收尾 |
| :--- | :--- | :--- | :--- | :--- |
| **1. 机制 / 事故深挖**<br>Mechanism & Incident Deep-Dive | **禁用剧透式 `<TlDr>`**。直接甩带时间戳的故障现场、异常指标或 3–5 行报错/抓包日志撕开信息缺口 | 异常现象 → 抛出并证伪最自然的直觉猜想 → 击穿核心竞态与底层不变量 → 护栏与复现验证 | 全景 `sequenceDiagram` / `stateDiagram-v2` / 内存缓冲 SVG + 真实终端/日志 Trace | 首尾闭环（回到开篇现场一眼看透根因）+ 3–5 条可复制排障/核对命令 |
| **2. 架构权衡 / 工程思辨**<br>Tradeoff & Architecture Essay | **SCQA + 前 200 字亮锋利立场**（*Bold, But True*）；不写四平八稳导语 | 钢人论证（公平呈现反方最强理由）→ 拆穿 1–2 个隐藏约束（尾延迟/分区/运维税）→ 诚实暴露己方死穴 | 硬阈值对比矩阵、故障域拓扑小多图、临界曲线；正文严守因果散文 | 二元决策铁律：满足哪些硬条件选 A，跨过哪条线绝不选 A |
| **3. 实战选型 / 决策指南**<br>Practical Decision & How-To | **严格结论先行**（允许文首放 `<TlDr>`）：先划清适用前提，30 秒内给 80% 场景通用的 Golden Path | 按生产踩坑风险推进：默认最佳实践 → 集中打穿 3–4 个高频翻车点（错 vs 对 Diff）→ 边缘细节外链 | 精简决策流 `flowchart TD`（≤7 节点）+ 最小可运行配置 + 正反 Diff | 上线前 5 项硬核 Checklist（每项附验证命令与合格输出） |
| **4. 硬核科普 / 心智模型**<br>Conceptual Explainer | **禁用抽象定义与 `<TlDr>`**。用零门槛生活悖论或反常识现象撬动好奇心 | 单一贯穿隐喻 → 构造最简 1.0 玩具模型 → 故意让它撞墙，逐步逼出 2.0/3.0 真实机制 | 同画幅逐层演进图（在同一视觉骨架上叠加模块与冲突点） | 心智模型迁移到意外的相邻领域，留余韵而非写“综上所述” |

### 3. 写死一句 ABT 单一主轴（Single ABT Spine）
用一句话钉死全文脊柱，并遵循**“切口极窄，切口之内打穿”（Narrow Scope, Complete Closure）**：

> “[A 常规认知或默认做法]，**但是**在 [B 具体物理边界或故障条件] 下必然崩塌，**因此**真正起作用的核心机制与护栏是 [T 唯一可迁移洞察]。”

- **边界外狠砍**：对 B→T 闭环无直接贡献的支线（如产品功能清单、跨篇对比）整节砍掉，仅在合适处留一句外链。
- **主问题内闭环**：属于主问题自身的真实致命路径必须 MECE 覆盖，绝不漏掉线上真会出事的另一半。

### 4. 规划 70 / 20 / 10 非对称篇幅预算
- **~20%**：立住具体现场、引入朴素 baseline 并亲手看着它撞墙（Bottom-Up 演进，留存证伪过程，绝不“天降架构”）。
- **~70%（硬底线 55%–70%）**：全部重火力与最重静态全景图集中在 B→T 的 **1–2 个核心主峰章节**。严禁各 H2 均摊 10%–15% 篇幅的百科大纲式平均主义。
- **~10%**：边界护栏、上线核对卡与闭环收尾。

### 5. 建立一手事实核验表（Claim Matrix）
- 凡涉及**价格、版本号、模型 ID、Benchmark、云配额、协议/源码行为、配置键名、真实报错字符串与日志格式**，必须先核验一手权威来源（官方文档 URL、RFC、论文或源码 `path:line`）。
- 时效性结论（价格、榜单、政策）写明核验日期与适用口径（例：“截至 2026 年 12 月”）。
- **红线**：未核验数字宁可显式标注不确定性或指向官方价目表，绝不凭记忆编造，不跨口径排榜，不拿虚构数据冒充线上真实日志。

**原创与零幻觉硬红线（版权安全 + 事实溯源）**：
- 100% 原创正文、案例与图表，绝不搬运或洗稿任何图书、付费专栏或第三方博客原文/原图；
- 技术事实仅溯源一手官方文档、开源源码、RFC 或公开学术/工程原文，并在文末标明出处与核验日期；
- 演示场景与估算量级必须显式标明，绝不把编造数字包装成“真实生产压测”；
- 发布前必须过独立事实核查，存疑宁删不编。

### 6. 选择文件格式（`.md` vs `.mdx`）
- **优先 `.md`**：Mermaid v11（含 `%% title:` 自动图题与 SVG Lightbox）+ 标准 Markdown 足以写出 95 分硬核长文。
- **升级 `.mdx`**：仅当需要 `<Figure>` 包裹定制内联 SVG（`src/components/diagrams/`）、`<DeepDive>`、`<CompareGrid>`、`<Tabs>`、`<TlDr>`（仅限允许体裁）或真交互参数沙盒时使用。组件只服务于降低认知负荷，绝不为了“排版丰富”套壳。

---

## 阶段二：视觉骨架先行（Visual-First — Read → See → Play）

**写正文之前，先敲定并画出全文所有核心静态全景图。**

### 1. Read → See → Play 铁律（彻底封杀伪交互）
- **Read & See（静态全景图做第一性骨架，承担 90%+ 理解）**：凡涉及多角色并发、时间竞态、状态机流转、内存/缓冲偏移或故障域隔离，**必须先给默认全展开的静态全景图**。图负责呈现“同一时刻谁在干什么、先后顺序与重叠故障窗在哪”，紧邻正文负责解释因果并显式回指图中步骤/指针。
- **Play（真交互仅允许两种增量，绝不替代全景图）**：
  1. **可调参数沙盒（Direct Manipulation）**：空间模型常驻屏幕，读者拖动 1–3 个真实变量（如断连秒数、存活节点数）实时触发临界故障点。
  2. **常驻画布累积聚焦**：完整架构/时序画布始终可见，步进控件仅高亮当前路径、淡化其余部分，绝不隐藏历史状态。
- **明确封杀**：**严禁使用 `<StepWalkthrough>` 或任何“点一次只露一步”的文字轮播卡、手风琴、隐藏 Tab 来替代时序图或状态机。**隐藏上一步会触发瞬时信息效应（Transient Information Effect），直接摧毁工作记忆对并发错位的直觉把握。

### 2. 图型决策矩阵（Diagram Selection Matrix）

| 认知任务 / 内容形态 | 必须选用的图型 | 推荐载体 | 严禁的偷懒替代 |
| :--- | :--- | :--- | :--- |
| 多角色跨时间交互、并发竞态、网络握手、故障切换与丢写窗 | `sequenceDiagram`（带 `autonumber` + 红色 `rect` 标故障窗） | Mermaid v11（需对角延迟线时用定制 SVG） | 严禁用纯文字或 `<StepWalkthrough>` 轮播替代 |
| 协议或节点生命周期状态跃迁（如 SDOWN→ODOWN→Failover） | `stateDiagram-v2`（箭头显式标注守卫条件） | Mermaid v11 | 严禁只用无序列表口述状态转移 |
| 内存/磁盘布局、环形缓冲区、字节偏移、报文位图、故障域小多图 | 定制内联 SVG（真实刻度、指针、有效/覆盖区或左右小多图） | `src/components/diagrams/*.astro`（零 JS） | 严禁只口头比喻或用扁平 `flowchart LR` 凑数 |
| 选型分支、排障决策树 | 精简 `flowchart TD`（**≤ 7 节点**，单节点 ≤ 12 字） | Mermaid v11 | 严禁画出 >10 个框的蜘蛛网 |
| 真实命令、返回码、配置阈值与故障日志实证 | Annotated Terminal Trace（行尾精准语义注释） | Shiki 代码块 | 严禁只用抽象话术转述结果 |

### 3. 大师级制图 4 条卫生铁律
1. **60-30-10 配色与眯眼测试**：60% 中性骨架色，30% 区分角色与正常路径，**仅 10% 高饱和红/橙色留给全场唯一故障点、丢写窗或溢出区**。眯眼看 2 秒应直指病灶。
2. **直接标注消灭分离图例**：把 `offset = 10,850,000`、`3ms 丢写窗口`、`已被覆盖` 直接贴在箭头或色块旁，消除眼球往返折返。
3. **小多图替代蜘蛛网大图**：并排画 2 张各 4 节点的对比小图（如“3 节点容错 vs 2 节点挂 1 即瘫”），绝不把 15 节点塞进一张交叉大图。
4. **每图必配结论型图题**：禁止写“图 1：Redis 主从复制示意图”；必须写成读者扫一眼就能带走的论点（例：“图 1：Master 写完内存即 ACK，复制流尚在途中宕机导致 40 字节已确认写入丢失”）。

---

## 阶段三：撰写规范、信号预算与组件语法（Drafting & Signal Budget）

### 1. 体裁分流的 TL;DR 与开篇
- **机制/事故深挖** & **硬核科普**：**严禁文首剧透式 `<TlDr>`**。开篇直接抛异常现场、报错 Trace 或生活悖论，用信息缺口把读者拉进推导。
- **实战选型/决策指南**：允许且推荐在适用前提之后立即给出 `<TlDr>` 或 30 秒 Golden Path。
- **架构权衡/工程思辨**：SCQA 切入，前 200 字亮出 *Bold, But True* 判断。

### 2. Show the Wire + 观点锋利但划清边界
- **150–200 字物理锚点铁律**：每条核心论断之后 **150–200 字内**，必须落地至少一个不可辩驳的一手物理锚点——可复制的真实命令与返回码、精确到字节/毫秒的偏移与临界算式、带时间戳的真实日志，或 15–30 行最小可运行代码。
- **至少 ≥2 处认知翻转**：主动立起读者最自然的直觉误解（“以为补上 X 就稳了”），再拿物理约束当面击穿它（“但在条件 Y 下依然崩塌”）。
- **Bold, But True + 翻车诚实度**：绝不写“各有优劣，请结合业务场景综合评估”。给出可证伪的条件与临界阈值，并诚实写明推荐方案上线后的失效边界、代价与监控/熔断护栏。

### 3. 单步坡度控制与术语按需出场（1-Concept-Per-Beat & Just-in-Time）
物理证据越硬核，越要防“术语倾倒”把读者瞬间甩下车，严守 4 条坡度铁律：
1. **每段最多引入 1–2 个新术语**：绝不把 4–5 个底层协议字段/命令塞进同一个自然段里轰炸读者。
2. **按需出场（Just-in-Time）**：本节推导还用不到的概念绝不提前剧透（例如先讲完 `offset` 缺口，再在下一节“重连核对账本”时引出 `replid`）。
3. **先给生活化直觉挂钩，再亮协议名与命令**：先用一句话建立直观画面（如“主库记账、从库照抄，`offset` 就是抄账进度条”），再落到精确字段/命令，做到真正的“低门槛进入、高上限落脚”。
4. **主线流畅，次要协议推导进 `<DeepDive>`**：诸如字节逐位计算、内部心跳命令（如 `REPLCONF ACK`）、冷门次级字段（如 `master_replid2`）放进可选 `<DeepDive>`，让顺读主线的人丝滑到底、想抠协议的人按需展开（仍严禁把主因果或全景图藏进 `<DeepDive>`）。

### 4. 散文写因果，列表写枚举
- 凡包含“因为 → 导致 → 反而引发”的机理推演，**必须写成连贯自然的因果散文**（如 Amazon 6-Pager）。
- Bullet 列表与表格仅用于严格并列的维度对比、参数速查与上线核对清单。
- 保持 390px 移动端呼吸感（单段原则 80–160 字 / 手机 3–5 行），彻底杜绝“本文主载体为图表”“如上文所述，下一章我们将……”等元叙事腔调。

### 5. 严控信号预算（Signal Budget）与防套壳测试
**废除“每 350–500 字强插一个组件”的机械指标**，改由以下硬上限约束：
- **Callout 提示框**：全篇 **≤ 2–3 个**，只留给“忽略必踩线上大坑”或“核心认知翻转”。
- **正文加粗占比**：严格 **< 10%**，只加粗可串起扫读主干的关键短语；禁止整句加粗，禁止连续 ≥3 段出现“加粗词 + 对称两句”或“不仅是 X，更是 Y”等 AI 腔句式。
- **装饰性 MDX 组件行数占比**：**≤ 15%**（不含 `<Figure>` 静态图容器与定制内联 SVG）。
- **零回声原则（Zero Echo）**：相邻两屏绝不把正文换个说法再塞进 `<Callout>`、`<CompareGrid>` 或小节总结里复读。
- **Strip-the-Chrome & Coherence 删减测试**：假想剥掉所有卡片、徽章和提示框退回纯 Markdown，文章必须依然硬核有骨架；指着每个组件和配图问一句“删掉它，读者对核心机制的理解会受损吗？”若答案只是“页面变素了”，立刻删。

### 6. 组件速查与渲染硬规则（`src/components/mdx/` & `src/components/diagrams/`）

| 内容形态 | 选用组件 / 语法 | Hydration | 使用规范 |
| :--- | :--- | :--- | :--- |
| 带图号、结论图题与点击放大 Lightbox 的图容器 | `<Figure number="图 1" caption="..." zoomable>` | 零 JS (`.astro`) | 承接 Mermaid、定制 SVG 或图片；`zoomable` 默认 `true` |
| 内存/缓冲偏移、字节位图、故障域小多图 | `src/components/diagrams/*.astro` | 零 JS (`.astro`) | 响应式 `viewBox`，用 `--bg-card`/`--bg-subtle`/`--border-subtle`/`--text-primary`/`--text-secondary`/`--text-muted`/`--accent` 适配深浅模式 |
| 时序图 / 状态机 / ≤7 节点精简决策树 | ```` ```mermaid ````（v11 `neo` + Lightbox） | 懒加载 | 纯 `.md` 可在首行写 `%% title: 结论图题` 自动生成 `<figcaption>`；禁止节点内写 `<br>` 等原始 HTML，改用 `\n` |
| 选型/决策指南文首 30 秒速览 | `<TlDr />` | 零 JS (`.astro`) | **仅限选型/决策指南**；机制深挖与硬核科普禁用 |
| 正反误区对照 / 方案硬阈值对比 | `<CompareGrid />` | 零 JS (`.astro`) | 克制使用，严禁与紧邻正文同义复读 |
| 源码/次要协议推导、冷门边界、参考文献 | `<DeepDive />` | 零 JS (`.astro`) | 默认折叠；承接逐字节计算、内部心跳或冷门次级字段，绝不把核心主链路藏进折叠块 |
| 极少数致命线上坑提示 | `<Callout />` | 零 JS (`.astro`) | 全篇 ≤ 2–3 个，零回声 |
| 多语言代码 / 多场景配置切换 | `<Tabs client:visible />` | React Island | 仅用于同层级并列路径（2–4 标签），绝不隐藏时序步骤 |
| 句中陌生术语轻浮层 | `<Term client:visible />` | React Island | 克制使用（≤ 4–6 处），行内半句话更顺时直接写正文 |
| ~~`StepWalkthrough.tsx`~~ | **已废弃（禁止替代时序/状态图）** | — | **严禁在新文章中用点击文字步进卡替代全景时序图或状态机** |

**`<Figure>` 与 Mermaid / KaTeX 语法硬约束：**
1. **MDX 空行铁律**：用 `<Figure>` 包裹 fenced ```` ```mermaid ```` 代码块时，开标签后与闭标签前**必须各留一个空行**，否则 MDX 会把围栏当纯文本解析：
   ````mdx
   import Figure from '@/components/mdx/Figure.astro';
   import ReplBacklogDiagram from '@/components/diagrams/ReplBacklogDiagram.astro';

   <Figure number="图 1" caption="Master 写完内存即回 OK，复制流在途宕机导致 40B 已确认写入蒸发">

   ```mermaid
   sequenceDiagram
       autonumber
       participant App as App 客户端
       participant M as Master
       App->>M: HSET cart:u1024 sku:88 1
       M-->>App: (integer) 1
   ```

   </Figure>

   <Figure number="图 2" caption="默认 1MB repl_backlog_buffer 在 10MB/s 写入下仅 0.1 秒即溢出触发全量风暴">
     <ReplBacklogDiagram />
   </Figure>
   ````
2. **纯 `.md` 自动图题**：在不引入 MDX 的 `.md` 文章中，直接在 ```` ```mermaid ```` 首行写 `%% title: 结论型图题`，渲染层会自动剥离注释并在图下生成 `<figcaption>`（已包在 `<Figure>` 内时无需重复写 `%% title:`）。
3. **美元货币 `$` 一律转义**：本站启用 `remark-math` + KaTeX，正文中表示金额必须写成 `\$20/月`、`\$0.50`（绝不在同段放两个未转义 `$`）；Shell 提示符 `$` 只放代码块内。
4. **Hydration 与草稿**：React 组件（`Tabs` / `Term`）必须带 `client:visible`；写作与审稿期间 Frontmatter 保持 `draft: true`，验收通过后再改 `draft: false`。

---

## 阶段四：独立审稿与本地验收（Review & Verification Gate）

初稿完成后**禁止直接宣称完成**，必须按顺序通过三道硬验收：

1. **8 条二元硬门禁冷读审稿**：
   逐条对照同目录 [review-checklist.md](./review-checklist.md) 的 **8 条发布前二元硬门禁**与事实/工程清单验真。任意一条答“不过”，先动手术再发版。复杂长文建议起独立审稿 subagent 扮演“挑剔资深工程师 + 事实核查员”冷读挑刺。
2. **本地类型与构建校验**：
   ```bash
   npm run check && npm run build
   ```
   确认 0 TypeScript / Astro / MDX 报错、0 KaTeX 警告，Pagefind 中文索引正常生成。
3. **双端双主题视觉抽检**：
   启动 `npm run dev` 或 `npm run preview`，在**桌面宽屏**与 **390px 移动端**、**浅色与深色模式**下实测：
   - 所有 Mermaid 图与定制内联 SVG 清晰无裁切、深浅对比度良好；
   - 点击 Mermaid 图与 `<Figure zoomable>` 可正常打开 SVG Lightbox 放大并用遮罩或 `Escape` 关闭；
   - 代码块、表格无横向割裂，交互组件正常响应。

全部通过后再将 Frontmatter 改为 `draft: false` 提交发布。
