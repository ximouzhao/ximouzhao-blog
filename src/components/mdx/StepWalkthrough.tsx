import { useState } from 'react';

export interface WalkthroughStep {
  title: string;
  summary: string;
  tag?: string;
  tone?: 'info' | 'warning' | 'danger' | 'success';
  highlight?: string;
  code?: string;
}

interface StepWalkthroughProps {
  title?: string;
  steps: WalkthroughStep[];
}

const TONE_MAP = {
  info: {
    pill: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-500/35',
    bar: 'from-blue-600 to-indigo-500',
    callout: 'border-indigo-400/70 bg-indigo-50/70 dark:bg-indigo-950/35 text-indigo-950 dark:text-indigo-100',
  },
  warning: {
    pill: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-500/35',
    bar: 'from-amber-500 to-orange-500',
    callout: 'border-amber-400/80 bg-amber-50/75 dark:bg-amber-950/35 text-amber-950 dark:text-amber-100',
  },
  danger: {
    pill: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-500/35',
    bar: 'from-rose-500 to-pink-600',
    callout: 'border-rose-400/80 bg-rose-50/75 dark:bg-rose-950/35 text-rose-950 dark:text-rose-100',
  },
  success: {
    pill: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-500/35',
    bar: 'from-emerald-500 to-teal-500',
    callout: 'border-emerald-400/80 bg-emerald-50/75 dark:bg-emerald-950/35 text-emerald-950 dark:text-emerald-100',
  },
} as const;

export default function StepWalkthrough({ title = '分步拆解', steps }: StepWalkthroughProps) {
  const [index, setIndex] = useState(0);
  if (!steps || steps.length === 0) return null;

  const safeIndex = Math.min(Math.max(index, 0), steps.length - 1);
  const current = steps[safeIndex];
  const tone = TONE_MAP[current.tone || 'info'];
  const progress = Math.round(((safeIndex + 1) / steps.length) * 100);

  return (
    <section
      className="not-prose my-7 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-sm"
      aria-label={title}
    >
      {/* Header + Progress */}
      <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/75 px-4 sm:px-5 py-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold tracking-wide text-[var(--text-primary)]">
            🧭 {title}
          </span>
          <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
            步骤 {safeIndex + 1} / {steps.length}
          </span>
        </div>

        {/* Clickable step selector */}
        <div className="mt-2.5 flex flex-wrap gap-1.5" role="tablist" aria-label="步骤切换">
          {steps.map((step, i) => {
            const active = i === safeIndex;
            return (
              <button
                key={`${step.title}-${i}`}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setIndex(i)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : i < safeIndex
                      ? 'bg-[var(--bg-card)] text-[var(--accent)] border border-indigo-200 dark:border-indigo-500/30 hover:border-[var(--accent)]'
                      : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span className="tabular-nums">{i + 1}</span>
                <span className="hidden sm:inline max-w-[10rem] truncate">{step.title}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${tone.bar} transition-all duration-300`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Active Step Body */}
      <div className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <h4 className="text-base font-bold text-[var(--text-primary)] m-0">
            {safeIndex + 1}. {current.title}
          </h4>
          {current.tag && (
            <span className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${tone.pill}`}>
              {current.tag}
            </span>
          )}
        </div>

        <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--text-secondary)] m-0">
          {current.summary}
        </p>

        {current.code && (
          <pre className="mt-3.5 overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-3 text-xs leading-relaxed text-[var(--text-primary)] font-mono">
            <code>{current.code}</code>
          </pre>
        )}

        {current.highlight && (
          <div className={`mt-3.5 rounded-xl border-l-4 px-3.5 py-2.5 text-[13.5px] leading-relaxed ${tone.callout}`}>
            <span className="font-semibold">关键点：</span>
            {current.highlight}
          </div>
        )}

        {/* Controls */}
        <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5">
          <button
            type="button"
            disabled={safeIndex === 0}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            ← 上一步
          </button>

          <button
            type="button"
            onClick={() => setIndex(safeIndex === steps.length - 1 ? 0 : safeIndex + 1)}
            className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-indigo-500 cursor-pointer"
          >
            {safeIndex === steps.length - 1 ? '↺ 从头重看' : '下一步 →'}
          </button>
        </div>
      </div>
    </section>
  );
}
