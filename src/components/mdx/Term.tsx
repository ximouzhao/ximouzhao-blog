import { useEffect, useId, useRef, useState, type ReactNode } from 'react';

interface TermProps {
  term?: string;
  explain: string;
  children?: ReactNode;
}

export default function Term({ term, explain, children }: TermProps) {
  const [hoverOpen, setHoverOpen] = useState(false);
  const [pinnedOpen, setPinnedOpen] = useState(false);
  const wrapRef = useRef<HTMLSpanElement>(null);
  const tooltipId = useId();
  const open = hoverOpen || pinnedOpen;

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent | TouchEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setPinnedOpen(false);
        setHoverOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPinnedOpen(false);
        setHoverOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('touchstart', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('touchstart', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const label = children ?? term;

  return (
    <span
      ref={wrapRef}
      className="relative inline-block align-baseline"
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setHoverOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') setHoverOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-describedby={open ? tooltipId : undefined}
        onClick={() => setPinnedOpen((v) => !v)}
        className="inline cursor-help border-b border-dashed border-indigo-500/75 dark:border-indigo-400/75 px-0.5 font-medium text-indigo-700 dark:text-indigo-300 hover:bg-indigo-500/10 rounded-xs transition-colors"
      >
        {label}
      </button>

      {open && (
        <span
          id={tooltipId}
          role="tooltip"
          className="not-prose absolute bottom-full left-1/2 z-40 mb-2 w-64 max-w-[82vw] -translate-x-1/2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3 text-left text-xs leading-relaxed text-[var(--text-secondary)] shadow-lg"
        >
          {term && (
            <span className="mb-1 block font-bold text-[var(--text-primary)]">
              {term}
            </span>
          )}
          <span className="block">{explain}</span>
        </span>
      )}
    </span>
  );
}
