import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import Logo from '../components/common/Logo';
import ThemeToggle from '../components/common/ThemeToggle';
import Button from '../components/common/Button';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-canvas flex flex-col items-center justify-center p-6 text-center bg-grid-pattern relative">
      <div className="absolute top-6 right-6">
        <ThemeToggle />
      </div>
      <Logo size="lg" />
      <div className="mt-8 font-mono text-6xl sm:text-7xl font-bold text-blue-600 dark:text-sky-400">
        404
      </div>
      <h1 className="text-2xl font-display font-bold text-slate-900 dark:text-slate-50 mt-3">
        Page not found
      </h1>
      <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mt-2">
        The route you visited does not exist yet. Jump back to the landing page or explore the Student and Client dashboards.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 mt-7">
        <Link to="/">
          <Button variant="secondary">
            <ArrowLeft className="w-4 h-4" />
            Back Home
          </Button>
        </Link>
        <Link to="/student">
          <Button>
            <Compass className="w-4 h-4" />
            Open Dashboard
          </Button>
        </Link>
      </div>
    </div>
  );
}
