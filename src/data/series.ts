import { getPostSlug, type BlogPost } from '@/utils/posts';

export type EpisodeStatus = 'published' | 'legacy' | 'planned';

export interface SeriesPhase {
  number: number;
  title: string;
  shortTitle: string;
  rangeLabel: string;
  subtitle: string;
}

export interface SeriesEpisodeDefinition {
  order: number;
  slug: string;
  title: string;
  phaseNumber: number;
  summary: string;
}

export interface SeriesDefinition {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  phases: SeriesPhase[];
  episodes: SeriesEpisodeDefinition[];
}

export interface ResolvedSeriesEpisode extends SeriesEpisodeDefinition {
  status: EpisodeStatus;
  statusLabel: string;
  href: string | null;
  post: BlogPost | null;
}

export interface SeriesProgress {
  total: number;
  availableCount: number;
  publishedCount: number;
  legacyCount: number;
  plannedCount: number;
  availablePercent: number;
  upgradedPercent: number;
}

export interface ResolvedSeriesPhase extends SeriesPhase {
  episodes: ResolvedSeriesEpisode[];
  availableCount: number;
  publishedCount: number;
  totalCount: number;
}

export interface SeriesArticleInfo {
  series: SeriesDefinition;
  phase: SeriesPhase;
  current: ResolvedSeriesEpisode;
  episodes: ResolvedSeriesEpisode[];
  phases: ResolvedSeriesPhase[];
  prev: ResolvedSeriesEpisode | null;
  next: ResolvedSeriesEpisode | null;
  progress: SeriesProgress;
}

export const EPISODE_STATUS_META: Record<
  EpisodeStatus,
  { label: string; shortLabel: string; description: string }
> = {
  published: {
    label: '新版已发布',
    shortLabel: '新版',
    description: '已按专栏体系完成全新撰写或精修升级',
  },
  legacy: {
    label: '旧版待升级',
    shortLabel: '旧版待升级',
    description: '当前可阅读旧版内容，后续将按专栏顺序精修升级',
  },
  planned: {
    label: '规划中',
    shortLabel: '规划中',
    description: '即将按专栏依赖顺序更新',
  },
};

