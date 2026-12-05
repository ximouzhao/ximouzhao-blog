---
name: plan-blog-series
description: Domain-agnostic curriculum and series architecture workflow for planning multi-part blog series (Systems/Backend, Workplace English, LeetCode/Algorithms, Science/Consumer Decisions, etc.) in ximouzhao-blog. Enforces existing-content inventory, strict prerequisite DAG decomposition, one-clear-thing-per-episode budgeting, lossless URL migration, and originality/zero-hallucination sourcing before writing Episode 1. Use whenever the user wants to plan a new multi-article series, consolidate scattered posts into a structured column, or design a progressive learning roadmap.
---

# Plan Blog Series — 通用专栏与系列规划方法论

核心原则：**单篇极窄、只讲透一件事；整套系列按前置依赖循序渐进，读完建立起系统且深厚的领域认知。**

任何值得长期深耕的主题（后端系统、LeetCode 算法、职场英语、架构设计、理性生活），在动笔写第一篇之前，必须先完成这套 5 步策划流，绝不边写边散、绝不把三篇的体量硬塞进一篇。

---

## 阶段一：全站盘点与断层扫描（Inventory & Gap Audit）

在设计新篇目之前，先扫描 `src/content/blog/` 全部存量文章（包括早期 UUID 命名的文章）：

1. **存量清单**：列出所有与该领域相关的已发/草稿文章（路径、`slug`、标题、字数、覆盖主题、现有质量）。
2. **找重叠与矛盾**：标记哪些旧文在重复讲同一个知识点、哪些旧文的顺序自相矛盾。
3. **找断链与孤岛**：检查站内互链是否指向不存在的 `slug`（404 断链），以及零入链/零出链的孤岛长文。
4. **找前置黑洞**：标出旧文“默认读者早就懂、实际全站从未讲过”的基础概念缺口。

---

## 阶段二：按前置依赖 DAG 拆篇（Zero-Gap Curriculum Design）

**严禁按教科书百科目录平铺拆篇**，必须按**读者的认知演进与前置依赖（DAG）**分层：

### 1. 三阶段黄金弧线（推荐 8–15 篇）
- **Phase 1 · 底层直觉与核心模型（基础篇）**：彻底建立该领域最核心的 2–3 个底层心智模型与高频基本功，让读者零门槛上车。
- **Phase 2 · 核心机制与关键边界（进阶篇）**：引入复杂变量、冲突场景或规模约束，把上一阶段的模型推向临界点并建立完整框架。
- **Phase 3 · 真实场景实战与排雷（应用篇）**：落到高频工作流、生产踩坑、反直觉边界与一线速查手册，形成完整闭环。

### 2. 单篇 4 条硬约束（全系列统一铁律）
1. **一问一文（Single Spine Question）**：每篇只回答 1 个不可混淆的核心问题，主线最多引入 **2–3 个新原语/核心概念**。如果一个草稿里塞了 2 个以上独立大机制（如“主从复制 + 哨兵切主 + 脑裂止血”或“单机分布式锁 + Redlock 争议”），必须拆篇。
2. **体量克制**：单篇正文控制在 **2,000–3,800 中文字（约 7–12 分钟）**，确保手机端一口气能读完。
3. **零前置断层（Strict DAG）**：EP `k` 只能依赖 EP `1..k-1` 已讲透的概念；绝不提前甩出后篇才解释的术语。必须提及后篇主题时，只用一句白话收口并放链接交给后续篇章。
4. **单篇有独立价值，合集有复利效应**：每篇哪怕从搜索引擎单点点进来也能看懂闭环；按顺序连读又能感受到前后呼应（例如前面埋下的底层机制在后面自然解开更高阶的坑）。

### 3. 每篇规划卡片必填字段
为总纲里的每一篇输出 6 行规格卡片，确认边界清晰再开工：
- **Slug & 来源**：规范英文短横线 slug（标明「全新撰写」/「原地重写升级」/「由某篇拆出」）
- **核心问题**：1 句读者脑中自然会问的话
- **单一 ABT 主轴**：常规误解 (A) → 撞墙边界 (B) → 核心洞察 (T)
- **核心原语（≤3 个）** 与 **前置依赖（EP X）**
- **边界裁剪**：明确列出本篇**不讲什么**（交给哪一篇）
- **视觉骨架 & 一手实证载体**：按 `.agents/skills/write-blog-article/domain-packs.md` 选定本领域对应的核心图型与实证形式

---

## 阶段三：存量 URL 无损迁移与专栏基建

1. **老 URL 零破坏原则**：
   - 已有规范 slug 的旧文（如 `redis-persistence-rdb-aof`）：**原地重写升级**，保留原 URL，书签与 SEO 零损失。
   - 严重过载的旧文：拆成两篇，**原 URL 保留给语义最贴合的一篇**，顶部系列导航直达姊妹篇。
   - 脏乱的早期 UUID 孤岛文或幽灵断链：新写规范 slug 承接内容，待新篇上线后在 `astro.config.mjs` 的 `redirects` 中配置原路径静态跳转，下线旧脏文防污染搜索索引。
2. **接入站点专栏体系**：
   - 在 `src/data/series.ts` 注册新专栏元数据（`id`、标题、简介、Phase 分组与完整篇目列表）。
   - 每篇新写或升级完成的文章在 Frontmatter 填入 `series: "<id>"` 与 `seriesOrder: <N>`，自动接入顶部/底部 `SeriesNav.astro` 与 `/series/<id>` 专栏路线图页。

---

## 阶段四：原创安全与零幻觉溯源（跨领域通用底线）

1. **100% 原创红线**：可参考业界公认的知识学习阶梯，但每篇的正文、案例、对比句、图表与代码必须完全原创，绝不搬运或洗稿任何书籍、付费课或第三方博客。
2. **领域一手溯源**：不同领域的一手验证标准见 `.agents/skills/write-blog-article/domain-packs.md`（系统类查官方文档/源码、算法类本地跑单测与边界用例、职场英语类查权威词典搭配与一线英文工程团队公开指南、评测类查官方价目与可复核日期口径）。
3. **强制独立核查**：每篇写完都必须经过 `.agents/skills/write-blog-article/review-checklist.md` 8 条二元门禁 + 独立事实核查，存疑宁删不编。

---

## 阶段五：交付总纲并向作者确认

输出完整专栏总纲文档（含存量盘点表、Mermaid 依赖 DAG、逐篇规格卡、URL 迁移策略与执行批次），明确列出 **≤3 个需作者拍板的决策点**（如篇数规模、关键拆合取舍、导航入口），获得确认后再按 **基建 → Phase 1 → Phase 2 → Phase 3** 严格顺着 DAG 逐篇撰写发布。
