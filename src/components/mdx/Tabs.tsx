import { useState, type ReactNode } from 'react';

export interface TabItem {
  label: string;
  content: ReactNode;
}

export default function Tabs({ items }: { items: TabItem[] }) {
  const [active, setActive] = useState(0);
  if (!items || items.length === 0) return null;

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
      <div className="flex flex-wrap border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2 pt-2 gap-1" role="tablist">
        {items.map((item, idx) => (
          <button
            key={item.label}
            type="button"
            role="tab"
            aria-selected={active === idx}
            onClick={() => setActive(idx)}
            className={`rounded-t-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              active === idx
                ? 'bg-[var(--bg-card)] text-[var(--accent)] border-t border-x border-[var(--border-subtle)] -mb-px'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="p-4 text-sm leading-relaxed text-[var(--text-primary)]">
        {items[active]?.content}
      </div>
    </div>
  );
}