export const SERIES_LIST: SeriesDefinition[] = [
  {
    id: 'redis',
    title: 'Redis 从单机内核到生产防线',
    subtitle: '13 篇循序渐进的 Redis 7.x 体系化专栏',
    badge: 'Redis 7.x · 13 篇',
    description:
      '告别零散背八股：从单线程事件循环与内存对象头出发，穿过持久化、主从哨兵与 16384 哈希槽，最终落回缓存一致性、分布式锁与线上排障。每篇只讲透一件事，零断层建立完整的 Redis 工程心智。',
    phases: [
      {
        number: 1,
        title: 'Phase 1：单机核心与底层心智',
        shortTitle: '单机核心与底层心智',
        rangeLabel: 'EP 01–05',
        subtitle: '先立稳单机内核的物理直觉：为什么快、内存怎么省、键怎么消、数据怎么落盘、原子性边界在哪里。',
      },
      {
        number: 2,
        title: 'Phase 2：高可用与水平扩展',
        shortTitle: '高可用与水平扩展',
        rangeLabel: 'EP 06–08',
        subtitle: '当单机扛不住故障与容量时，彻底拆清主从复制、哨兵切主脑裂与 16384 哈希槽各自承诺的边界。',
      },
      {
        number: 3,
        title: 'Phase 3：生产实战与应用层防线',
        shortTitle: '生产实战与应用层防线',
        rangeLabel: 'EP 09–13',
        subtitle: '把底层机制翻译成业务防线：双写一致性、穿透击穿雪崩、分布式锁争议与线上 5 分钟排障手册。',
      },
    ],
    episodes: [
      {
        order: 1,
        slug: 'redis-single-thread-event-loop',
        title: '为什么 Redis 单线程还能跑 10 万 QPS？',
        phaseNumber: 1,
        summary: '拆解内存与网络 RTT 量级差、epoll 事件循环、Redis 6+ 多线程 I/O 边界、RESP 报文与 Pipeline，以及单线程绝不能碰的阻塞红线。',
      },
      {
        order: 2,
        slug: 'redis-data-structures-encodings',
        title: '数据结构不是表面那样：为什么同样存 100 万条数据，内存差 5 倍？',
        phaseNumber: 1,
        summary: '深入 redisObject 对象头、SDS、listpack 紧凑编码、渐进式 Rehash 哈希表与跳表，理解选型背后的真实内存账。',
      },
      {
        order: 3,
        slug: 'redis-maxmemory-eviction',
        title: '过期键没立刻消失，内存触顶又会删谁？',
        phaseNumber: 1,
        summary: '厘清 TTL 惰性删除与定期抽样、maxmemory 8 种淘汰策略、近似 LRU/LFU、副本淘汰边界以及 UNLINK 异步释放。',
      },
      {
        order: 4,
        slug: 'redis-persistence-rdb-aof',
        title: '进程被 kill 之后，Redis 里还剩什么？',
        phaseNumber: 1,
        summary: '用重启事故算清 RDB 快照、fork 写时复制、AOF 三种刷盘窗口与混合持久化的真实取舍边界。',
      },
      {
        order: 5,
        slug: 'redis-transactions-lua-atomicity',
        title: 'Pipeline、事务与 Lua：Redis 里的“原子性”到底指什么？',
        phaseNumber: 1,
        summary: '辨清 Pipeline 批处理、MULTI/EXEC 不回滚语义、WATCH 乐观锁与 Lua 原子脚本的本质区别与使用红线。',
      },
      {
        order: 6,
        slug: 'redis-replication',
        title: '主从复制：副本怎么追上主节点，又为什么会丢数据？',
        phaseNumber: 2,
        summary: '顺着主库记账、从库照抄的主线，拆清异步复制缺口、offset/replid/积压缓冲区、PSYNC 续传与空主重启清库陷阱。',
      },
      {
        order: 7,
        slug: 'redis-replication-sentinel',
        title: '主节点挂了谁说了算？Sentinel 自动切主与脑裂止血',
        phaseNumber: 2,
        summary: '拆解哨兵主观/客观下线、quorum 与 majority 选举规则、四级选主排序，以及用 min-replicas-* 与 WAIT 给脑裂装止血阀。',
      },
      {
        order: 8,
        slug: 'redis-cluster-hash-slots',
        title: 'Redis 扩容靠的不是一致性哈希：16384 个槽如何托住水平扩展？',
        phaseNumber: 2,
        summary: '纠正一致性哈希误解，讲清 16384 哈希槽、Gossip 心跳位图、Hash Tag、MOVED/ASK 重定向与跨槽边界。',
      },
      {
        order: 9,
        slug: 'redis-cache-consistency',
        title: '缓存读写模式、双写一致性与多级缓存失效',
        phaseNumber: 3,
        summary: '对比 Cache-Aside 等读写模式、更新还是删除缓存、延迟双删与 Binlog 异步同步，以及本地缓存 + Redis 多级失效协调。',
      },
      {
        order: 10,
        slug: 'redis-cache-failure-modes',
        title: '高并发缓存防线：穿透、击穿与雪崩的底层止血手册',
        phaseNumber: 3,
        summary: '按故障触发机理逐一拆解缓存穿透、热点击穿与大面积雪崩，落地布隆过滤器、互斥重建、逻辑过期与多级限流降级。',
      },
      {
        order: 11,
        slug: 'redis-distributed-lock-basics',
        title: 'Redis 分布式锁（上）：从 SET NX PX 到 Watchdog 自动续期',
        phaseNumber: 3,
        summary: '从单机锁的每一步防坑出发：原子加锁、Owner Token、Lua 安全释放、可重入结构与 Watchdog 看门狗续期机制。',
      },
      {
        order: 12,
        slug: 'redis-distributed-lock-redlock',
        title: 'Redis 分布式锁（下）：主从切主丢锁、Redlock 之争与 Fencing Token',
        phaseNumber: 3,
        summary: '直面异步切主导致的双持锁事故、Kleppmann 与 Antirez 关于 Redlock 时钟与 GC STW 的交锋，以及 Fencing Token 终态防线。',
      },
      {
        order: 13,
        slug: 'redis-production-troubleshooting',
        title: '线上 Redis 卡顿、CPU 打满与内存暴涨：5 分钟排查手册',
        phaseNumber: 3,
        summary: '汇总生产应急排障动线：BigKey/HotKey 定位与拆解、SLOWLOG 与延迟医生、输出缓冲区打爆以及 fork/THP/Swap 系统毛刺。',
      },
    ],
  },
  {
    id: 'english',
    title: '工程师系统英语升级指南',
    subtitle: '10 篇打破“书面能写、开会发憋”的听・说・读・写闭环专栏',
    badge: '听说读写 · 10 篇',
    description:
      '告别孤立背词表和万能句式：基于真实跨国研发工作流与二语习得实证研究，先打通听力解码、口语语块自动化与读写反哺的底层飞轮，再逐一攻克站会、口头 CR、Grooming Pushback、Demo 与异步文档写作。',
    phases: [
      {
        number: 1,
        title: 'Phase 1：打破“书面行、开会憋”的四项底层训练',
        shortTitle: '听・说・读・写底层训练',
        rangeLabel: 'EP 01–04',
        subtitle: '先修语言操作系统：拆解同步会议过载根因，系统补齐连读弱读听力、语块口语自动化与读写反哺飞轮。',
      },
      {
        number: 2,
        title: 'Phase 2：跨国研发 4 类高频“开口会议”实战',
        shortTitle: '高频研发开口会议实战',
        rangeLabel: 'EP 05–08',
        subtitle: '覆盖真实工作里最让人发憋的四类英文会议：站会与百人发布、口头 CR 与临时 Huddle、Grooming Pushback、Demo/Retro/1:1。',
      },
      {
        number: 3,
        title: 'Phase 3：异步书面进阶与工程黑话地图',
        shortTitle: '异步书面与黑话进阶',
        rangeLabel: 'EP 09–10',
        subtitle: '把“已经能写”再升一档：低语境 BLUF、三档语气光谱、RFC/无指责复盘写法与外企研发高频潜台词解码。',
      },
    ],
    episodes: [
      {
        order: 1,
        slug: 'eng-english-why-meetings-choke',
        title: '为什么你书面英语挺稳，一进英文会议就憋得说不出话？',
        phaseNumber: 1,
        summary: '拆解 AI 时代的读写虚高假象、200ms 话轮窗口与 Levelt 认知过载，用 Paul Nation 四股模型找到缺失的流利度拼图。',
      },
      {
        order: 2,
        slug: 'eng-english-listening-connected-speech',
        title: '听力破壁（听）：单词全认识，为什么会上还是听漏一半？',
        phaseNumber: 1,
        summary: '拆清重音计时、弱读连读与吞音变形，告别看字幕假勤奋，落地每天 15 分钟盲听听写与多口音脱敏训练流。',
      },
      {
        order: 3,
        slug: 'eng-english-speaking-fluency-chunks',
        title: '口语自动化（说）：怎么戒掉脑内“中译英”，在 1 秒内接上话？',
        phaseNumber: 1,
        summary: '用高频工程动词短语语块替代逐词组装，结合 Shadowing 与 Paul Nation 4/3/2 压缩复述法，独自练出脱口而出的肌肉记忆。',
      },
      {
        order: 4,
        slug: 'eng-english-read-write-to-speak-flywheel',
        title: '让“读”和“写”反哺“听”和“说”：把每天的工作变成免费练兵场',
        phaseNumber: 1,
        summary: '在日常 Slack、PR 与技术播客中主动采集活语块，用“先盲写 → AI 最小 Diff → 开口念”把 AI 从拐杖变成口语私教。',
      },
      {
        order: 5,
        slug: 'eng-english-standup-and-release-calls',
        title: 'Daily Standup 与大型发布同步会：如何用 45 秒稳、准、短地说清进度与卡点？',
        phaseNumber: 2,
        summary: '从流水账切换到 Outcome + Blocker + Ask 结构，拆解百人发布同步会 15 秒冷静播报与 4/3/2 压缩演练。',
      },
      {
        order: 6,
        slug: 'eng-english-live-code-review-huddle',
        title: '实时口头 Code Review 与临时技术 Huddle：如何边切屏边流畅讲清方案与排障？',
        phaseNumber: 2,
        summary: '掌握共享屏幕时的口头路标短语、设计取舍与排查因果串讲，以及当场被问倒或发现漏边界时的体面兜底法。',
      },
      {
        order: 7,
        slug: 'eng-english-grooming-pushback-design-review',
        title: 'Grooming、需求加塞与架构评审：200ms 抢麦、插话与优雅 Pushback',
        phaseNumber: 2,
        summary: '拆解抢麦与买时间启动块、Grooming 边界追问与估算前提、四步二选一 Pushback 及架构分歧控场。',
      },
      {
        order: 8,
        slug: 'eng-english-demo-retro-one-on-one',
        title: 'Demo 演示、Retro 复盘与 1:1：如何讲业务价值、提尖锐反馈和早报风险？',
        phaseNumber: 2,
        summary: '面向非技术干系人做结果导向 Demo、Retro 对事不对人的系统反馈句式，以及 1:1 中的 No-Surprises 风险预警与成果汇报。',
      },
      {
        order: 9,
        slug: 'eng-english-async-bluf-tone-spectrum',
        title: '异步沟通与语气校准：低语境 BLUF、PR 评论分级与三档语气光谱',
        phaseNumber: 3,
        summary: '结合 GitLab BLUF 与 Google Code Review 分级规范，用 Soft / Neutral / Direct 三档语气光谱消除命令腔与过度道歉。',
      },
      {
        order: 10,
        slug: 'eng-english-docs-postmortem-jargon',
        title: '写给跨国团队看的长文档与工程黑话解码：RFC、无指责复盘与潜台词地图',
        phaseNumber: 3,
        summary: '落地 Google Technical Writing 原则与 Blameless Postmortem 写法，系统解码外企研发高频黑话与潜台词。',
      },
    ],
  },
];

