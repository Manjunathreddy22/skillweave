import { useState, useEffect } from 'react';
import {
  Save,
  Building2,
  Mail,
  Globe,
  MapPin,
  Users,
  CheckCircle2,
  Pencil,
} from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';

export default function ClientProfileTab({ profile, projectsCount, onSaveProfile }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    fullName: profile.fullName || '',
    companyName: profile.companyName || '',
    email: profile.email || '',
    industry: profile.industry || '',
    location: profile.location || '',
    website: profile.website || '',
    teamSize: profile.teamSize || '',
    description: profile.description || '',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    setForm({
      fullName: profile.fullName || '',
      companyName: profile.companyName || '',
      email: profile.email || '',
      industry: profile.industry || '',
      location: profile.location || '',
      website: profile.website || '',
      teamSize: profile.teamSize || '',
      description: profile.description || '',
    });
  }, [profile]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.companyName.trim()) {
      setError('Both your name and company name are required.');
      return;
    }
    if (!form.email.trim() || !form.email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    const initials = form.fullName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || '')
      .join('');

    onSaveProfile({
      ...profile,
      ...form,
      fullName: form.fullName.trim(),
      companyName: form.companyName.trim(),
      email: form.email.trim().toLowerCase(),
      avatarInitials: initials || profile.avatarInitials,
    });
    setEditing(false);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 animate-fade-in">
      {/* Main Form / View */}
      <div className="xl:col-span-2 card-surface rounded-2xl p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center text-lg font-display font-bold text-white shadow-sm shrink-0">
              {profile.avatarInitials}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-xl font-display font-bold text-slate-900 dark:text-slate-50">
                  {profile.fullName}
                </h3>
                {profile.verified && (
                  <Badge variant="sky">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified Client
                  </Badge>
                )}
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                {profile.companyName}
              </p>
            </div>
          </div>

          {!editing && (
            <Button size="sm" variant="secondary" onClick={() => setEditing(true)}>
              <Pencil className="w-4 h-4" />
              Edit Profile
            </Button>
          )}
        </div>

        {editing ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Full Name *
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
                  Company Name *
                </label>
                <input
                  type="text"
                  value={form.companyName}
                  onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                  className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Email *
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Industry
                </label>
                <input
                  type="text"
                  value={form.industry}
                  onChange={(e) => setForm({ ...form, industry: e.target.value })}
                  className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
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
                  Team Size
                </label>
                <input
                  type="text"
                  value={form.teamSize}
                  onChange={(e) => setForm({ ...form, teamSize: e.target.value })}
                  className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Website
                </label>
                <input
                  type="url"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                  placeholder="https://..."
                  className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Company Description
              </label>
              <textarea
                rows={4}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm resize-none"
              />
            </div>

            {error && (
              <p className="text-xs text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 rounded-xl px-3.5 py-2">
                {error}
              </p>
            )}

            <div className="flex justify-end gap-3 pt-2">
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  setEditing(false);
                  setError('');
                }}
              >
                Cancel
              </Button>
              <Button type="submit">
                <Save className="w-4 h-4" />
                Save Profile
              </Button>
            </div>
          </form>
        ) : (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: 'Contact Name', value: profile.fullName, icon: Users },
                { label: 'Company Name', value: profile.companyName, icon: Building2 },
                { label: 'Work Email', value: profile.email, icon: Mail },
                { label: 'Location', value: profile.location || '—', icon: MapPin },
              ].map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-4 space-y-1"
                >
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <Icon className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400" />
                    {label}
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                    {value}
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-4 space-y-2">
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Company Description
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {profile.description || 'No description added yet.'}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Right Summary Card */}
      <div className="card-surface rounded-2xl p-6 space-y-5 h-fit">
        <div>
          <h4 className="text-base font-display font-bold text-slate-900 dark:text-slate-50">
            Company Snapshot
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Shown on your project cards when students browse opportunities.
          </p>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between py-2.5 border-b border-slate-200 dark:border-slate-700">
            <span className="text-slate-500 dark:text-slate-400">Posted Projects</span>
            <span className="font-mono font-bold text-slate-900 dark:text-slate-50">
              {projectsCount}
            </span>
          </div>
          <div className="flex items-center justify-between py-2.5 border-b border-slate-200 dark:border-slate-700">
            <span className="text-slate-500 dark:text-slate-400">Industry</span>
            <span className="text-slate-800 dark:text-slate-200 text-right max-w-[180px] truncate">
              {profile.industry || 'Technology'}
            </span>
          </div>
          <div className="flex items-center justify-between py-2.5 border-b border-slate-200 dark:border-slate-700">
            <span className="text-slate-500 dark:text-slate-400">Team Size</span>
            <span className="text-slate-800 dark:text-slate-200">{profile.teamSize || '—'}</span>
          </div>
          {profile.website && (
            <div className="flex items-center justify-between py-2.5">
              <span className="text-slate-500 dark:text-slate-400 inline-flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400" />
                Website
              </span>
              <a
                href={profile.website}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-medium text-blue-600 dark:text-sky-400 hover:underline truncate max-w-[170px]"
              >
                {profile.website.replace(/^https?:\/\//, '')}
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
