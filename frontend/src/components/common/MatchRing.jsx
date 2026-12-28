import { getMatchTier } from '../../utils/skillMatch';

/**
 * Circular SVG Smart Match Percentage Gauge (Theme-Aware)
 */
export default function MatchRing({ percentage = 0, size = 56, strokeWidth = 5, showLabel = false }) {
  const clamped = Math.max(0, Math.min(100, Math.round(percentage)));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;
  const tier = getMatchTier(clamped);

  return (
    <div className="inline-flex items-center gap-2.5 shrink-0">
      <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90" aria-label={`${clamped}% skill match`}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--sw-ring-track)"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={tier.color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 0.5s ease-out, stroke 0.3s ease' }}
          />
        </svg>
        <span
          className={`absolute font-mono font-semibold leading-none ${tier.textClass}`}
          style={{ fontSize: Math.max(10, Math.round(size * 0.24)) }}
        >
          {clamped}%
        </span>
      </div>
      {showLabel && (
        <div className="leading-tight">
          <div className="text-xs font-semibold text-slate-900 dark:text-slate-50">Smart Match</div>
          <div className={`text-[11px] font-medium ${tier.textClass}`}>{tier.label}</div>
        </div>
      )}
    </div>
  );
}
