import { useState, useEffect } from 'react';
import { Plus, X, Rocket, Save } from 'lucide-react';
import Button from '../common/Button';
import {
  CATEGORIES,
  EXPERIENCE_LEVELS,
  PROJECT_STATUSES,
  SUGGESTED_SKILLS,
} from '../../data/mockData';
import { normalizeSkill } from '../../utils/skillMatch';

const PROJECT_CATEGORIES = CATEGORIES.filter((c) => c !== 'All Categories');

function buildInitialState(initialProject) {
  if (initialProject) {
    return {
      title: initialProject.title || '',
      description: initialProject.description || initialProject.summary || '',
      requiredSkills: Array.isArray(initialProject.requiredSkills)
        ? [...initialProject.requiredSkills]
        : [],
      budgetMin: String(initialProject.budgetMin ?? ''),
      budgetMax: String(initialProject.budgetMax ?? initialProject.budgetMin ?? ''),
      duration: initialProject.duration || '4 weeks',
      deadline: initialProject.deadline || '',
      category: initialProject.category || PROJECT_CATEGORIES[0],
      experienceLevel: initialProject.experienceLevel || 'Intermediate',
      status: initialProject.status || 'Open',
    };
  }

  return {
    title: '',
    description: '',
    requiredSkills: ['React', 'Tailwind CSS'],
    budgetMin: '800',
    budgetMax: '1200',
    duration: '4 weeks',
    deadline: '',
    category: PROJECT_CATEGORIES[0],
    experienceLevel: 'Intermediate',
    status: 'Open',
  };
}

/**
 * Reusable validated form for both posting a new project and editing an existing one.
 */