export function formatEpisodeNumber(order: number): string {
  return `EP ${String(order).padStart(2, '0')}`;
}

export function getAllSeries(): SeriesDefinition[] {
  return SERIES_LIST;
}

export function getSeriesById(seriesId: string): SeriesDefinition | undefined {
  return SERIES_LIST.find((series) => series.id === seriesId);
}

export function getSeriesEpisodesWithStatus(
  seriesId: string,
  publishedPosts: BlogPost[]
): ResolvedSeriesEpisode[] {
  const series = getSeriesById(seriesId);
  if (!series) return [];

  const postBySlug = new Map<string, BlogPost>();
  for (const post of publishedPosts) {
    postBySlug.set(getPostSlug(post), post);
  }

  return series.episodes.map((ep) => {
    const post = postBySlug.get(ep.slug) ?? null;
    let status: EpisodeStatus = 'planned';
    if (post) {
      status = post.data.series === series.id ? 'published' : 'legacy';
    }

    return {
      ...ep,
      status,
      statusLabel: EPISODE_STATUS_META[status].label,
      href: post ? `/article/${ep.slug}` : null,
      post,
    };
  });
}

export function getSeriesProgress(episodes: ResolvedSeriesEpisode[]): SeriesProgress {
  const total = episodes.length;
  let publishedCount = 0;
  let legacyCount = 0;
  let plannedCount = 0;

  for (const ep of episodes) {
    if (ep.status === 'published') publishedCount += 1;
    else if (ep.status === 'legacy') legacyCount += 1;
    else plannedCount += 1;
  }

  const availableCount = publishedCount + legacyCount;
  const availablePercent = total > 0 ? Math.round((availableCount / total) * 100) : 0;
  const upgradedPercent = total > 0 ? Math.round((publishedCount / total) * 100) : 0;

  return {
    total,
    availableCount,
    publishedCount,
    legacyCount,
    plannedCount,
    availablePercent,
    upgradedPercent,
  };
}

