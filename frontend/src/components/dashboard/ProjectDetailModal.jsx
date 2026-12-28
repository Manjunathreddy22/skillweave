import { CheckCircle2, Calendar, Clock, Users, AlertCircle, Send } from 'lucide-react';
import Modal from '../common/Modal';
import MatchRing from '../common/MatchRing';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { formatBudgetRange, formatDate } from '../../utils/formatters';

export default function ProjectDetailModal({
  project,
  match,
  alreadyApplied,
  onClose,
  onApply,
}) {
  if (!project) return null;

  return (
    <Modal
      isOpen={Boolean(project)}
      onClose={onClose}
      title={project.title}
      subtitle={`${project.clientName} · ${project.category} · ${project.experienceLevel}`}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
          <div className="space-y-2">
            <div className="text-xs text-slate-500 dark:text-slate-400">Project Budget</div>
            <div className="text-2xl font-mono font-bold text-slate-900 dark:text-slate-50">
              {formatBudgetRange(project.budgetMin, project.budgetMax)}
            </div>
            <div className="flex flex-wrap gap-3 text-xs text-slate-500 dark:text-slate-400 pt-1">
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400" />
                {project.duration}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                Due {formatDate(project.deadline)}
              </span>
              <span className="inline-flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-slate-400" />
                {project.applicantsCount} applicants
              </span>
            </div>
          </div>

          <div className="flex sm:justify-end items-center border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-200 dark:border-slate-700">
            <MatchRing percentage={match?.percentage || 0} size={68} strokeWidth={5.5} showLabel />
          </div>
        </div>

        {/* Smart Match Breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl bg-sky-50/70 dark:bg-sky-500/5 border border-sky-200 dark:border-sky-500/25 p-3.5">
            <div className="text-xs font-semibold text-sky-700 dark:text-sky-300 mb-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Matched Skills ({match?.matched.length || 0})
            </div>
            <div className="flex flex-wrap gap-1.5">
              {match?.matched.length ? (
                match.matched.map((s) => (
                  <Badge key={s} variant="sky">
                    {s}
                  </Badge>
                ))
              ) : (
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  No overlapping skills yet
                </span>
              )}
            </div>
          </div>
          <div className="rounded-xl bg-amber-50/70 dark:bg-amber-500/5 border border-amber-200 dark:border-amber-500/25 p-3.5">
            <div className="text-xs font-semibold text-amber-700 dark:text-amber-300 mb-2 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5" />
              Missing Skills ({match?.missing.length || 0})
            </div>
            <div className="flex flex-wrap gap-1.5">
              {match?.missing.length ? (
                match.missing.map((s) => (
                  <Badge key={s} variant="amber">
                    {s}
                  </Badge>
                ))
              ) : (
                <span className="text-xs text-emerald-700 dark:text-emerald-300 font-medium">
                  100% skill coverage!
                </span>
              )}
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-50 mb-2">
            Overview
          </h4>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {project.description}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-50 mb-2">
            Deliverables
          </h4>
          <ul className="space-y-2">
            {project.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
              >
                <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-sky-400 shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-4 border-t border-slate-200 dark:border-slate-700 flex justify-end gap-3">
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
          {alreadyApplied ? (
            <Badge className="px-4 py-2 text-sm bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30">
              <CheckCircle2 className="w-4 h-4" />
              Already Applied
            </Badge>
          ) : (
            <Button
              onClick={() => {
                onClose();
                onApply(project);
              }}
            >
              <Send className="w-4 h-4" />
              Submit Proposal
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
}