export default function ProjectForm({
  initialProject = null,
  onSubmit,
  onCancel,
  submitLabel,
  submitting = false,
}) {
  const isEditing = Boolean(initialProject);
  const [form, setForm] = useState(() => buildInitialState(initialProject));
  const [skillInput, setSkillInput] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(buildInitialState(initialProject));
    setSkillInput('');
    setErrors({});
  }, [initialProject]);

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  const addSkill = (rawSkill) => {
    const clean = rawSkill.trim();
    if (!clean) return;
    const exists = form.requiredSkills.some(
      (s) => normalizeSkill(s) === normalizeSkill(clean)
    );
    if (!exists) {
      setField('requiredSkills', [...form.requiredSkills, clean]);
    }
    setSkillInput('');
  };

  const removeSkill = (skillToRemove) => {
    setField(
      'requiredSkills',
      form.requiredSkills.filter((s) => s !== skillToRemove)
    );
  };

  const validate = () => {
    const next = {};
    if (form.title.trim().length < 5) {
      next.title = 'Enter a clear project title (at least 5 characters).';
    }
    if (form.description.trim().length < 25) {
      next.description = 'Add a detailed description (at least 25 characters).';
    }
    if (form.requiredSkills.length === 0) {
      next.requiredSkills = 'Add at least one required skill for Smart Match.';
    }
    const min = Number(form.budgetMin);
    const max = Number(form.budgetMax);
    if (!min || min < 50) {
      next.budgetMin = 'Minimum budget must be at least $50.';
    }
    if (!max || max < min) {
      next.budgetMax = 'Maximum budget must be greater than or equal to minimum.';
    }
    if (!form.duration.trim()) {
      next.duration = 'Specify the expected duration (e.g., 4 weeks).';
    }
    if (!form.deadline) {
      next.deadline = 'Select a target deadline date.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const cleanDesc = form.description.trim();
    const summary =
      cleanDesc.length > 150 ? `${cleanDesc.slice(0, 147).trim()}...` : cleanDesc;

    await onSubmit({
      title: form.title.trim(),
      summary,
      description: cleanDesc,
      requiredSkills: form.requiredSkills,
      budgetMin: Number(form.budgetMin),
      budgetMax: Number(form.budgetMax),
      duration: form.duration.trim(),
      deadline: form.deadline,
      category: form.category,
      experienceLevel: form.experienceLevel,
      status: isEditing ? form.status : 'Open',
    });

    if (!isEditing) {
      setForm(buildInitialState(null));
      setSkillInput('');
    }
  };

  const quickSuggestions = SUGGESTED_SKILLS.filter(
    (s) => !form.requiredSkills.some((x) => normalizeSkill(x) === normalizeSkill(s))
  ).slice(0, 8);

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Title */}
      <div className="space-y-1.5">
        <label
          htmlFor="prj-title"
          className="block text-xs font-medium text-slate-700 dark:text-slate-300"
        >
          Project Title *
        </label>
        <input
          id="prj-title"
          type="text"
          value={form.title}
          onChange={(e) => setField('title', e.target.value)}
          placeholder="e.g., SaaS Analytics Dashboard & REST API"
          className={`input-surface w-full px-4 py-2.5 rounded-xl text-sm ${
            errors.title ? '!border-rose-500' : ''
          }`}
        />
        {errors.title && (
          <p className="text-xs text-rose-600 dark:text-rose-400">{errors.title}</p>
        )}
      </div>

      {/* Category / Experience / Status */}
      <div className={`grid grid-cols-1 ${isEditing ? 'sm:grid-cols-3' : 'sm:grid-cols-2'} gap-4`}>
        <div className="space-y-1.5">
          <label
            htmlFor="prj-category"
            className="block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Category *
          </label>
          <select
            id="prj-category"
            value={form.category}
            onChange={(e) => setField('category', e.target.value)}
            className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm"
          >
            {PROJECT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="prj-level"
            className="block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Experience Level *
          </label>
          <select
            id="prj-level"
            value={form.experienceLevel}
            onChange={(e) => setField('experienceLevel', e.target.value)}
            className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm"
          >
            {EXPERIENCE_LEVELS.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </select>
        </div>

        {isEditing && (
          <div className="space-y-1.5">
            <label
              htmlFor="prj-status"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              Project Status
            </label>
            <select
              id="prj-status"
              value={form.status}
              onChange={(e) => setField('status', e.target.value)}
              className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm"
            >
              {PROJECT_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Description */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label
            htmlFor="prj-desc"
            className="block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Project Description *
          </label>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            {form.description.trim().length} / 25 min chars
          </span>
        </div>
        <textarea
          id="prj-desc"
          rows={4}
          value={form.description}
          onChange={(e) => setField('description', e.target.value)}
          placeholder="Outline project goals, deliverables, collaboration cadence, and technical expectations..."
          className={`input-surface w-full px-4 py-2.5 rounded-xl text-sm resize-none ${
            errors.description ? '!border-rose-500' : ''
          }`}
        />
        {errors.description && (
          <p className="text-xs text-rose-600 dark:text-rose-400">{errors.description}</p>
        )}
      </div>

      {/* Required Skills */}
      <div className="space-y-2.5">
        <label
          htmlFor="prj-skill-input"
          className="block text-xs font-medium text-slate-700 dark:text-slate-300"
        >
          Required Skills *{' '}
          <span className="text-slate-500 dark:text-slate-400 font-normal">
            (Powers Smart Match)
          </span>
        </label>
        <div className="flex gap-2">
          <input
            id="prj-skill-input"
            type="text"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addSkill(skillInput);
              }
            }}
            placeholder="Type a skill and press Enter (e.g., Spring Boot)"
            className="input-surface flex-1 min-w-0 px-3.5 py-2.5 rounded-xl text-sm"
          />
          <Button type="button" variant="secondary" size="sm" onClick={() => addSkill(skillInput)}>
            <Plus className="w-4 h-4" />
            Add
          </Button>
        </div>

        {form.requiredSkills.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {form.requiredSkills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-sky-50 text-sky-700 border border-sky-200 dark:bg-sky-500/15 dark:text-sky-200 dark:border-sky-400/30"
              >
                {skill}
                <button
                  type="button"
                  onClick={() => removeSkill(skill)}
                  aria-label={`Remove ${skill}`}
                  className="text-sky-500 hover:text-sky-900 dark:text-sky-300/70 dark:hover:text-white transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}
        {errors.requiredSkills && (
          <p className="text-xs text-rose-600 dark:text-rose-400">{errors.requiredSkills}</p>
        )}

        {quickSuggestions.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-[11px] text-slate-500 dark:text-slate-400 mr-1">Quick add:</span>
            {quickSuggestions.map((skill) => (
              <button
                key={skill}
                type="button"
                onClick={() => addSkill(skill)}
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-sky-400/50 hover:text-blue-600 dark:hover:text-sky-300 transition-colors"
              >
                <Plus className="w-2.5 h-2.5" />
                {skill}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Budget / Duration / Deadline */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor="prj-budget-min"
            className="block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Min Budget (USD) *
          </label>
          <input
            id="prj-budget-min"
            type="number"
            min="50"
            value={form.budgetMin}
            onChange={(e) => setField('budgetMin', e.target.value)}
            className={`input-surface w-full px-3.5 py-2.5 rounded-xl text-sm font-mono ${
              errors.budgetMin ? '!border-rose-500' : ''
            }`}
          />
          {errors.budgetMin && (
            <p className="text-[11px] text-rose-600 dark:text-rose-400">{errors.budgetMin}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="prj-budget-max"
            className="block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Max Budget (USD) *
          </label>
          <input
            id="prj-budget-max"
            type="number"
            min="50"
            value={form.budgetMax}
            onChange={(e) => setField('budgetMax', e.target.value)}
            className={`input-surface w-full px-3.5 py-2.5 rounded-xl text-sm font-mono ${
              errors.budgetMax ? '!border-rose-500' : ''
            }`}
          />
          {errors.budgetMax && (
            <p className="text-[11px] text-rose-600 dark:text-rose-400">{errors.budgetMax}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="prj-duration"
            className="block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Duration *
          </label>
          <input
            id="prj-duration"
            type="text"
            value={form.duration}
            onChange={(e) => setField('duration', e.target.value)}
            placeholder="e.g., 4 weeks"
            className={`input-surface w-full px-3.5 py-2.5 rounded-xl text-sm ${
              errors.duration ? '!border-rose-500' : ''
            }`}
          />
          {errors.duration && (
            <p className="text-[11px] text-rose-600 dark:text-rose-400">{errors.duration}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="prj-deadline"
            className="block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Deadline *
          </label>
          <input
            id="prj-deadline"
            type="date"
            value={form.deadline}
            onChange={(e) => setField('deadline', e.target.value)}
            className={`input-surface w-full px-3.5 py-2.5 rounded-xl text-sm ${
              errors.deadline ? '!border-rose-500' : ''
            }`}
          />
          {errors.deadline && (
            <p className="text-[11px] text-rose-600 dark:text-rose-400">{errors.deadline}</p>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="pt-3 border-t border-slate-200 dark:border-slate-700 flex flex-wrap justify-end gap-3">
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" loading={submitting}>
          {isEditing ? <Save className="w-4 h-4" /> : <Rocket className="w-4 h-4" />}
          {submitLabel || (isEditing ? 'Save Changes' : 'Publish Project')}
        </Button>
      </div>
    </form>
  );
}
