import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Users, Search } from 'lucide-react';
import { INITIAL_STUDENT_PROFILE, CATEGORIES } from '../../data/mockData';
import { projectService } from '../../services/projectService';
import { calculateSkillMatch } from '../../utils/skillMatch';
import { formatBudgetRange, formatRelativeTime } from '../../utils/formatters';
import MatchRing from '../common/MatchRing';
import Badge from '../common/Badge';
import Button from '../common/Button';
import Modal from '../common/Modal';

export default function FeaturedProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewProject, setPreviewProject] = useState(null);
  const navigate = useNavigate();

  const allProjects = projectService.getStoredProjectsSync();

  const filtered = allProjects
    .filter((project) => {
      const matchesCat =
        selectedCategory === 'All Categories' || project.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.requiredSkills.some((s) => s.toLowerCase().includes(q)) ||
        project.clientName.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    })
    .slice(0, 6);

  return (
    <section
      id="featured-projects"
      className="py-24 bg-slate-100/70 dark:bg-[#0f172a]/55 border-y border-slate-200 dark:border-slate-800 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-sky-400">
              Featured Projects
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-slate-50 mt-2 tracking-tight">
              Open roles with live Smart Match scores.
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mt-3 text-base">
              Sample match percentages shown for a full-stack student profile (React, Java, Spring Boot, MySQL, Tailwind CSS).
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills or project title..."
              className="input-surface w-full pl-10 pr-4 py-2.5 rounded-xl text-sm"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.slice(0, 6).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-sky-400/50 hover:text-blue-600 dark:hover:text-sky-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="card-surface rounded-2xl p-10 text-center">
            <p className="text-slate-700 dark:text-slate-300 font-medium">
              No featured projects match your search.
            </p>
            <Button
              variant="secondary"
              size="sm"
              className="mt-4"
              onClick={() => {
                setSelectedCategory('All Categories');
                setSearchQuery('');
              }}
            >
              Reset filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((project) => {
              const match = calculateSkillMatch(
                INITIAL_STUDENT_PROFILE.skills,
                project.requiredSkills
              );
              return (
                <article
                  key={project.id}
                  className="card-surface card-surface-hover rounded-2xl p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <Badge variant="blue">{project.category}</Badge>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400">
                            {formatRelativeTime(project.postedAt)}
                          </span>
                        </div>
                        <h3 className="text-lg font-display font-bold text-slate-900 dark:text-slate-50 leading-snug">
                          {project.title}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 inline-flex items-center gap-1.5">
                          {project.clientName}
                          {project.clientVerified && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400" />
                          )}
                        </p>
                      </div>
                      <MatchRing percentage={match.percentage} size={52} strokeWidth={4.5} />
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {project.requiredSkills.map((skill) => {
                        const isMatched = match.matched.includes(skill);
                        return (
                          <span
                            key={skill}
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${
                              isMatched
                                ? 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-400/25'
                                : 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-700/70 dark:text-slate-300 dark:border-slate-600'
                            }`}
                          >
                            {skill}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-mono font-semibold text-slate-900 dark:text-slate-50">
                        {formatBudgetRange(project.budgetMin, project.budgetMax)}
                      </div>
                      <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {project.duration}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {project.applicantsCount} applied
                        </span>
                      </div>
                    </div>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setPreviewProject(project)}
                    >
                      Details
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-10 text-center">
          <Button size="lg" variant="outline" onClick={() => navigate('/student')}>
            Explore All Projects in Student Dashboard
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Preview modal on landing page */}
      <Modal
        isOpen={Boolean(previewProject)}
        onClose={() => setPreviewProject(null)}
        title={previewProject?.title || ''}
        subtitle={
          previewProject
            ? `${previewProject.clientName} · ${previewProject.category} · ${previewProject.duration}`
            : ''
        }
      >
        {previewProject && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Budget Range</div>
                <div className="text-xl font-mono font-bold text-slate-900 dark:text-slate-50">
                  {formatBudgetRange(previewProject.budgetMin, previewProject.budgetMax)}
                </div>
              </div>
              <MatchRing
                percentage={
                  calculateSkillMatch(INITIAL_STUDENT_PROFILE.skills, previewProject.requiredSkills)
                    .percentage
                }
                size={60}
                strokeWidth={5}
                showLabel
              />
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-50 mb-2">
                Project Scope
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {previewProject.description}
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-50 mb-2">
                Expected Deliverables
              </h4>
              <ul className="space-y-1.5">
                {previewProject.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-sky-400 shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row justify-end gap-3">
              <Button variant="secondary" onClick={() => setPreviewProject(null)}>
                Close
              </Button>
              <Button onClick={() => navigate('/register?role=student')}>
                Sign Up to Apply
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
