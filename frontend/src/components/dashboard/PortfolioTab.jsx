import { useState } from 'react';
import { Plus, ExternalLink, Github, Trash2, FolderGit2 } from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';
import Modal from '../common/Modal';
import EmptyState from '../common/EmptyState';

const HEADER_TINTS = [
  'bg-blue-50 dark:bg-blue-500/15',
  'bg-sky-50 dark:bg-sky-500/15',
  'bg-slate-100 dark:bg-slate-700/60',
];

export default function PortfolioTab({ items, onAddItem, onDeleteItem }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Full-Stack Web');
  const [summary, setSummary] = useState('');
  const [techInput, setTechInput] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [repoUrl, setRepoUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) {
      setError('Please enter both a project title and summary.');
      return;
    }
    const tech = techInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    onAddItem({
      id: `port-${Date.now()}`,
      title: title.trim(),
      category,
      summary: summary.trim(),
      tech: tech.length ? tech : ['React', 'Tailwind CSS'],
      liveUrl: liveUrl.trim(),
      repoUrl: repoUrl.trim(),
    });

    setTitle('');
    setSummary('');
    setTechInput('');
    setLiveUrl('');
    setRepoUrl('');
    setError('');
    setModalOpen(false);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-display font-bold text-slate-900 dark:text-slate-50">
            Showcased Case Studies ({items.length})
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Attach real shipped projects so startups can evaluate your work quality immediately.
          </p>
        </div>
        <Button size="sm" onClick={() => setModalOpen(true)}>
          <Plus className="w-4 h-4" />
          Add Project
        </Button>
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={FolderGit2}
          title="No portfolio projects yet"
          description="Add your best college, hackathon, or internship builds to stand out to clients."
          actionLabel="Add First Project"
          onAction={() => setModalOpen(true)}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {items.map((item, idx) => (
            <article
              key={item.id}
              className="card-surface card-surface-hover rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div
                  className={`h-24 ${HEADER_TINTS[idx % HEADER_TINTS.length]} border-b border-slate-200 dark:border-slate-700 p-4 flex items-start justify-between`}
                >
                  <Badge variant="sky">{item.category}</Badge>
                  <button
                    type="button"
                    onClick={() => onDeleteItem(item.id)}
                    aria-label={`Delete ${item.title}`}
                    className="p-1.5 rounded-lg bg-white/80 dark:bg-slate-800/80 text-slate-500 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-500/20 border border-slate-200/80 dark:border-slate-600 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="p-5 space-y-3">
                  <h4 className="text-lg font-display font-bold text-slate-900 dark:text-slate-50">
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-700 border border-slate-200 dark:bg-slate-700/70 dark:text-slate-200 dark:border-slate-600"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-slate-200 dark:border-slate-700 flex items-center gap-4 text-xs font-medium">
                {item.liveUrl ? (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-blue-600 dark:text-sky-400 hover:underline"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Live Demo
                  </a>
                ) : (
                  <span className="text-slate-400">No live URL</span>
                )}
                {item.repoUrl && (
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                  >
                    <Github className="w-3.5 h-3.5" />
                    Source
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add Portfolio Project"
        subtitle="Showcase a project on your public SkillWeave profile"
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
              Project Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Campus Expense Splitter"
              className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm"
              >
                <option>Full-Stack Web</option>
                <option>Frontend / UI</option>
                <option>Backend &amp; APIs</option>
                <option>Mobile Apps</option>
                <option>Data &amp; AI</option>
                <option>UI/UX Design</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Tech Stack (comma-separated)
              </label>
              <input
                type="text"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                placeholder="React, Spring Boot, MySQL"
                className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
              Summary *
            </label>
            <textarea
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="What did you build and what impact did it have?"
              className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Live URL (optional)
              </label>
              <input
                type="url"
                value={liveUrl}
                onChange={(e) => setLiveUrl(e.target.value)}
                placeholder="https://..."
                className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                GitHub URL (optional)
              </label>
              <input
                type="url"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                placeholder="https://github.com/..."
                className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 rounded-xl px-3 py-2">
              {error}
            </p>
          )}

          <div className="pt-2 flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save Project</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
