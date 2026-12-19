export function RunCounter({ used, total }: { used: number; total: number }) {
  const pct = used / total
  const circumference = 2 * Math.PI * 7

  return (
    <div className="flex items-center gap-2 rounded-full border border-edge bg-surface px-3 py-1.5 text-xs font-medium text-fg">
      <svg width="18" height="18" viewBox="0 0 18 18" className="-rotate-90">
        <circle cx="9" cy="9" r="7" fill="none" stroke="#27272a" strokeWidth="2" />
        <circle
          cx="9"
          cy="9"
          r="7"
          fill="none"
          stroke="#fa5d19"
          strokeWidth="2"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - pct)}
          strokeLinecap="round"
        />
      </svg>
      {used}/{total} free daily runs
    </div>
  )
}
