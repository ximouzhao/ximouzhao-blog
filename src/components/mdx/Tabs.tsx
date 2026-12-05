import { useState, type ReactNode } from 'react';

export interface TabItem {
  label: string;
  badge?: string;
  content: ReactNode;
}

export default function Tabs({ items }: { items: TabItem[] }) {
  const [active, setActive] = useState(0);
  if (!items || items.length === 0) return null;

  return (
    <div className="not-prose my-6 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-2xs">
      <div
        className="flex flex-wrap border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/80 px-2 pt-2 gap-1"
        role="tablist"
      >
        {items.map((item, idx) => (
          <button
            key={item.label}
            type="button"
            role="tab"
            aria-selected={active === idx}
            onClick={() => setActive(idx)}
            className={`inline-flex items-center gap-1.5 rounded-t-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              active === idx
                ? 'bg-[var(--bg-card)] text-[var(--accent)] border-t border-x border-[var(--border-subtle)] -mb-px'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <span>{item.label}</span>
            {item.badge && (
              <span className="rounded bg-[var(--accent-soft)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--accent)]">
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </div>
      <div className="p-4 sm:p-5 text-[14.5px] leading-relaxed text-[var(--text-primary)]">
        {items[active]?.content}
      </div>
    </div>
  );
}
