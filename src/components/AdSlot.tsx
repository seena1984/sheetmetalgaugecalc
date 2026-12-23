interface AdSlotProps {
  slotId: string;
  format?: 'leaderboard' | 'rectangle';
}

/**
 * Non-intrusive, AdSense-ready responsive container.
 * Placed strictly between sections or below calculator outputs—never obstructing inputs or results.
 */
export function AdSlot({ slotId, format = 'leaderboard' }: AdSlotProps) {
  return (
    <aside
      aria-label="Sponsored placement"
      data-ad-slot={slotId}
      className="my-8 border border-slate-200 bg-slate-50/70 px-4 py-4 text-center"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-center gap-1">
        <span className="text-[11px] font-medium tracking-wide text-slate-400">
          Advertisement
        </span>
        <div
          className={`flex w-full items-center justify-center border border-dashed border-slate-200 bg-white/80 text-xs text-slate-400 ${
            format === 'leaderboard' ? 'min-h-[90px]' : 'min-h-[250px]'
          }`}
        >
          <span>Responsive Display Ad Unit ({slotId})</span>
        </div>
      </div>
    </aside>
  );
}
