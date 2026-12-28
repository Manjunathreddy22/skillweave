import { useState, useMemo } from 'react';
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Users,
  Calendar,
  Clock,
  FolderKanban,
  AlertTriangle,
} from 'lucide-react';
import Badge from '../common/Badge';
import Button from '../common/Button';
import Modal from '../common/Modal';
import EmptyState from '../common/EmptyState';
import ProjectForm from './ProjectForm';
import { CATEGORIES, PROJECT_STATUSES } from '../../data/mockData';
import {
  formatBudgetRange,
  formatDate,
  formatRelativeTime,
  getStatusStyle,
} from '../../utils/formatters';

export default function ClientProjectsTab({
  projects,
  applicantCounts = {},
  onCreateClick,
  onUpdateProject,
  onDeleteProject,
  onViewApplicants,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');

  const [editingProject, setEditingProject] = useState(null);
  const [deletingProject, setDeletingProject] = useState(null);
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const statusOk = statusFilter === 'All' || project.status === statusFilter;
      const catOk =
        categoryFilter === 'All Categories' || project.category === categoryFilter;
      const queryOk =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.requiredSkills.some((s) => s.toLowerCase().includes(q));
      return statusOk && catOk && queryOk;
    });
  }, [projects, searchQuery, statusFilter, categoryFilter]);

  const handleSaveEdit = async (payload) => {
    if (!editingProject) return;
    setSaving(true);
    try {
      await onUpdateProject(editingProject.id, payload);
      setEditingProject(null);
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingProject) return;
    setSaving(true);
    try {
      await onDeleteProject(deletingProject.id);
      setDeletingProject(null);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Search & Filters */}
      <div className="card-surface rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search your projects by title or skill..."
              className="input-surface w-full pl-10 pr-4 py-2.5 rounded-xl text-sm"
            />
          </div>
          <div className="md:col-span-3">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm"
            >
              <option value="All">All Statuses</option>
              {PROJECT_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2 flex justify-end">
            <Button size="md" onClick={onCreateClick} className="w-full">
              <Plus className="w-4 h-4" />
              Post New
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>
            Showing <strong className="text-slate-900 dark:text-white">{filtered.length}</strong> of{' '}
            {projects.length} posted projects
          </span>
          <span className="text-blue-600 dark:text-sky-400 font-medium">
            Changes sync live with Student Browse Projects
          </span>
        </div>
      </div>

      {/* Project List */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={FolderKanban}
          title={projects.length === 0 ? 'No projects posted yet' : 'No matching projects'}
          description={
            projects.length === 0
              ? 'Publish your first project to start receiving Smart-Matched student applications.'
              : 'Try clearing your search or changing the status/category filters.'
          }
          actionLabel={projects.length === 0 ? 'Post First Project' : 'Reset Filters'}
          onAction={() => {
            if (projects.length === 0) {
              onCreateClick();
            } else {
              setSearchQuery('');
              setStatusFilter('All');
              setCategoryFilter('All Categories');
            }
          }}
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((project) => {
            const count = applicantCounts[project.id] ?? project.applicantsCount ?? 0;
            return (
              <article
                key={project.id}
                className="card-surface rounded-2xl p-5 sm:p-6 hover:border-blue-300 dark:hover:border-sky-400/40 transition-colors space-y-4"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="space-y-2 min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="blue">{project.category}</Badge>
                      <Badge className={getStatusStyle(project.status)}>{project.status}</Badge>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        Posted {formatRelativeTime(project.postedAt)}
                      </span>
                    </div>
                    <h3 className="text-lg font-display font-bold text-slate-900 dark:text-slate-50 leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
                      {project.summary || project.description}
                    </p>
                  </div>

                  <div className="lg:text-right shrink-0 space-y-1">
                    <div className="text-lg font-mono font-bold text-slate-900 dark:text-slate-50">
                      {formatBudgetRange(project.budgetMin, project.budgetMax)}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {project.experienceLevel}
                    </div>
                  </div>
                </div>

                {/* Required skills */}
                <div className="flex flex-wrap gap-1.5">
                  {project.requiredSkills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-sky-50 text-sky-700 border border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-400/25"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Meta & Controls */}
                <div className="pt-4 border-t border-slate-200 dark:border-slate-700 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400" />
                      {project.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      Due {formatDate(project.deadline)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onViewApplicants(project.id)}
                      className="inline-flex items-center gap-1.5 text-blue-600 dark:text-sky-400 hover:underline font-medium transition-colors"
                    >
                      <Users className="w-3.5 h-3.5" />
                      {count} {count === 1 ? 'applicant' : 'applicants'} →
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <select
                      aria-label={`Change status for ${project.title}`}
                      value={project.status}
                      onChange={(e) => onUpdateProject(project.id, { status: e.target.value })}
                      className="input-surface px-3 py-1.5 rounded-lg text-xs font-medium"
                    >
                      {PROJECT_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          Status: {st}
                        </option>
                      ))}
                    </select>

                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setEditingProject(project)}
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      Edit
                    </Button>

                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => setDeletingProject(project)}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Edit Project Modal */}
      <Modal
        isOpen={Boolean(editingProject)}
        onClose={() => setEditingProject(null)}
        title="Edit Project"
        subtitle={editingProject ? `Updating "${editingProject.title}"` : ''}
        size="lg"
      >
        <ProjectForm
          initialProject={editingProject}
          onSubmit={handleSaveEdit}
          onCancel={() => setEditingProject(null)}
          submitLabel="Save Project Changes"
          submitting={saving}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={Boolean(deletingProject)}
        onClose={() => setDeletingProject(null)}
        title="Delete Project?"
        subtitle="This action cannot be undone"
        size="sm"
      >
        {deletingProject && (
          <div className="space-y-5">
            <div className="flex items-start gap-3 p-4 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/25">
              <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
              <p className="text-sm text-rose-900 dark:text-rose-100 leading-relaxed">
                Are you sure you want to delete{' '}
                <strong className="font-semibold">{deletingProject.title}</strong>? It will also be
                removed from the Student Browse Projects feed.
              </p>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="secondary" onClick={() => setDeletingProject(null)}>
                Cancel
              </Button>
              <Button variant="danger" loading={saving} onClick={handleConfirmDelete}>
                <Trash2 className="w-4 h-4" />
                Delete Project
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
