import { PLATFORM_STATS } from '../../data/mockData';

export default function StatsSection() {
  return (
    <section className="relative py-12 border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {PLATFORM_STATS.map((stat) => (
            <div
              key={stat.label}
              className="card-surface rounded-2xl p-5 hover:border-blue-300 dark:hover:border-sky-400/40 transition-colors"
            >
              <div className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 mt-1">
                {stat.label}
              </div>
              <div className="text-[11px] font-mono text-blue-600 dark:text-sky-400 mt-2">
                {stat.trend}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
