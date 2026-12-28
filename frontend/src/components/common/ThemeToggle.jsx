import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export default function ThemeToggle({ className = '' }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`relative inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-sky-400 hover:border-blue-500/50 dark:hover:border-sky-400/50 hover:text-blue-600 dark:hover:text-sky-300 shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/40 dark:focus:ring-sky-400/40 ${className}`}
    >
      {isDark ? (
        <Sun className="w-4 h-4 transition-transform duration-200 rotate-0" />
      ) : (
        <Moon className="w-4 h-4 transition-transform duration-200 rotate-0" />
      )}
    </button>
  );
}
