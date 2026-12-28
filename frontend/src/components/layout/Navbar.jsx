import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowRight, LayoutDashboard } from 'lucide-react';
import Logo from '../common/Logo';
import Button from '../common/Button';
import ThemeToggle from '../common/ThemeToggle';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Featured Projects', href: '#featured-projects' },
    { label: 'For Students', href: '#for-students' },
    { label: 'For Clients', href: '#for-clients' },
  ];

  const handleAnchor = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
        scrolled ? 'navbar-scrolled py-3' : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <Link to="/" className="shrink-0 focus:outline-none">
          <Logo />
        </Link>

        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {navLinks.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => handleAnchor(item.href)}
              className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-sky-400 transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <ThemeToggle />
          {isAuthenticated ? (
            <Button
              size="sm"
              onClick={() => navigate(user?.role === 'CLIENT' ? '/client' : '/student')}
            >
              <LayoutDashboard className="w-4 h-4" />
              {user?.role === 'CLIENT'
                ? 'Client Dashboard'
                : user?.role === 'STUDENT'
                ? 'Dashboard'
                : 'Open Preview'}
            </Button>
          ) : (
            <>
              <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>
                Sign In
              </Button>
              <Button size="sm" onClick={() => navigate('/register')}>
                Get Started
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </>
          )}
        </div>

        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-blue-400 transition-colors"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden mt-3 mx-4 rounded-2xl glass-panel p-4 space-y-2 animate-fade-in">
          {navLinks.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => handleAnchor(item.href)}
              className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/60"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-700 flex flex-col gap-2">
            {isAuthenticated ? (
              <Button
                className="w-full"
                onClick={() => {
                  setMobileOpen(false);
                  navigate(user?.role === 'CLIENT' ? '/client' : '/student');
                }}
              >
                {user?.role === 'CLIENT' ? 'Open Client Dashboard' : 'Open Dashboard'}
              </Button>
            ) : (
              <>
                <Button
                  variant="secondary"
                  className="w-full"
                  onClick={() => {
                    setMobileOpen(false);
                    navigate('/login');
                  }}
                >
                  Sign In
                </Button>
                <Button
                  className="w-full"
                  onClick={() => {
                    setMobileOpen(false);
                    navigate('/register');
                  }}
                >
                  Create Free Account
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
