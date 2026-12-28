import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  GraduationCap,
  Building2,
  Shield,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import Logo from '../components/common/Logo';
import ThemeToggle from '../components/common/ThemeToggle';
import Button from '../components/common/Button';
import { useAuth } from '../context/AuthContext';
import { DEMO_USERS } from '../data/mockData';

const ROLES = [
  { id: 'STUDENT', label: 'Student', icon: GraduationCap },
  { id: 'CLIENT', label: 'Client', icon: Building2 },
  { id: 'ADMIN', label: 'Admin', icon: Shield },
];

export default function LoginPage() {
  const [searchParams] = useSearchParams();
  const initialRole = (searchParams.get('role') || 'STUDENT').toUpperCase();
  const validRole = ROLES.some((r) => r.id === initialRole) ? initialRole : 'STUDENT';

  const [role, setRole] = useState(validRole);
  const [email, setEmail] = useState(DEMO_USERS[validRole].email);
  const [password, setPassword] = useState('demo1234');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [phaseNotice, setPhaseNotice] = useState('');

  const { login, authLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    setEmail(DEMO_USERS[role].email);
    setError('');
    setPhaseNotice('');
  }, [role]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setPhaseNotice('');

    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    try {
      await login({ email, password, role });
      if (role === 'STUDENT') {
        navigate('/student');
      } else if (role === 'CLIENT') {
        navigate('/client');
      } else {
        setPhaseNotice(
          'Signed in as Admin (Preview). The dedicated Admin Dashboard launches in Phase 3—meanwhile you can preview the Student or Client dashboards.'
        );
      }
    } catch (err) {
      setError(err.message || 'Unable to sign in.');
    }
  };

  return (
    <div className="min-h-screen bg-canvas grid grid-cols-1 lg:grid-cols-12 relative">
      <div className="absolute top-5 right-5 z-20">
        <ThemeToggle />
      </div>

      {/* Left Brand Showcase Panel */}
      <div className="hidden lg:flex lg:col-span-5 xl:col-span-6 relative flex-col justify-between p-12 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] bg-grid-pattern overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-blue-500/10 dark:bg-sky-500/12 blur-[120px]" />

        <div className="relative z-10">
          <Link to="/">
            <Logo size="lg" showTagline />
          </Link>
        </div>

        <div className="relative z-10 space-y-6 max-w-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-sky-500/10 border border-blue-200 dark:border-sky-400/25 text-xs font-medium text-blue-700 dark:text-sky-300">
            <Sparkles className="w-3.5 h-3.5" />
            Mock Auth Enabled · Phase 1 &amp; 2 Ready
          </div>
          <h1 className="text-4xl font-display font-extrabold text-slate-900 dark:text-slate-50 leading-tight tracking-tight">
            Welcome back to your{' '}
            <span className="text-blue-600 dark:text-sky-400">project workspace.</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            Pick up where you left off—review Smart Match recommendations, track active milestones, and manage proposals seamlessly in Light or Dark mode.
          </p>

          <div className="space-y-3 pt-2">
            {[
              'Real-time skill match scores across every project',
              'Connected Student & Client proposal workflows',
              'Ready for Spring Boot + MySQL JWT integration',
            ].map((item) => (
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
          © {new Date().getFullYear()} SkillWeave · Modern Student Freelancing Platform
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="lg:col-span-7 xl:col-span-6 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md space-y-7 animate-fade-in">
          <div className="lg:hidden">
            <Link to="/">
              <Logo />
            </Link>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-slate-50 tracking-tight">
              Sign in to SkillWeave
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5">
              Choose your role to continue with demo credentials or your own email.
            </p>
          </div>

          {/* Role Switcher */}
          <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            {ROLES.map(({ id, label, icon: Icon }) => {
              const active = role === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setRole(id)}
                  className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                    active
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                htmlFor="login-email"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@university.edu"
                  className="input-surface w-full pl-10 pr-4 py-2.5 rounded-xl text-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  htmlFor="login-password"
                >
                  Password
                </label>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  Demo: any 6+ chars
                </span>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-surface w-full pl-10 pr-10 py-2.5 rounded-xl text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 px-3.5 py-2.5 text-xs text-rose-700 dark:text-rose-300">
                {error}
              </div>
            )}

            {phaseNotice && (
              <div className="rounded-xl bg-blue-50 dark:bg-sky-500/10 border border-blue-200 dark:border-sky-400/30 px-4 py-3 text-xs text-blue-900 dark:text-sky-100 space-y-2.5">
                <p className="leading-relaxed">{phaseNotice}</p>
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" variant="secondary" onClick={() => navigate('/student')}>
                    Student Dashboard →
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => navigate('/client')}>
                    Client Dashboard →
                  </Button>
                </div>
              </div>
            )}

            <Button type="submit" size="lg" loading={authLoading} className="w-full">
              Sign In as {role === 'STUDENT' ? 'Student' : role === 'CLIENT' ? 'Client' : 'Admin'}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
            <span>New to SkillWeave?</span>
            <Link
              to={`/register?role=${role.toLowerCase() === 'admin' ? 'student' : role.toLowerCase()}`}
              className="font-semibold text-blue-600 dark:text-sky-400 hover:underline transition-colors"
            >
              Create an account →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
