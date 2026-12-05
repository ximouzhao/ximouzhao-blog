# Ximou Zhao’s Blog (`ximouzhao-blog`)

个人技术与理性思考博客，基于 **Astro 5 + Tailwind CSS v4 + React 19 Islands + MDX + Pagefind + Mermaid + KaTeX** 构建，部署在 **阿里云 ESA Pages**（静态资源 + 边缘函数 + EdgeKV）。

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
- `src/components/mdx/`：读者友好 MDX 组件库：
  - `TlDr.astro` — 30 秒省流导读卡（核心结论、适用人群、直达章节，零 JS）
  - `CompareGrid.astro` — 左右对比卡（常见误区 vs 真实机制 / 改前 vs 改后，零 JS）
  - `DeepDive.astro` — 进阶深挖折叠块（渐进披露底层细节与源码，零 JS）
  - `Callout.astro` — 提示/建议/注意/警告框（零 JS）
  - `StepWalkthrough.tsx` — 交互式分步机制演练（需 `client:visible`）
  - `Term.tsx` — 行内术语浮层气泡（需 `client:visible`）
  - `Tabs.tsx` — 多场景/多语言标签切换（需 `client:visible`）
- `src/config.ts`：站点信息、Giscus 评论、Umami 统计、`/api/views` 开关。
- `edge/index.js` + `esa.jsonc`：阿里云 ESA Pages 边缘函数（`edgeFunctionFirst: ["/api/*"]`），挂载 EdgeKV 命名空间 `blog_views` 提供 `/api/views` 与 `/api/health`。
- `.agents/skills/write-blog-article/`：文章选题、写作与审稿工作流 Skill。

## 内容与渲染硬规范

1. **Frontmatter 必填字段**（见 `src/content.config.ts`）：
   - `title`（标题）、`slug`（英文短横线 slug，决定 URL，发布后勿轻易改动）、`date`（`YYYY-MM-DD`）、`updated`（可选）、`category`、`tags`（数组）、`summary`（1–2 句用于卡片与 SEO）、`cover`（可选，`/images/posts/<slug>/cover.png`）、`draft`（写作/审稿阶段先设为 `true`，确认发布再改 `false`）。
2. **货币符号 `$` 必须转义**：本站启用了 `remark-math` + KaTeX，正文中表示美元价格时**必须**写成 `\$20`、`\$5/月`（不要把两个未转义的 `$` 放在同一段，否则中间整段会被解析为数学公式）。
3. **Markdown 渲染细节**：
   - 不要把 ` ``` ` 代码块缩进塞在嵌套列表里造成解析错位，优先另起段。
   - 不要在引用块内写成 `> 💡 ### 标题`（请用 `> ### 💡 标题` 或 `<Callout title="...">`）。
   - 分隔线 `---` 上方务必留空行，防止被解析为 Setext H2。
   - React MDX 组件（`StepWalkthrough` / `Term` / `Tabs`）在 `.mdx` 中使用时务必加 `client:visible`；Astro 组件（`TlDr` / `CompareGrid` / `DeepDive` / `Callout`）无需 client 指令。
4. **写文章与改稿**：凡涉及撰写新文章、大幅改写现有文章或把长文升级为更易懂的交互式 MDX 版本，**必须先读取并遵循** `.agents/skills/write-blog-article/SKILL.md`。
5. **发布前验证**：提交前务必运行 `npm run check && npm run build`，确认 0 TypeScript 错误、0 KaTeX 报错，且 `edge/index.js` 变动时通过 `node --check edge/index.js`。
