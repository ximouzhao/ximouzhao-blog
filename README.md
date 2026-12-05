# Ximou Zhao’s Blog (Astro + ESA Pages)

个人技术与理性思考博客，基于 **Astro 5 + Tailwind CSS v4 + React 19 Islands + MDX + Pagefind + Mermaid v11 + KaTeX** 构建，托管于 **阿里云 ESA Pages**（全球边缘静态托管 + 边缘函数 + EdgeKV）。

## 本地开发

```bash
npm install
npm run dev          # 本地热更新预览 (http://localhost:4321)
npm run check        # Astro + TypeScript 严格检查
npm run build        # 静态构建 + 生成 Pagefind 中文搜索索引
npm run preview      # 预览生产静态产物（含全文搜索）
```

## 95 分技术写作流与视觉图解体系

新建文章放在 `src/content/blog/<slug>.md` 或 `.mdx`，封面和配图放在 `public/images/posts/<slug>/`。

仓库内置 Antigravity 原生项目规范与升级后的 **95 分写作 Skill**：
- `AGENTS.md`：项目架构、Mermaid/SVG/KaTeX 渲染硬规则与构建约束。
- `.agents/skills/write-blog-article/SKILL.md`：四阶段写作工作流——单主轴 ABT + 4 类体裁分流 + 70/20/10 非对称主峰 + Read → See → Play 全景图先行 + Show the Wire 物理证据 + 稀疏信号预算。
- `.agents/skills/write-blog-article/review-checklist.md`：发布前 **8 条二元硬门禁**与工程验收清单。

### 图解与视觉渲染能力
- **Mermaid v11 现代图解**：内置 `neo` 外观、浅/深主题自动切换、调优后的时序图与流程图间距；在纯 `.md` 的 ```` ```mermaid ```` 首行写 `%% title: 结论型图题` 即可自动生成图题。
- **全局 SVG & 图片 Lightbox**：点击文章配图、Mermaid 图或 `<Figure zoomable>` 中的定制 SVG 均可在高对比弹层中放大查看（390px 移动端友好，支持 `Escape` 与点击遮罩关闭）。
- **定制内联 SVG（`src/components/diagrams/`）**：零 JS `.astro` SVG 组件，使用站点 CSS 变量原生适配浅/深模式，适合内存/环形缓冲偏移、字节位图与故障域小多图。

### 内置 MDX 组件库（`src/components/mdx/`）
- `Figure.astro`：零 JS 图题容器（`number`、`caption`、`zoomable` 默认 `true`），统一包裹 Mermaid、定制 SVG 与配图并接入 Lightbox 缩放
- `TlDr.astro`：30 秒省流导读卡（零 JS；仅推荐用于实战选型/决策指南，机制深挖与硬核科普禁用剧透导读）
- `CompareGrid.astro`：双列对照卡（零 JS）
- `DeepDive.astro`：进阶深挖折叠块（零 JS；渐进披露源码推导与参考来源）
- `Callout.astro`：提示/注意/警告框（零 JS；克制使用，全篇建议 ≤ 2–3 个）
- `Tabs.tsx`：多场景/多语言标签切换（需 `client:visible`）
- `Term.tsx`：行内术语浮层气泡（需 `client:visible`，桌面悬停 / 手机轻点）
- `StepWalkthrough.tsx`：*(已废弃 — 请勿再用于替代时序图或状态机；跨时间交互与竞态请直接绘制静态 `sequenceDiagram` / `stateDiagram-v2` 或真交互参数沙盒)*

> 提示：写作与审稿阶段请保持 Frontmatter 中的 `draft: true`，通过 8 条门禁与 `npm run check && npm run build` 验收后再改 `draft: false` 并 `git push origin main`，阿里云 ESA Pages 将自动构建并发布。

## 动态能力配置（`src/config.ts`）

- **站内中文全文搜索**：内置 Pagefind（构建期生成，零外部依赖）。
- **文章阅读量（已启用）**：通过 `edge/index.js`（ESA 边缘函数）+ EdgeKV 命名空间 `blog_views` 提供 `GET/POST /api/views`（含同会话 `sessionStorage` 去重、Bot 过滤与批量读取），`esa.jsonc` 使用 `edgeFunctionFirst: ["/api/*"]` 仅拦截 API，静态页面零函数消耗。
- **评论区（Giscus 已配置）**：基于 `ximouzhao/ximouzhao-blog` 的 GitHub Discussions（`Announcements` 分类），支持明暗主题自动同步与懒加载；需确保仓库已安装 [Giscus GitHub App](https://github.com/apps/giscus)。
- **轻量访问统计（Umami 预留）**：在 [Umami Cloud](https://cloud.umami.is/) 创建站点拿到 `websiteId` 后，在 `src/config.ts` 填入 `SITE.umami.websiteId` 并将 `enabled: true` 即可生效。
