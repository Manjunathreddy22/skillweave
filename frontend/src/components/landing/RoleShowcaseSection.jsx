import { useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  Building2,
  CheckCircle2,
  ArrowRight,
  Layers,
  Target,
  BarChart3,
  FileCheck2,
} from 'lucide-react';
import Button from '../common/Button';

export default function RoleShowcaseSection() {
  const navigate = useNavigate();

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Students Block */}
        <div
          id="for-students"
          className="scroll-mt-24 card-surface rounded-3xl p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-500/15 border border-sky-200 dark:border-sky-400/30 text-xs font-semibold text-sky-700 dark:text-sky-300">
              <GraduationCap className="w-3.5 h-3.5" />
              For Students
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-slate-50 tracking-tight">
              Turn real freelance sprints into an internship-winning portfolio.
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
              Showcase verified projects, discover roles matched to your exact tech stack, and manage every proposal and milestone from one clean SaaS workspace.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {[
                'Live Smart Match % per project',
                'Interactive milestone tracker',
                'Portfolio case study showcase',
                'Application status pipeline',
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200"
                >
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-sky-400 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="pt-2 flex flex-wrap gap-3">
              <Button onClick={() => navigate('/register?role=student')}>
                Create Student Account
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button variant="secondary" onClick={() => navigate('/student')}>
                Try Live Demo
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {[
              { icon: Target, label: 'Avg. Match Score', value: '86%', sub: 'Top 15% of roles' },
              { icon: Layers, label: 'Portfolio Cards', value: '1-Click', sub: 'Attach to bids' },
              { icon: BarChart3, label: 'Earnings View', value: 'Real-Time', sub: 'Monthly charts' },
              { icon: FileCheck2, label: 'Milestones', value: 'Tracked', sub: 'Clear sign-off' },
            ].map(({ icon: Icon, label, value, sub }) => (
              <div
                key={label}
                className="rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-4 space-y-2"
              >
                <Icon className="w-5 h-5 text-blue-600 dark:text-sky-400" />
                <div className="text-lg font-display font-bold text-slate-900 dark:text-slate-50">
                  {value}
                </div>
                <div className="text-xs font-medium text-slate-700 dark:text-slate-300">{label}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Clients Block */}
        <div
          id="for-clients"
          className="scroll-mt-24 card-surface rounded-3xl p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-3">
            {[
              { name: 'Priya Nair · IIT Madras', role: 'React + Spring Boot', score: '96%' },
              { name: 'Rohan Desai · BITS Pilani', role: 'Full-Stack & MySQL', score: '91%' },
              { name: 'Elena Roy · IIIT Hyderabad', role: 'UI/UX + Tailwind CSS', score: '88%' },
            ].map((candidate) => (
              <div
                key={candidate.name}
                className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
              >
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                    {candidate.name}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {candidate.role}
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-mono font-semibold bg-sky-50 text-sky-700 border border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-400/30">
                  {candidate.score}
                </span>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-500/15 border border-blue-200 dark:border-blue-400/30 text-xs font-semibold text-blue-700 dark:text-blue-300">
              <Building2 className="w-3.5 h-3.5" />
              For Startups &amp; Clients
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-slate-50 tracking-tight">
              Ship MVPs, internal dashboards, and APIs with vetted student builders.
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
              Post scoped projects with required skills and budget ranges. Review Smart-Matched applicants, accept the right builder, and sign off deliverables milestone by milestone.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Button onClick={() => navigate('/register?role=client')}>
                Post a Project
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button variant="secondary" onClick={() => navigate('/client')}>
                Try Client Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
