export default function StatCard({ icon: Icon, label, value, trend, accent = 'blue' }) {
  const accentStyles = {
    blue: 'bg-blue-50 border-blue-200 text-blue-600 dark:bg-blue-500/15 dark:border-blue-400/25 dark:text-blue-400',
    sky: 'bg-sky-50 border-sky-200 text-sky-600 dark:bg-sky-500/15 dark:border-sky-400/25 dark:text-sky-400',
    emerald:
      'bg-emerald-50 border-emerald-200 text-emerald-600 dark:bg-emerald-500/15 dark:border-emerald-400/25 dark:text-emerald-400',
    amber:
      'bg-amber-50 border-amber-200 text-amber-600 dark:bg-amber-500/15 dark:border-amber-400/25 dark:text-amber-400',
  };

  return (
    <div className="card-surface rounded-2xl p-5 flex items-start justify-between gap-4 hover:border-blue-300 dark:hover:border-sky-400/40 transition-colors">
      <div className="space-y-1.5 min-w-0">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</p>
        <p className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-slate-50 tracking-tight">
          {value}
        </p>
        {trend && <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{trend}</p>}
      </div>
      {Icon && (
        <div
          className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${
            accentStyles[accent] || accentStyles.blue
          }`}
        >
          <Icon className="w-5 h-5" />
        </div>
      )}
    </div>
  );
}
