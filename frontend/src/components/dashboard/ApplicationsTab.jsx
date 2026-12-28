import { useState } from 'react';
import { Send, Calendar, Trash2, Compass } from 'lucide-react';
import Badge from '../common/Badge';
import MatchRing from '../common/MatchRing';
import EmptyState from '../common/EmptyState';
import { calculateSkillMatch } from '../../utils/skillMatch';
import { formatCurrency, formatDate, getStatusStyle } from '../../utils/formatters';

const STATUS_FILTERS = ['All', 'Pending', 'Shortlisted', 'Accepted', 'Rejected'];

export default function ApplicationsTab({
  applications,
  studentSkills,
  onWithdraw,
  onBrowseProjects,
}) {
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = applications.filter(
    (app) => statusFilter === 'All' || app.status === statusFilter
  );

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {STATUS_FILTERS.map((status) => {
            const count =
              status === 'All'
                ? applications.length
                : applications.filter((a) => a.status === status).length;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  statusFilter === status
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-sky-400/50'
                }`}
              >
                {status} <span className="ml-1 font-mono opacity-75">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Send}
          title={
            statusFilter === 'All'
              ? 'No applications yet'
              : `No ${statusFilter.toLowerCase()} applications`
          }
          description="Explore open startup projects matched to your skills and send a tailored proposal."
          actionLabel="Browse Projects"
          onAction={onBrowseProjects}
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((app) => {
            const match = calculateSkillMatch(studentSkills, app.requiredSkills || []);
            return (
              <div
                key={app.id}
                className="card-surface rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
              >
                <div className="flex items-start gap-4 min-w-0 flex-1">
                  <MatchRing percentage={match.percentage} size={52} strokeWidth={4.5} />
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base font-display font-bold text-slate-900 dark:text-slate-50">
                        {app.projectTitle}
                      </h3>
                      <Badge className={getStatusStyle(app.status)}>{app.status}</Badge>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span>{app.clientName}</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        Applied {formatDate(app.appliedAt)}
                      </span>
                      <span className="font-mono text-slate-700 dark:text-slate-300">
                        {app.estimatedDays} days estimate
                      </span>
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 max-w-3xl">
                      {app.coverNote}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between lg:justify-end gap-5 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-200 dark:border-slate-700 shrink-0">
                  <div className="text-left lg:text-right">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Proposed Bid</div>
                    <div className="text-lg font-mono font-bold text-slate-900 dark:text-slate-50">
                      {formatCurrency(app.proposedBudget)}
                    </div>
                  </div>
                  {app.status === 'Pending' && (
                    <button
                      type="button"
                      onClick={() => onWithdraw(app.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/25 hover:bg-rose-100 dark:hover:bg-rose-500/20 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Withdraw
                    </button>
                  )}
                  {app.status === 'Accepted' && (
                    <button
                      type="button"
                      onClick={onBrowseProjects}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-500/10 border border-sky-200 dark:border-sky-500/25 hover:bg-sky-100 dark:hover:bg-sky-500/20 transition-colors"
                    >
                      <Compass className="w-3.5 h-3.5" />
                      View More
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
