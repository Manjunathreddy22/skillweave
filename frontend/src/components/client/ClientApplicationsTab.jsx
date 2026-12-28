import { useState, useMemo, useEffect } from 'react';
import {
  CheckCircle2,
  XCircle,
  Star,
  GraduationCap,
  Calendar,
  ExternalLink,
  Github,
  Users,
  Eye,
  BookmarkCheck,
  Briefcase,
} from 'lucide-react';
import Badge from '../common/Badge';
import Button from '../common/Button';
import MatchRing from '../common/MatchRing';
import Modal from '../common/Modal';
import EmptyState from '../common/EmptyState';
import { calculateSkillMatch } from '../../utils/skillMatch';
import { formatCurrency, formatDate, getStatusStyle } from '../../utils/formatters';

const STATUS_FILTERS = ['All', 'Pending', 'Shortlisted', 'Accepted', 'Rejected'];

export default function ClientApplicationsTab({
  projects,
  applicants,
  initialProjectFilter = 'all',
  onUpdateStatus,
}) {
  const [statusFilter, setStatusFilter] = useState('All');
  const [projectFilter, setProjectFilter] = useState(initialProjectFilter || 'all');
  const [sortBy, setSortBy] = useState('match');
  const [selectedApplicant, setSelectedApplicant] = useState(null);

  useEffect(() => {
    setProjectFilter(initialProjectFilter || 'all');
  }, [initialProjectFilter]);

  const projectMap = useMemo(() => {
    const map = {};
    for (const p of projects) map[p.id] = p;
    return map;
  }, [projects]);

  const enriched = useMemo(() => {
    return applicants
      .filter((a) => Boolean(projectMap[a.projectId]))
      .map((app) => {
        const project = projectMap[app.projectId];
        const match = calculateSkillMatch(app.skills || [], project.requiredSkills || []);
        return { app, project, match };
      });
  }, [applicants, projectMap]);

  const filtered = useMemo(() => {
    const list = enriched.filter(({ app }) => {
      const statusOk = statusFilter === 'All' || app.status === statusFilter;
      const projectOk = projectFilter === 'all' || app.projectId === projectFilter;
      return statusOk && projectOk;
    });

    if (sortBy === 'match') {
      list.sort((a, b) => b.match.percentage - a.match.percentage);
    } else if (sortBy === 'budget') {
      list.sort((a, b) => (a.app.proposedBudget || 0) - (b.app.proposedBudget || 0));
    } else if (sortBy === 'newest') {
      list.sort((a, b) => new Date(b.app.appliedAt) - new Date(a.app.appliedAt));
    }
    return list;
  }, [enriched, statusFilter, projectFilter, sortBy]);

  const handleDecision = (app, project, status) => {
    onUpdateStatus(app, project, status);
    if (selectedApplicant?.app?.id === app.id) {
      setSelectedApplicant({
        app: { ...app, status },
        project,
        match: selectedApplicant.match,
      });
    }
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Filter toolbar */}
      <div className="card-surface rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap gap-2">
          {STATUS_FILTERS.map((status) => {
            const count =
              status === 'All'
                ? enriched.length
                : enriched.filter(({ app }) => app.status === status).length;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  statusFilter === status
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-sky-400/50'
                }`}
              >
                {status} <span className="ml-1 font-mono opacity-75">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <select
            aria-label="Filter by project"
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="input-surface px-3.5 py-2 rounded-xl text-sm"
          >
            <option value="all">All Posted Projects</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </select>

          <select
            aria-label="Sort applicants"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input-surface px-3.5 py-2 rounded-xl text-sm"
          >
            <option value="match">Sort: Highest Smart Match</option>
            <option value="budget">Sort: Lowest Proposed Budget</option>
            <option value="newest">Sort: Most Recent</option>
          </select>

          <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 sm:justify-end">
            Decisions sync live to the Student Dashboard
          </div>
        </div>
      </div>

      {/* Applicants List */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No applicants found"
          description="Try selecting a different project or status filter, or wait for students to submit proposals."
          actionLabel="Show All Applicants"
          onAction={() => {
            setStatusFilter('All');
            setProjectFilter('all');
          }}
        />
      ) : (
        <div className="space-y-4">
          {filtered.map(({ app, project, match }) => (
            <article
              key={app.id}
              className="card-surface rounded-2xl p-5 sm:p-6 hover:border-blue-300 dark:hover:border-sky-400/40 transition-colors space-y-4"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                {/* Student info */}
                <div className="flex items-start gap-4 min-w-0 flex-1">
                  <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center font-display font-bold text-sm text-white shrink-0 shadow-sm">
                    {app.studentInitials}
                  </div>
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="text-base sm:text-lg font-display font-bold text-slate-900 dark:text-slate-50">
                        {app.studentName}
                      </h3>
                      <Badge className={getStatusStyle(app.status)}>{app.status}</Badge>
                      <span className="inline-flex items-center gap-1 text-xs font-mono text-amber-600 dark:text-amber-300">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        {app.rating?.toFixed ? app.rating.toFixed(1) : app.rating}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="inline-flex items-center gap-1">
                        <GraduationCap className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400" />
                        {app.university}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Briefcase className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                        {app.completedProjects} completed
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        Applied {formatDate(app.appliedAt)}
                      </span>
                    </p>

                    <p className="text-xs text-blue-600 dark:text-sky-300 font-medium pt-0.5">
                      For: {project.title}
                    </p>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl pt-1">
                      {app.coverNote}
                    </p>
                  </div>
                </div>

                {/* Match + Budget */}
                <div className="flex items-center justify-between lg:flex-col lg:items-end gap-4 shrink-0 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-200 dark:border-slate-700">
                  <MatchRing percentage={match.percentage} size={58} strokeWidth={5} showLabel />
                  <div className="text-right">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Proposed Budget
                    </div>
                    <div className="text-lg font-mono font-bold text-slate-900 dark:text-slate-50">
                      {formatCurrency(app.proposedBudget)}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {app.estimatedDays} days delivery
                    </div>
                  </div>
                </div>
              </div>

              {/* Skill Chips */}
              <div className="flex flex-wrap gap-1.5">
                {(app.skills || []).map((skill) => {
                  const isMatch = match.matched.some(
                    (m) => m.toLowerCase() === skill.toLowerCase()
                  );
                  return (
                    <span
                      key={skill}
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${
                        isMatch
                          ? 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-400/30'
                          : 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-700/70 dark:text-slate-300 dark:border-slate-600'
                      }`}
                    >
                      {isMatch ? '✓ ' : ''}
                      {skill}
                    </span>
                  );
                })}
              </div>

              {/* Action Row */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-3">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setSelectedApplicant({ app, project, match })}
                >
                  <Eye className="w-3.5 h-3.5" />
                  View Profile &amp; Portfolio ({app.portfolio?.length || 0})
                </Button>

                <div className="flex flex-wrap items-center gap-2">
                  {app.status !== 'Shortlisted' && app.status !== 'Accepted' && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDecision(app, project, 'Shortlisted')}
                    >
                      <BookmarkCheck className="w-3.5 h-3.5" />
                      Shortlist
                    </Button>
                  )}
                  {app.status !== 'Rejected' && (
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDecision(app, project, 'Rejected')}
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      Reject
                    </Button>
                  )}
                  {app.status !== 'Accepted' && (
                    <Button
                      size="sm"
                      className="!bg-emerald-600 hover:!bg-emerald-500 !border-emerald-600 !text-white"
                      onClick={() => handleDecision(app, project, 'Accepted')}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Accept
                    </Button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Applicant Profile & Portfolio Modal */}
      <Modal
        isOpen={Boolean(selectedApplicant)}
        onClose={() => setSelectedApplicant(null)}
        title={selectedApplicant?.app?.studentName || ''}
        subtitle={
          selectedApplicant
            ? `${selectedApplicant.app.university} · ${selectedApplicant.app.degree}`
            : ''
        }
        size="lg"
      >
        {selectedApplicant && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Badge className={getStatusStyle(selectedApplicant.app.status)}>
                    {selectedApplicant.app.status}
                  </Badge>
                  <span className="text-xs font-mono text-amber-600 dark:text-amber-300 inline-flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    {selectedApplicant.app.rating}
                  </span>
                </div>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-50">
                  {selectedApplicant.app.headline}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {selectedApplicant.app.studentEmail}
                </p>
              </div>
              <MatchRing
                percentage={selectedApplicant.match.percentage}
                size={64}
                strokeWidth={5}
                showLabel
              />
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-50">
                About
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedApplicant.app.bio}
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-50">
                Proposal &amp; Bid
              </h4>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    Project:{' '}
                    <strong className="text-slate-900 dark:text-white">
                      {selectedApplicant.project.title}
                    </strong>
                  </span>
                  <span className="font-mono text-blue-600 dark:text-sky-400 font-semibold">
                    {formatCurrency(selectedApplicant.app.proposedBudget)} ·{' '}
                    {selectedApplicant.app.estimatedDays} days
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {selectedApplicant.app.coverNote}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-50">
                Skills
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {(selectedApplicant.app.skills || []).map((skill) => {
                  const isMatch = selectedApplicant.match.matched.some(
                    (m) => m.toLowerCase() === skill.toLowerCase()
                  );
                  return (
                    <Badge key={skill} variant={isMatch ? 'sky' : 'default'}>
                      {isMatch ? '✓ ' : ''}
                      {skill}
                    </Badge>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-50">
                Portfolio Projects ({selectedApplicant.app.portfolio?.length || 0})
              </h4>
              {selectedApplicant.app.portfolio?.length ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {selectedApplicant.app.portfolio.map((item) => (
                    <div
                      key={item.id || item.title}
                      className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-4 space-y-2.5 flex flex-col justify-between"
                    >
                      <div className="space-y-1.5">
                        <Badge variant="blue">{item.category}</Badge>
                        <div className="text-sm font-display font-bold text-slate-900 dark:text-slate-50">
                          {item.title}
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          {item.summary}
                        </p>
                        <div className="flex flex-wrap gap-1 pt-1">
                          {(item.tech || []).map((t) => (
                            <span
                              key={t}
                              className="px-2 py-0.5 rounded-full text-[10px] bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-3 text-xs pt-2 border-t border-slate-200 dark:border-slate-700">
                        {item.liveUrl && (
                          <a
                            href={item.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-blue-600 dark:text-sky-400 hover:underline"
                          >
                            <ExternalLink className="w-3 h-3" />
                            Demo
                          </a>
                        )}
                        {item.repoUrl && (
                          <a
                            href={item.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                          >
                            <Github className="w-3 h-3" />
                            Code
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  No portfolio items attached yet.
                </p>
              )}
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-700 flex flex-wrap justify-between gap-3">
              <Button variant="secondary" onClick={() => setSelectedApplicant(null)}>
                Close
              </Button>
              <div className="flex flex-wrap gap-2">
                {selectedApplicant.app.status !== 'Rejected' && (
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() =>
                      handleDecision(
                        selectedApplicant.app,
                        selectedApplicant.project,
                        'Rejected'
                      )
                    }
                  >
                    <XCircle className="w-4 h-4" />
                    Reject
                  </Button>
                )}
                {selectedApplicant.app.status !== 'Accepted' && (
                  <Button
                    size="sm"
                    className="!bg-emerald-600 hover:!bg-emerald-500 !border-emerald-600 !text-white"
                    onClick={() =>
                      handleDecision(
                        selectedApplicant.app,
                        selectedApplicant.project,
                        'Accepted'
                      )
                    }
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Accept Applicant
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
