---
name: write-blog-article
description: End-to-end reader-first workflow for researching, outlining, drafting, interactively enhancing (MDX), and independently reviewing articles in ximouzhao-blog (Astro 5 + MDX + Mermaid + KaTeX). Use whenever creating a new blog post, rewriting/polishing an existing post for clarity, or turning a complex topic into a reader-friendly explainer.
---

# Write Blog Article — 读者友好型技术/理性思考写作流

核心理念：**复杂感往往不是读者不够聪明，而是文章把“脑内模拟、信息检索和去噪”的认知负荷全推给了读者。**

本工作流保留工程写作的两条底线（**事实可核验** + **因果严密**），摒弃早期 Notion 时代的平台胶水流程，充分利用 **Astro + MDX** 能力，把文章做成真正易读、易扫读、易建立心智模型的作品。

---

## 阶段一：读者画像与事实锚定（Fact Gate）

动手写正文前，先明确三件事（简短列在草稿思路或对话中即可，不搞形式主义长文档）：

1. **目标读者与阅读场景**：
   - 谁会点进来？（例：写过 1–3 年业务系统的后端开发 / 正在纠结订阅哪个 AI 的工程师 / 想避坑的理性消费者）
   - 读者来之前最常见的**错误直觉（False Mental Model）**是什么？
   - 读完后能带走的 1 个可操作判断或心智模型是什么？
2. **关键事实核验表（Claim Matrix）**：
   - 凡涉及**价格、版本号、模型 ID、Benchmark 分数、云服务配额、源码/协议行为、成分浓度与医学结论**，必须先查证一手权威来源（官方文档 URL、RFC、论文或源码 `path:line`）。
   - 时效性结论（价格、榜单、政策）必须写明**核验日期与口径边界**（例：“截至 2026 年 12 月”）。
   - **绝对红线**：未核验的数字宁可写“以官方最新价目为准”或明确标注不确定性，绝不靠记忆编造，也不跨口径硬排“第一名”。
3. **选定文件格式（`.md` vs `.mdx`）**：
   - **优先 `.md`**：2000 字以内、结构简单、纯叙事/随笔/单图即可讲清的文章。
   - **使用 `.mdx`**：满足以下任一特征时升级为 `.mdx`——文章较长需要 `<TlDr>` 入口地图、存在随时间演进的状态/故障/竞态适合 `<StepWalkthrough>`、需要明确对比误区与真相（`<CompareGrid>`）、有多角色/多选型路径（`<Tabs>`）、术语密集（`<Term>`）或需折叠进阶推导（`<DeepDive>`）。
   - **原则**：MDX 组件只服务于**降低认知负荷**，绝不为了炫技堆砌组件。

---

## 阶段二：结构与认知负荷设计（Cognitive Load Architecture）

按“**先痛点 → 再速览 → 先具体例子后抽象规律 → 再边界与反例**”编排大纲：

1. **开篇钩子（30 秒内抓住人）**：
   - 用一个具体场景、真实线上故障或反直觉现象开场（参考 `ddd-guide.md` 的“周五下午运营发来需求”），避免“随着互联网的高速发展……”“XXX 是一种重要的……”这类教科书废话。
   - 长文（>2000 字）在开篇钩子之后立即放 `<TlDr>`，给出 3 条核心结论与直达章节，照顾扫读读者。
2. **自下而上的脚手架（Bottom-Up Scaffolding）**：
   - 先讲最小可理解的具体例子（带真实数字/真实请求），等读者建立直觉后再提炼抽象概念和通用规则。
   - **单一贯穿主线**：全文尽量共用同一组角色与场景（例如同一个“下单 → 支付 → 履约”案例或同一套 Redis 主从集群），不要每换一节就换一套新比喻。
3. **问题驱动的标题（Question-Driven H2）**：
   - 二级标题尽量写成读者脑中自然冒出的下一个问题（如 `## 为什么业务一复杂，代码就失控？`、`## 系统太大，该从哪里下刀？`），让右侧 TOC 本身就是一张清晰的故事线。
4. **必须写清“边界与反例”**：
   - 每篇技术/方法论/选型文章都必须包含一节或一段说明：**它不解决什么问题、什么情况下不该用它、常见误用是什么**。

---

## 阶段三：撰写规范与 MDX 形式编排

### 1. 视觉节奏与移动端呼吸感（390px 友好）
- **短段原则**：单段尽量控制在 **80–140 字（2–4 句，手机屏 3–5 行）**，超过 180 字主动拆分。
- **视觉锚点节奏**：每 **350–500 字** 至少出现一个结构化视觉锚点（Mermaid 图 / `<CompareGrid>` / `<StepWalkthrough>` / 精炼表格 / 短代码块 / `<Callout>`），禁止连续两屏以上纯文字墙。
- **术语轻量引入**：
  - `.md` 文章首次出现术语时按依赖顺序给出 `中文名（English Name，缩写）` 并用半句话解释作用。
  - `.mdx` 文章如遇高频或打断句式的专业词，优先用 `<Term>` 浮层承接解释，保持主句利落。
- **禁止元叙事废话**：不要写“本文主载体为图表”“如上文所述，我们在第二章将探讨……”这类编辑视角腔调，直接把内容顺畅展开。

### 2. 读者友好组件选型速查表（`src/components/mdx/`）