export function getSeriesPhasesWithEpisodes(
  series: SeriesDefinition,
  episodes: ResolvedSeriesEpisode[]
): ResolvedSeriesPhase[] {
  return series.phases.map((phase) => {
    const phaseEpisodes = episodes.filter((ep) => ep.phaseNumber === phase.number);
    const publishedCount = phaseEpisodes.filter((ep) => ep.status === 'published').length;
    const availableCount = phaseEpisodes.filter((ep) => ep.status !== 'planned').length;
    return {
      ...phase,
      episodes: phaseEpisodes,
      availableCount,
      publishedCount,
      totalCount: phaseEpisodes.length,
    };
  });
}

export function findSeriesForSlug(
  slug: string,
  publishedPosts: BlogPost[] = []
): SeriesArticleInfo | null {
  for (const series of SERIES_LIST) {
    const index = series.episodes.findIndex((ep) => ep.slug === slug);
    if (index === -1) continue;

    const episodes = getSeriesEpisodesWithStatus(series.id, publishedPosts);
    const current = episodes[index];
    const phase =
      series.phases.find((p) => p.number === current.phaseNumber) ?? series.phases[0];
    const phases = getSeriesPhasesWithEpisodes(series, episodes);
    const progress = getSeriesProgress(episodes);

    return {
      series,
      phase,
      current,
      episodes,
      phases,
      prev: index > 0 ? episodes[index - 1] : null,
      next: index < episodes.length - 1 ? episodes[index + 1] : null,
      progress,
    };
  }

  return null;
}
