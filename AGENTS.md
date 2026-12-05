# Ximou Zhao’s Blog (`ximouzhao-blog`)

个人技术与理性思考博客，基于 **Astro 5 + Tailwind CSS v4 + React 19 Islands + MDX + Pagefind + Mermaid v11 + KaTeX** 构建，部署在 **阿里云 ESA Pages**（静态资源 + 边缘函数 + EdgeKV）。

## 常用命令

```bash
npm run dev      # 本地热更新预览 (http://localhost:4321)
npm run check    # Astro + TypeScript 严格类型检查
npm run build    # 静态构建 dist/ + 生成 Pagefind 中文全文检索索引
npm run preview  # 预览构建产物（可测 Pagefind 搜索）
```

推送到 `origin main` 后，阿里云 ESA Pages 会自动构建并发布至 `https://ximouzhao.com`。

## 目录结构

- `src/content/blog/`：文章源目录（`.md` 或 `.mdx`），URL 固定为 `/article/<slug>`。
- `public/images/posts/<slug>/`：文章配图与封面图目录（如 `cover.png`）。
- `src/components/diagrams/`：零 JS 定制内联 SVG 图解组件目录（`.astro`），使用站点 CSS 变量（`--bg-card`、`--bg-subtle`、`--border-subtle`、`--text-primary`、`--text-secondary`、`--text-muted`、`--accent`）原生适配浅/深模式，专用于内存/环形缓冲偏移、字节位图、故障域小多图等 Mermaid 不擅长的精准图解。
- `src/components/mdx/`：读者友好 MDX 组件库：
  - `Figure.astro` — 零 JS 图题容器（`number?: string`、`caption: string`、`zoomable?: boolean` 默认 `true`），统一承接 Mermaid、定制 SVG 或图片并接入 SVG Lightbox 点击放大
  - `TlDr.astro` — 30 秒省流导读卡（零 JS；**仅用于实战选型/决策指南**，机制深挖与硬核科普禁用剧透式导读）
  - `CompareGrid.astro` — 双列对照卡（零 JS；克制使用，严禁复读紧邻正文）
  - `DeepDive.astro` — 进阶深挖折叠块（零 JS；仅放源码推导、边界细节与参考来源，不隐藏主链路）
  - `Callout.astro` — 提示/注意/警告框（零 JS；全篇严控 ≤ 2–3 个，零回声）
  - `Tabs.tsx` — 多语言代码/多路径切换（React Island，需 `client:visible`）
  - `Term.tsx` — 行内术语浮层气泡（React Island，需 `client:visible`，克制使用）
  - `StepWalkthrough.tsx` — **已废弃（Legacy，严禁用于替代时序图或状态机）**：禁止用“点一次露一步”的文字轮播替代静态全景 `sequenceDiagram` / `stateDiagram-v2`；真交互仅限可调参数沙盒或常驻画布高亮
- `src/config.ts`：站点信息、Giscus 评论、Umami 统计、`/api/views` 开关。
- `edge/index.js` + `esa.jsonc`：阿里云 ESA Pages 边缘函数（`edgeFunctionFirst: ["/api/*"]`），挂载 EdgeKV 命名空间 `blog_views` 提供 `/api/views` 与 `/api/health`。
- `.agents/skills/plan-blog-series/`：跨领域专栏与系列规划 Skill（存量盘点 → 前置依赖 DAG 拆篇 → 一问一文预算 → URL 无损迁移 → 原创与零幻觉底线）。
- `.agents/skills/write-blog-article/`：95 分跨领域写作与图解工作流 Skill（`SKILL.md` + `domain-packs.md` 覆盖系统底层/LeetCode/职场英语/理性评测 + `review-checklist.md` 8 条发布前二元硬门禁）。

## 视觉渲染能力与写作硬规范

1. **Frontmatter 必填字段**（见 `src/content.config.ts`）：
   - `title`（标题）、`slug`（英文短横线 slug，决定 URL，发布后勿轻易改动）、`date`（`YYYY-MM-DD`）、`updated`（可选）、`category`、`tags`（数组）、`summary`（1–2 句用于卡片与 SEO）、`cover`（可选，`/images/posts/<slug>/cover.png`）、`draft`（写作/审稿阶段先设为 `true`，验收后再改 `false`）。
2. **Mermaid v11 与 SVG Lightbox**：
   - 文章页已升级 Mermaid v11（`neo` 现代外观、自适应浅/深主题、调优 `sequence` 与 `flowchart` 间距），并打通全局 `#img-lightbox` 支持对 `<img>`、`.mermaid-card svg` 与 `<Figure zoomable>` 内的定制 SVG 点击放大（`Escape` 或点遮罩关闭）。
   - 纯 `.md` 文章可在 ```` ```mermaid ```` 首行写 `%% title: 结论型图题`，渲染层会自动剥离注释并在图下生成 `<figcaption>`；`.mdx` 文章推荐用 `<Figure number="图 1" caption="结论型图题">` 包裹，且**开标签后与闭标签前必须各留一个空行**。
   - Mermaid 节点内禁止写 `<br>` 等原始 HTML 标签，换行请用 `\n` 或保持短标签。
3. **货币符号 `$` 必须转义**：本站启用 `remark-math` + KaTeX，正文中表示美元价格**必须**写成 `\$20`、`\$5/月`（不要把两个未转义 `$` 放在同一段，否则中间会被解析为数学公式）；Shell 提示符 `$` 仅放代码块内。
4. **Markdown 与组件细节**：
   - 不要把围栏代码块（```` ``` ````）缩进塞在嵌套列表里造成解析错位，优先另起段。
   - 不要在引用块内写成 `> 💡 ### 标题`（请用 `> ### 💡 标题` 或 `<Callout title="...">`）。
   - 分隔线 `---` 上方务必留空行，防止被解析为 Setext H2。
   - React Island 组件（`Tabs` / `Term`）在 `.mdx` 中必须加 `client:visible`；Astro 零 JS 组件（`Figure` / `TlDr` / `CompareGrid` / `DeepDive` / `Callout` / `diagrams/*.astro`）无需 client 指令。
5. **专栏规划与写作工作流**：
   - 开新专栏或整理成体系的多篇内容时，先读取 `.agents/skills/plan-blog-series/SKILL.md` 产出依赖 DAG 与逐篇规格卡。
   - 撰写或重写单篇文章时，**必须先读取并严格执行** `.agents/skills/write-blog-article/SKILL.md`（跨领域题材同步读取 `domain-packs.md`），并在发布前逐条通过 `.agents/skills/write-blog-article/review-checklist.md` 的 **8 条二元硬门禁**与独立事实核查。
6. **发布前验证**：提交前务必运行 `npm run check && npm run build`，确认 0 TypeScript 错误、0 KaTeX 报错，在桌面与 390px 移动端的浅/深模式抽检图解与 Lightbox；若改动 `edge/index.js`，需额外通过 `node --check edge/index.js`。
