# Ximou Zhao’s Blog (Astro + ESA Pages)

个人技术与理性思考博客，基于 **Astro 5 + Tailwind CSS v4 + React 19 Islands + MDX + Pagefind + Mermaid + KaTeX** 构建，托管于 **阿里云 ESA Pages**（全球边缘静态托管 + 边缘函数 + EdgeKV）。

## 本地开发

```bash
npm install
npm run dev          # 本地热更新预览 (http://localhost:4321)
npm run check        # Astro + TypeScript 严格检查
npm run build        # 静态构建 + 生成 Pagefind 中文搜索索引
npm run preview      # 预览生产静态产物（含全文搜索）
```

## 写作与 MDX 读者友好组件库

新建文章放在 `src/content/blog/<slug>.md` 或 `.mdx`，封面和配图放在 `public/images/posts/<slug>/`。

仓库已内置 Antigravity 原生项目规范与写作 Skill：
- `AGENTS.md`：项目架构、KaTeX 美元转义规范与构建约束。
- `.agents/skills/write-blog-article/SKILL.md`：读者友好型技术写作流（事实硬门禁 + 认知负荷编排 + 组件选型矩阵 + 独立审稿清单）。

内置 MDX 交互与排版组件（`src/components/mdx/`）：
- `TlDr.astro`：30 秒省流导读卡（核心结论、适用人群、直达章节，零 JS）
- `StepWalkthrough.tsx`：可点击分步机制演练（加 `client:visible`，适合时序/故障/竞态拆解）
- `CompareGrid.astro`：双列对照卡（常见误区 vs 真实机制 / 改前 vs 改后，零 JS）
- `DeepDive.astro`：进阶深挖折叠块（渐进披露底层细节与源码，零 JS）
- `Term.tsx`：行内术语浮层气泡（加 `client:visible`，桌面悬停 / 手机轻点）
- `Tabs.tsx`：多角色/多语言标签切换（加 `client:visible`）
- `Callout.astro`：提示/建议/注意/警告框（零 JS）

> 提示：写作与审稿阶段请将 Frontmatter 中的 `draft: true`，确认无误后改 `draft: false` 并 `git push origin main`，阿里云 ESA Pages 将自动构建并全球发布。

## 动态能力配置（`src/config.ts`）

- **站内中文全文搜索**：内置 Pagefind（构建期生成，零外部依赖）。
- **文章阅读量（已启用）**：通过 `edge/index.js`（ESA 边缘函数）+ EdgeKV 命名空间 `blog_views` 提供 `GET/POST /api/views`（含同会话 `sessionStorage` 去重、Bot 过滤与批量读取），`esa.jsonc` 使用 `edgeFunctionFirst: ["/api/*"]` 仅拦截 API，静态页面零函数消耗。
- **评论区（Giscus 已配置）**：基于 `ximouzhao/ximouzhao-blog` 的 GitHub Discussions（`Announcements` 分类），支持明暗主题自动同步与懒加载；需确保仓库已安装 [Giscus GitHub App](https://github.com/apps/giscus)。
- **轻量访问统计（Umami 预留）**：在 [Umami Cloud](https://cloud.umami.is/) 创建站点拿到 `websiteId` 后，在 `src/config.ts` 填入 `SITE.umami.websiteId` 并将 `enabled: true` 即可生效。
