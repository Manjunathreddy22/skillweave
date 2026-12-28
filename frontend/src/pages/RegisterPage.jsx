import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  User,
  Mail,
  Lock,
  Building2,
  GraduationCap,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import Logo from '../components/common/Logo';
import ThemeToggle from '../components/common/ThemeToggle';
import Button from '../components/common/Button';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const [searchParams] = useSearchParams();
  const initialRole =
    (searchParams.get('role') || 'student').toUpperCase() === 'CLIENT' ? 'CLIENT' : 'STUDENT';

  const [role, setRole] = useState(initialRole);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const { register, authLoading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      await register({ fullName, email, password, role, organization });
      if (role === 'STUDENT') {
        navigate('/student');
      } else {
        navigate('/client');
      }
    } catch (err) {
      setError(err.message || 'Registration failed.');
    }
  };

  return (
    <div className="min-h-screen bg-canvas grid grid-cols-1 lg:grid-cols-12 relative">
      <div className="absolute top-5 right-5 z-20">
        <ThemeToggle />
      </div>

      {/* Left Brand Showcase */}
      <div className="hidden lg:flex lg:col-span-5 xl:col-span-6 relative flex-col justify-between p-12 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] bg-grid-pattern overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-blue-500/10 dark:bg-sky-500/12 blur-[120px]" />

        <div className="relative z-10">
          <Link to="/">
            <Logo size="lg" showTagline />
          </Link>
        </div>

        <div className="relative z-10 space-y-6 max-w-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-500/10 border border-sky-200 dark:border-sky-400/25 text-xs font-medium text-sky-700 dark:text-sky-300">
            <Sparkles className="w-3.5 h-3.5" />
            Free for University Builders
          </div>
          <h1 className="text-4xl font-display font-extrabold text-slate-900 dark:text-slate-50 leading-tight tracking-tight">
            {role === 'STUDENT'
              ? 'Build real products before you graduate.'
              : 'Hire ambitious student talent in days.'}
          </h1>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            {role === 'STUDENT'
              ? 'Create your SkillWeave profile, showcase portfolio projects, and let Smart Match surface paid opportunities built for your stack.'
              : 'Outline your product scope, required stack, and budget. Receive ranked applications from verified university developers and designers.'}
          </p>

          <div className="space-y-3 pt-2">
            {(role === 'STUDENT'
              ? [
                  'Instant Smart Match % calculation for every project',
                  'Track proposals, interviews, and milestones cleanly',
                  'Stand out with a startup-grade portfolio page',
                ]
              : [
                  'Skill-verified student builders from top campuses',
                  'Clear milestone tracking and deliverable reviews',
                  'No bloated agency retainers or hidden fees',
                ]
            ).map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300"
              >
                <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-sky-400 shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-xs text-slate-500 dark:text-slate-400">
          Mock Mode · No database setup required to preview
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="lg:col-span-7 xl:col-span-6 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md space-y-6 animate-fade-in">
          <div className="lg:hidden">
            <Link to="/">
              <Logo />
            </Link>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-slate-50 tracking-tight">
              Create your account
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5">
              Select whether you are joining as a student freelancer or a client.
            </p>
          </div>

          {/* Role Toggle */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: 'STUDENT', title: 'Student', desc: 'Find projects', icon: GraduationCap },
              { id: 'CLIENT', title: 'Client', desc: 'Post projects', icon: Building2 },
            ].map(({ id, title, desc, icon: Icon }) => {
              const active = role === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setRole(id);
                    setError('');
                  }}
                  className={`p-3.5 rounded-2xl border text-left transition-all flex items-center gap-3 ${
                    active
                      ? 'bg-blue-50 dark:bg-sky-500/15 border-blue-500 dark:border-sky-400 text-slate-900 dark:text-white shadow-sm'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-blue-300 dark:hover:border-sky-400/50'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      active
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{title}</div>
                    <div className="text-[11px] opacity-80">{desc}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                htmlFor="reg-name"
              >
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="reg-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Aarav Mehta"
                  className="input-surface w-full pl-10 pr-4 py-2.5 rounded-xl text-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                htmlFor="reg-email"
              >
                {role === 'STUDENT' ? 'University Email' : 'Work Email'}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="reg-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={role === 'STUDENT' ? 'you@university.edu' : 'founder@startup.com'}
                  className="input-surface w-full pl-10 pr-4 py-2.5 rounded-xl text-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                htmlFor="reg-org"
              >
                {role === 'STUDENT' ? 'University / College' : 'Company / Organization'}
              </label>
              <div className="relative">
                <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="reg-org"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder={
                    role === 'STUDENT'
                      ? 'National Institute of Technology'
                      : 'LaunchGrid Ventures'
                  }
                  className="input-surface w-full pl-10 pr-4 py-2.5 rounded-xl text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1.5">
                <label
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  htmlFor="reg-pass"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="reg-pass"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min 6 chars"
                    className="input-surface w-full pl-10 pr-3 py-2.5 rounded-xl text-sm"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  htmlFor="reg-confirm"
                >
                  Confirm Password
                </label>
                <input
                  id="reg-confirm"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter"
                  className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 px-3.5 py-2.5 text-xs text-rose-700 dark:text-rose-300">
                {error}
              </div>
            )}

            <Button type="submit" size="lg" loading={authLoading} className="w-full">
              Create {role === 'STUDENT' ? 'Student' : 'Client'} Account
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
            <span>Already have an account?</span>
            <Link
              to={`/login?role=${role.toLowerCase()}`}
              className="font-semibold text-blue-600 dark:text-sky-400 hover:underline transition-colors"
            >
              Sign in →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
