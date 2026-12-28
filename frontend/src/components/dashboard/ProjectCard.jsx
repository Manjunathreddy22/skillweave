import { CheckCircle2, Clock, Users, Send } from 'lucide-react';
import MatchRing from '../common/MatchRing';
import Badge from '../common/Badge';
import Button from '../common/Button';
import { formatBudgetRange, formatRelativeTime } from '../../utils/formatters';

export default function ProjectCard({
  project,
  match,
  alreadyApplied = false,
  onViewDetails,
  onApply,
}) {
  return (
    <article className="card-surface card-surface-hover rounded-2xl p-5 flex flex-col justify-between gap-4">
      <div className="space-y-3.5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="blue">{project.category}</Badge>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                {formatRelativeTime(project.postedAt)}
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-display font-bold text-slate-900 dark:text-slate-50 leading-snug">
              {project.title}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 inline-flex items-center gap-1.5">
              {project.clientName}
              {project.clientVerified && (
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400" />
              )}
              <span className="opacity-40">•</span>
              <span>{project.experienceLevel}</span>
            </p>
          </div>
          <MatchRing percentage={match.percentage} size={54} strokeWidth={4.5} />
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
          {project.summary}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.requiredSkills.map((skill) => {
            const matched = match.matched.includes(skill);
            return (
              <span
                key={skill}
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${
                  matched
                    ? 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-400/30'
                    : 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-700/70 dark:text-slate-300 dark:border-slate-600'
                }`}
              >
                {matched ? '✓ ' : ''}
                {skill}
              </span>
            );
          })}
        </div>
      </div>

      <div className="pt-4 border-t border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-sm font-mono font-bold text-slate-900 dark:text-slate-50">
            {formatBudgetRange(project.budgetMin, project.budgetMax)}
          </div>
          <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {project.duration}
            </span>
            <span className="inline-flex items-center gap-1">
              <Users className="w-3 h-3" />
              {project.applicantsCount} bids
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={() => onViewDetails(project)}>
            View
          </Button>
          {alreadyApplied ? (
            <Badge
              variant="emerald"
              className="px-3 py-1.5 bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              Applied
            </Badge>
          ) : (
            <Button size="sm" onClick={() => onApply(project)}>
              <Send className="w-3.5 h-3.5" />
              Apply
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
