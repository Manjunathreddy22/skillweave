export default function Logo({ size = 'md', showTagline = false }) {
  const dimensions = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${dimensions} rounded-xl overflow-hidden bg-[#020617] border border-slate-200/80 dark:border-sky-400/25 shadow-sm dark:shadow-sky-500/15 shrink-0`}
      >
        <img
          src="/skillweave-logo.png"
          alt="SkillWeave logo"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex flex-col leading-none">
        <span className={`${textSize} font-display font-bold tracking-tight text-slate-900 dark:text-slate-50`}>
          Skill<span className="text-blue-600 dark:text-sky-400">Weave</span>
        </span>
        {showTagline && (
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400 mt-1">
            Campus Talent OS
          </span>
        )}
      </div>
    </div>
  );
}
