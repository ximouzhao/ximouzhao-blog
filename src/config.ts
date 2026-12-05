export const SITE = {
  title: "Ximou Zhao’s Blog",
  subtitle: "\\(^o^)/~",
  description: "记录软件架构、后端原理（Redis / Kubernetes / 并发模型）、AI 工具评测与理性生活思考。",
  taglines: [
    "深入 Redis、Kubernetes 与分布式系统的底层原理",
    "代码评审、架构权衡与工程实践笔记",
    "AI 工具评测与成分党理性消费观察",
  ],
  author: "Ximou Zhao",
  authorBio: "软件工程师 · 关注后端架构、分布式系统、AI 工程实践与科学消费决策。",
  url: "https://ximouzhao.com",
  lang: "zh-CN",
  since: 2019,
  icp: "京ICP备19037635号-1",
  icpLink: "https://beian.miit.gov.cn/",
  github: "https://github.com/ximouzhao",
  email: "",

  // 评论配置（Giscus - 基于 GitHub Discussions）
  giscus: {
    enabled: true,
    repo: "ximouzhao/ximouzhao-blog",
    repoId: "R_kgDOWHaHMA",
    category: "Announcements",
    categoryId: "DIC_kwDOWHaHMM4DMtGY",
    mapping: "pathname",
    lang: "zh-CN",
  },

  // Waline 评论 + 阅读量（如需免登录评论与文章阅读计数，填 serverURL 并将 enabled 设为 true）
  waline: {
    enabled: false,
    serverURL: "",
  },

  // Umami 轻量统计（填 websiteId 和 scriptUrl 并将 enabled 设为 true）
  umami: {
    enabled: false,
    websiteId: "",
    scriptUrl: "https://cloud.umami.is/script.js",
  },

  // ESA 边缘函数 + EdgeKV 阅读计数接口（edge/index.js -> /api/views）
  viewsApi: {
    enabled: true,
    endpoint: "/api/views",
  },
} as const;
