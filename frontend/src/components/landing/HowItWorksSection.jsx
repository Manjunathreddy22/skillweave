import { UserPlus, Cpu, Rocket } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    icon: UserPlus,
    title: 'Build your verified profile',
    description:
      'Students add technical skills, coursework, and shipped portfolio projects. Clients outline scope, stack, and budget in under 3 minutes.',
  },
  {
    step: '02',
    icon: Cpu,
    title: 'Smart Match ranks the best fit',
    description:
      'Our skill-graph engine compares required project stacks against student profiles and surfaces transparent match percentages with skill-gap hints.',
  },
  {
    step: '03',
    icon: Rocket,
    title: 'Collaborate through milestones',
    description:
      'Track proposals, accept top applicants, break work into clear deliverables, and keep every review, deadline, and payout organized.',
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-sky-400">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-slate-50 mt-2 tracking-tight">
            From classroom skills to shipped software in three steps.
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-3 text-base">
            No noisy bidding wars or endless spreadsheets—just structured project matching built for modern student teams and startups.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map(({ step, icon: Icon, title, description }) => (
            <div
              key={step}
              className="card-surface card-surface-hover rounded-2xl p-7 relative overflow-hidden"
            >
              <span className="absolute top-5 right-6 font-mono text-3xl font-bold text-blue-600/10 dark:text-sky-400/15 select-none">
                {step}
              </span>
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-sky-500/15 border border-blue-200 dark:border-sky-400/25 flex items-center justify-center text-blue-600 dark:text-sky-400 mb-6">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-display font-bold text-slate-900 dark:text-slate-50">
                {title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mt-2.5">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
