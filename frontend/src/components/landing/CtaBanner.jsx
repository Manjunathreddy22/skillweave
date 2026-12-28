import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import Button from '../common/Button';

export default function CtaBanner() {
  const navigate = useNavigate();

  return (
    <section className="pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto relative overflow-hidden rounded-3xl border border-blue-200 dark:border-sky-500/30 bg-blue-600 dark:bg-slate-800 p-10 sm:p-14 text-center shadow-lg">
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[220px] rounded-full bg-white/10 dark:bg-sky-400/15 blur-[90px]" />
        <div className="relative max-w-2xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 dark:bg-sky-500/15 border border-white/25 dark:border-sky-400/30 text-xs font-medium text-white dark:text-sky-200">
            <Sparkles className="w-3.5 h-3.5" />
            Ready to launch your next project?
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            Join thousands of students and startups building on SkillWeave.
          </h2>
          <p className="text-blue-100 dark:text-slate-300 text-sm sm:text-base">
            Preview both the Student and Client dashboards right now with realistic mock data—no credit card or local database required.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-3">
            <Button
              size="lg"
              className="!bg-white !text-blue-700 hover:!bg-blue-50 !border-white shadow-md dark:!bg-blue-600 dark:!text-white dark:hover:!bg-blue-500 dark:!border-blue-500"
              onClick={() => navigate('/register?role=student')}
            >
              Get Started Free
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              size="lg"
              className="!bg-blue-700/60 hover:!bg-blue-700 !text-white !border-white/30 dark:!bg-slate-700 dark:hover:!bg-slate-600 dark:!border-slate-600"
              onClick={() => navigate('/client')}
            >
              Explore Client Dashboard
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
