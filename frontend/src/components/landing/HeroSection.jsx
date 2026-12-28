import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  PlusCircle,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Clock,
  TrendingUp,
} from 'lucide-react';
import Button from '../common/Button';
import MatchRing from '../common/MatchRing';

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-24 overflow-hidden bg-grid-pattern">
      {/* Subtle blue glow accent */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-blue-500/10 dark:bg-sky-500/12 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-sky-500/10 border border-blue-200 dark:border-sky-400/25 text-xs font-medium text-blue-700 dark:text-sky-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Smart Skill-Graph Matching for Student Freelancers</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.08]">
              Weave your skills into{' '}
              <span className="text-blue-600 dark:text-sky-400">real-world projects.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
              SkillWeave connects vetted university developers and designers with startups, labs, and growing teams. Match by real technical skills, collaborate through clear milestones, and ship portfolio-grade software.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <Button
                size="lg"
                onClick={() => {
                  const el = document.querySelector('#featured-projects');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Find Projects
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                size="lg"
                variant="secondary"
                onClick={() => navigate('/register?role=client')}
              >
                <PlusCircle className="w-4 h-4 text-blue-600 dark:text-sky-400" />
                Post a Project
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                Verified campus talent
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-sky-400" />
                Milestone-based delivery
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Average match in &lt; 24h
              </span>
            </div>
          </div>

          {/* Right Live Preview Card */}
          <div className="lg:col-span-5 relative">
            <div className="card-surface rounded-3xl p-6 space-y-5 shadow-lg dark:shadow-sky-950/30">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-sky-500/15 border border-blue-200 dark:border-sky-400/30 flex items-center justify-center font-display font-bold text-sm text-blue-700 dark:text-sky-300 shrink-0">
                    LG
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      LaunchGrid Ventures · Verified
                    </div>
                    <div className="text-sm font-display font-bold text-slate-900 dark:text-slate-50 truncate">
                      Startup CRM Dashboard
                    </div>
                  </div>
                </div>
                <MatchRing percentage={92} size={58} strokeWidth={5} />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {['React', 'Tailwind CSS', 'Spring Boot', 'MySQL'].map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-sky-50 text-sky-700 border border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-400/30"
                  >
                    ✓ {skill}
                  </span>
                ))}
                <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-100 text-slate-500 border border-slate-200 dark:bg-slate-700/70 dark:text-slate-400 dark:border-slate-600">
                  Docker
                </span>
              </div>

              <div className="rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 dark:text-slate-400">Project Milestones</span>
                  <span className="font-mono text-blue-600 dark:text-sky-400 font-semibold">
                    3 / 4 Done
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                  <div className="h-full w-3/4 rounded-full bg-blue-600 dark:bg-sky-400" />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Budget Range</div>
                    <div className="text-sm font-mono font-semibold text-slate-900 dark:text-slate-50">
                      $1,200 – $1,800
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/student')}
                    className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-500 text-xs font-semibold text-white transition-colors"
                  >
                    Preview Dashboard →
                  </button>
                </div>
              </div>
            </div>

            {/* Floating mini metric badge */}
            <div className="hidden sm:flex items-center gap-3 absolute -bottom-5 -left-6 glass-panel rounded-2xl px-4 py-3 animate-float-slow">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <TrendingUp className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Monthly Payouts</div>
                <div className="text-sm font-mono font-bold text-slate-900 dark:text-slate-50">
                  $142,800+
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
