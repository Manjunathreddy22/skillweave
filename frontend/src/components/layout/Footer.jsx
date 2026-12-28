import { Link } from 'react-router-dom';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import Logo from '../common/Logo';

export default function Footer() {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <Logo showTagline />
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-xs">
              Connecting ambitious university builders with startups, research labs, and product teams through verified skill matching and milestone tracking.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {[
                { icon: Github, label: 'GitHub', href: 'https://github.com' },
                { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
                { icon: Twitter, label: 'Twitter', href: 'https://x.com' },
                { icon: Mail, label: 'Email', href: 'mailto:hello@skillweave.app' },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-sky-400 hover:border-blue-300 dark:hover:border-sky-400/50 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-50 mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('#featured-projects')}
                  className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors"
                >
                  Browse Projects
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('#how-it-works')}
                  className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors"
                >
                  How Smart Match Works
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('#for-students')}
                  className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors"
                >
                  Student Workspace
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('#for-clients')}
                  className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors"
                >
                  Client Hiring Portal
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-50 mb-4">
              Quick Access
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/login" className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors">
                  Sign In
                </Link>
              </li>
              <li>
                <Link
                  to="/register?role=student"
                  className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors"
                >
                  Join as a Student
                </Link>
              </li>
              <li>
                <Link
                  to="/register?role=client"
                  className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors"
                >
                  Post a Project
                </Link>
              </li>
              <li>
                <Link to="/student" className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors">
                  Demo Student Dashboard
                </Link>
              </li>
              <li>
                <Link to="/client" className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors">
                  Demo Client Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-display font-semibold text-slate-900 dark:text-slate-50 mb-4">
              Architecture
            </h4>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400">Frontend</span>
                <span className="font-mono text-blue-600 dark:text-sky-400 font-medium">React + Vite</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400">Backend</span>
                <span className="font-mono text-blue-700 dark:text-blue-400 font-medium">Spring Boot</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400">Database</span>
                <span className="font-mono text-slate-700 dark:text-slate-300">MySQL (Phase 3)</span>
              </div>
              <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex items-center gap-2 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Light &amp; Dark Theme Active
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} SkillWeave. Built as a full-stack college portfolio product.</p>
          <p>Phase 1 &amp; 2 Complete · Dual Theme Edition</p>
        </div>
      </div>
    </footer>
  );
}
