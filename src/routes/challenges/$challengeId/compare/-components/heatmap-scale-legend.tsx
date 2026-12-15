export function HeatmapScaleLegend() {
  return (
    <div className="inline-flex items-center gap-1.5 self-start rounded-pill bg-subtle-bg px-2.5 py-1.5 dark:bg-white/3">
      <span className="text-2xs font-medium text-fg-subtle">Weaker</span>
      <span
        aria-hidden="true"
        className="h-1.5 w-20 rounded-pill bg-linear-to-r from-heat-red/55 via-heat-amber/60 to-heat-green/60"
      />
      <span className="text-2xs font-medium text-fg-subtle">Stronger</span>
    </div>
  );
}