| 读者痛点 / 内容形态 | 选用组件 / 语法 | Hydration | 使用建议 |
| --- | --- | --- | --- |
| 长文想 10 秒看懂结论与跳读 | `<TlDr />` | 零 JS (`.astro`) | 放在长文开篇痛点后，3 条结论以内 |
| 随时间演进的流程/故障/竞态/握手 | `<StepWalkthrough client:visible />` | React Island | 3–6 步最佳，每步突出“状态变化 + 关键点” |
| 误区 vs 真相 / 改前 vs 改后 / 方案对比 | `<CompareGrid />` | 零 JS (`.astro`) | 2 列对比，比长段落和宽表格直观得多 |
| 多路径选型 / 多语言代码示例 | `<Tabs client:visible />` | React Island | 让不同读者只看自己关心的路径（2–4 个标签） |
| 句中专业术语不想用长括号打断阅读 | `<Term client:visible />` | React Island | 仅用于关键陌生词，单篇克制使用（≤8 处） |
| 底层源码、数学推导、冷门边界细节 | `<DeepDive />` | 零 JS (`.astro`) | 默认折叠，让主线流畅同时满足进阶读者 |
| 关键结论、踩坑警告、价格时效声明 | `<Callout />` 或 `> 💡` | 零 JS (`.astro`) | 整篇 ≤4 处，避免到处高光反而失焦 |
| 静态架构拓扑、模块依赖、决策树 | ` ```mermaid ` | 懒加载 | 节点文案精炼（≤12 字），优先 `LR` 或简洁 `TD` |

### 3. MDX 组件用法模板

```mdx
---
title: "文章标题"
slug: "my-article-slug"
date: 2026-12-06
updated: 2026-12-06
category: "技术分享"
tags: ["架构", "Redis"]
summary: "一句话说清本文解决什么问题与核心结论。"
cover: "/images/posts/my-article-slug/cover.png"
draft: true
---

import TlDr from '@/components/mdx/TlDr.astro';
import Callout from '@/components/mdx/Callout.astro';
import CompareGrid from '@/components/mdx/CompareGrid.astro';
import DeepDive from '@/components/mdx/DeepDive.astro';
import StepWalkthrough from '@/components/mdx/StepWalkthrough.tsx';
import Term from '@/components/mdx/Term.tsx';
import Tabs from '@/components/mdx/Tabs.tsx';

<TlDr
  audience="写过 1–3 年后端、想彻底搞懂原理的工程师"
  takeaways={[
    '核心结论 1（带因果，不喊口号）',
    '核心结论 2（指出常见误区）',
    '核心结论 3（给出可落地的判断标准）',
  ]}
  readingPath={[
    { label: '看故障演练', href: '#故障是如何发生的' },
    { label: '直接看选型建议', href: '#什么时候不该用' },
  ]}
/>

在分布式锁里，最容易被忽略的是 <Term client:visible term="TOCTOU（检查与使用的时间差）" explain="先检查某个条件成立，再执行操作，但在两步之间状态已被另一个请求改掉。">TOCTOU 竞态</Term>。

<StepWalkthrough
  client:visible
  title="一次主从切换为什么会丢锁？"
  steps={[
    {
      title: '客户端 A 在主节点加锁成功',
      tag: '正常',
      tone: 'info',
      summary: '客户端 A 向 Master 写入 lock_key，Master 立刻返回 OK，并异步向 Replica 复制。',
      code: 'SET lock:order:42 clientA NX PX 10000  --> OK',
    },
    {
      title: '复制完成前主节点宕机',
      tag: '竞态窗口',
      tone: 'danger',
      summary: 'Master 还没把这条写入同步给 Replica 就断电，Sentinel 将 Replica 提升为新 Master。',
      highlight: '新 Master 内存里根本没有 lock:order:42。',
    },
    {
      title: '客户端 B 同时拿到同一把锁',
      tag: '锁失效',
      tone: 'warning',
      summary: '客户端 B 向新 Master 加锁同样成功，两个客户端开始并发修改同一订单。',
    },
  ]}
/>

<CompareGrid
  leftTitle="常见误区"
  rightTitle="真实机制"
  leftTone="bad"
  rightTone="good"
  leftItems={[
    '以为 Redis 主从复制是强同步的',
    '以为把锁超时调大就能避免并发冲突',
  ]}
  rightItems={[
    '默认异步复制存在毫秒级丢失窗口',
    '真正保证正确性靠数据库唯一键或 fencing token',
  ]}
/>

<DeepDive title="展开看：为什么 Redlock 也无法彻底消除 GC 停顿问题？" badge="进阶 · 2 分钟">
这里放源码细节、公式推导或冷门边界条件，支持标准 Markdown 与代码块。
</DeepDive>
```

### 4. Astro / KaTeX / Mermaid 避坑硬规则
- 美元金额**一律转义**：`\$20/月`、`\$0.50`（绝不写裸 `$20 ... $50`，否则触发 `remark-math`）。
- `<StepWalkthrough>`、`Tabs`、`<Term>` 必须带 `client:visible`（不带则客户端无法点击）。
- 草稿阶段务必保持 `draft: true`，审稿与本地渲染通过后再改为 `draft: false`。

---

## 阶段四：独立审稿与本地验收（Review Gate）

写完初稿后，**禁止直接宣称完成**。必须完成以下三步：

1. **冷读审稿**：对照同目录 [review-checklist.md](./review-checklist.md) 逐项核查（事实准确性、认知负荷、移动端段落节奏、边界说明、渲染安全）。复杂长文可启动独立子 Agent 扮演“挑剔读者 + 事实核查员”审稿。
2. **本地构建校验**：
   ```bash
   npm run check && npm run build
   ```
   确认 0 TypeScript 错误、0 Astro/MDX 解析报错、0 KaTeX 警告，Pagefind 索引成功生成。
3. **视觉抽检（涉及新 MDX 组件或复杂 Mermaid 时）**：启动 `npm run dev` 或 `npm run preview`，在桌面宽屏与手机宽度（约 390px）确认暗黑/浅色模式、交互组件点击、代码复制和图表无溢出截断，再将 `draft: false` 提交发布。
