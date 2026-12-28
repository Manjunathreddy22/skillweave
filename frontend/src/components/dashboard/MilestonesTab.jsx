import { CheckCircle2, Circle, Clock, Calendar, Briefcase } from 'lucide-react';
import Badge from '../common/Badge';
import EmptyState from '../common/EmptyState';
import { formatCurrency, formatDate, getStatusStyle } from '../../utils/formatters';

const NEXT_STATUS = {
  'Not Started': 'In Progress',
  'In Progress': 'In Review',
  'In Review': 'Completed',
  Completed: 'Not Started',
};

export default function MilestonesTab({ projects, onCycleMilestone }) {
  if (!projects.length) {
    return (
      <EmptyState
        icon={Briefcase}
        title="No active projects assigned"
        description="Once a client accepts your proposal, your assigned workspace and milestone tracker will appear here."
      />
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {projects.map((project) => {
        const doneCount = project.milestones.filter((m) => m.status === 'Completed').length;
        const progress = Math.round((doneCount / Math.max(1, project.milestones.length)) * 100);

        return (
          <div key={project.id} className="card-surface rounded-2xl overflow-hidden">
            <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900/60">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-sky-500/15 border border-blue-200 dark:border-sky-400/30 flex items-center justify-center font-display font-bold text-sm text-blue-700 dark:text-sky-300 shrink-0">
                    {project.clientInitials}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-lg font-display font-bold text-slate-900 dark:text-slate-50">
                        {project.title}
                      </h3>
                      <Badge className={getStatusStyle(project.status)}>{project.status}</Badge>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex flex-wrap items-center gap-3">
                      <span>{project.clientName}</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        Target: {formatDate(project.deadline)}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="sm:text-right">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">Contract Value</div>
                  <div className="text-xl font-mono font-bold text-slate-900 dark:text-slate-50">
                    {formatCurrency(project.budget)}
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600 dark:text-slate-400">
                    Milestone Progress ({doneCount} of {project.milestones.length} completed)
                  </span>
                  <span className="font-mono font-semibold text-blue-600 dark:text-sky-400">
                    {progress}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-blue-600 dark:bg-sky-400 transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="divide-y divide-slate-200 dark:divide-slate-700">
              {project.milestones.map((ms) => {
                const isDone = ms.status === 'Completed';
                const isReview = ms.status === 'In Review';
                return (
                  <div
                    key={ms.id}
                    className="px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => onCycleMilestone(project.id, ms.id, NEXT_STATUS[ms.status])}
                      className="flex items-start gap-3 text-left group flex-1"
                      title="Click to advance milestone status"
                    >
                      {isDone ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      ) : isReview ? (
                        <Clock className="w-5 h-5 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-sky-400 shrink-0 mt-0.5 transition-colors" />
                      )}
                      <div>
                        <div
                          className={`text-sm font-medium ${
                            isDone
                              ? 'text-slate-400 line-through'
                              : 'text-slate-900 dark:text-slate-50'
                          }`}
                        >
                          {ms.title}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          Due {formatDate(ms.due)} · Click to mark as{' '}
                          <span className="text-blue-600 dark:text-sky-400 font-medium">
                            {NEXT_STATUS[ms.status]}
                          </span>
                        </div>
                      </div>
                    </button>

                    <div className="flex items-center justify-between sm:justify-end gap-4 pl-8 sm:pl-0">
                      <span className="text-sm font-mono font-semibold text-slate-800 dark:text-slate-200">
                        {formatCurrency(ms.amount)}
                      </span>
                      <Badge className={getStatusStyle(ms.status)}>{ms.status}</Badge>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
