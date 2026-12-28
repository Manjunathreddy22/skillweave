import { useState } from 'react';
import { Plus, X, Save, Sparkles, GraduationCap, MapPin, Briefcase } from 'lucide-react';
import Button from '../common/Button';
import { SUGGESTED_SKILLS } from '../../data/mockData';
import { normalizeSkill } from '../../utils/skillMatch';

export default function ProfileTab({ profile, onSaveProfile, onSkillsChange }) {
  const [form, setForm] = useState({
    fullName: profile.fullName,
    headline: profile.headline,
    university: profile.university,
    degree: profile.degree,
    graduationYear: profile.graduationYear,
    location: profile.location,
    availability: profile.availability,
    hourlyRate: profile.hourlyRate,
    bio: profile.bio,
  });
  const [newSkill, setNewSkill] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    onSaveProfile({ ...profile, ...form, hourlyRate: Number(form.hourlyRate) || profile.hourlyRate });
  };

  const addSkill = (skillLabel) => {
    const clean = skillLabel.trim();
    if (!clean) return;
    const exists = profile.skills.some((s) => normalizeSkill(s) === normalizeSkill(clean));
    if (exists) {
      setNewSkill('');
      return;
    }
    onSkillsChange([...profile.skills, clean]);
    setNewSkill('');
  };

  const removeSkill = (skillToRemove) => {
    onSkillsChange(profile.skills.filter((s) => s !== skillToRemove));
  };

  const quickSuggestions = SUGGESTED_SKILLS.filter(
    (s) => !profile.skills.some((existing) => normalizeSkill(existing) === normalizeSkill(s))
  ).slice(0, 8);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 animate-fade-in">
      {/* Left: Profile Form */}
      <form onSubmit={handleSave} className="xl:col-span-2 card-surface rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center text-lg font-display font-bold text-white shadow-sm shrink-0">
              {profile.avatarInitials}
            </div>
            <div>
              <h3 className="text-lg font-display font-bold text-slate-900 dark:text-slate-50">
                {profile.fullName}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mt-0.5">
                <GraduationCap className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400" />
                {profile.university} · Class of {profile.graduationYear}
              </p>
            </div>
          </div>
          <Button type="submit" size="sm">
            <Save className="w-4 h-4" />
            Save Changes
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
              Full Name
            </label>
            <input
              type="text"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm"
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
              Hourly Rate (USD)
            </label>
            <input
              type="number"
              min="5"
              value={form.hourlyRate}
              onChange={(e) => setForm({ ...form, hourlyRate: e.target.value })}
              className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm font-mono"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
            Professional Headline
          </label>
          <input
            type="text"
            value={form.headline}
            onChange={(e) => setForm({ ...form, headline: e.target.value })}
            className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
              University
            </label>
            <input
              type="text"
              value={form.university}
              onChange={(e) => setForm({ ...form, university: e.target.value })}
              className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm"
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
              Degree / Major
            </label>
            <input
              type="text"
              value={form.degree}
              onChange={(e) => setForm({ ...form, degree: e.target.value })}
              className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              Location
            </label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm"
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
              Availability
            </label>
            <input
              type="text"
              value={form.availability}
              onChange={(e) => setForm({ ...form, availability: e.target.value })}
              className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">Bio</label>
          <textarea
            rows={4}
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
            className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm resize-none"
          />
        </div>

        {/* Experience section */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-700 space-y-3">
          <h4 className="text-sm font-display font-bold text-slate-900 dark:text-slate-50 flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-blue-600 dark:text-sky-400" />
            Experience Highlights
          </h4>
          {profile.experience.map((exp) => (
            <div
              key={exp.id}
              className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-4 space-y-1"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                  {exp.title}
                </div>
                <span className="text-[11px] font-mono text-blue-600 dark:text-sky-400">
                  {exp.period}
                </span>
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">{exp.org}</div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pt-1">
                {exp.summary}
              </p>
            </div>
          ))}
        </div>
      </form>

      {/* Right: Live Skills Manager powering Smart Match */}
      <div className="card-surface rounded-2xl p-6 space-y-5 h-fit">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-sky-300 mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            Live Smart Match Inputs
          </div>
          <h3 className="text-base font-display font-bold text-slate-900 dark:text-slate-50">
            Your Technical Skills
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Changes immediately recalculate your match percentage across all open projects.
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            addSkill(newSkill);
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            placeholder="Add a skill (e.g., Docker)"
            className="input-surface flex-1 min-w-0 px-3.5 py-2 rounded-xl text-sm"
          />
          <Button type="submit" size="sm" className="shrink-0">
            <Plus className="w-4 h-4" />
            Add
          </Button>
        </form>

        <div className="flex flex-wrap gap-2">
          {profile.skills.map((skill) => (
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

        {quickSuggestions.length > 0 && (
          <div className="pt-4 border-t border-slate-200 dark:border-slate-700 space-y-2.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Quick Add Suggestions
            </div>
            <div className="flex flex-wrap gap-1.5">
              {quickSuggestions.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => addSkill(skill)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-sky-400/50 hover:text-blue-600 dark:hover:text-sky-300 transition-colors"
                >
                  <Plus className="w-3 h-3" />
                  {skill}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
