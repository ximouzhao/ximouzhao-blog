# Ximou Zhao’s Blog (Astro + ESA Pages)

纯静态个人技术博客，基于 **Astro 5 + Tailwind CSS v4 + MDX + Pagefind + Mermaid + KaTeX** 构建，托管于 **阿里云 ESA Pages**（全球边缘静态托管，零回源、无外部运行时依赖）。

## 本地开发

```bash
npm install
npm run dev          # 本地热更新预览
npm run build        # 静态构建 + 生成 Pagefind 中文搜索索引
npm run preview      # 预览生产静态产物（含全文搜索）
```

## 写新文章（适合 AI 协作）

在 `src/content/blog/` 下新建 `.md` 或 `.mdx` 文件（如 `my-new-post.md`）：

```markdown
---
title: "文章标题"
slug: "my-new-post"
date: 2026-12-06
category: "技术"
tags: ["架构", "Redis"]
summary: "一句话摘要，用于首页卡片和 SEO description。"
cover: "/images/posts/my-new-post/cover.png"
draft: false
---

正文内容，支持标准 Markdown、GFM 表格、数学公式（KaTeX）、Mermaid 图表（```mermaid）以及 `.mdx` 中直接嵌入 React/Astro 组件（如 `src/components/mdx/Callout.astro`）。
```

提交并 `git push origin main`，阿里云 ESA Pages 将自动完成构建并发布到全球边缘节点。

## 可插拔动态能力（全部在 `src/config.ts` 中开关）

- **站内中文全文搜索**：已内置 Pagefind，无需任何外部服务。
- **评论区**：支持 **Giscus**（基于 GitHub Discussions）或 **Waline**（免登录评论 + 阅读量统计）。
- **访问统计**：支持 **Umami Cloud**、**ESA 自带流量分析** 及 **ESA 边缘函数 + KV 阅读量接口**（`SITE.viewsApi`）。
