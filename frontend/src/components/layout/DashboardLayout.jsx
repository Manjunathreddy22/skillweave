import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Compass,
  Send,
  Briefcase,
  FolderGit2,
  UserCircle,
  LogOut,
  Menu,
  X,
  Bell,
  Home,
  Sparkles,
} from 'lucide-react';
import Logo from '../common/Logo';
import ThemeToggle from '../common/ThemeToggle';
import { useAuth } from '../../context/AuthContext';

const DEFAULT_NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'browse', label: 'Browse Projects', icon: Compass },
  { id: 'applications', label: 'Applications', icon: Send },
  { id: 'milestones', label: 'Active Projects', icon: Briefcase },
  { id: 'portfolio', label: 'Portfolio', icon: FolderGit2 },
  { id: 'profile', label: 'Profile & Skills', icon: UserCircle },
];

export default function DashboardLayout({
  activeTab,
  onTabChange,
  counts = {},
  navItems = DEFAULT_NAV_ITEMS,
  workspaceLabel = 'Student Workspace',
  roleLabel = 'Student',
  calloutTitle = 'Smart Match Active',
  calloutText = 'Add or remove skills in your profile to see project match percentages recalculate live.',
  calloutActionLabel = 'Update skills →',
  calloutTargetTab = 'profile',
  userName,
  userInitials,
  studentName = 'Aarav Mehta',
  studentInitials = 'AM',
  pageTitle,
  pageSubtitle,
  headerAction,
  notificationTab = 'applications',
  children,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const displayName = userName || studentName;
  const displayInitials = userInitials || studentInitials;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const renderNavContent = () => (
    <div className="flex flex-col h-full">
      <div className="px-5 py-5 border-b border-slate-200 dark:border-slate-800">
        <Link to="/" className="inline-block">
          <Logo size="sm" showTagline />
        </Link>
      </div>

      <div className="px-3 py-5 flex-1 overflow-y-auto space-y-1">
        <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
          {workspaceLabel}
        </div>
        {navItems.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;
          const badgeCount = counts[id];
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                onTabChange(id);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-blue-50 text-blue-700 border border-blue-200 dark:bg-sky-500/15 dark:text-slate-50 dark:border-sky-400/35 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/80 border border-transparent'
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon
                  className={`w-4 h-4 ${
                    isActive
                      ? 'text-blue-600 dark:text-sky-400'
                      : 'text-slate-400 dark:text-slate-400'
                  }`}
                />
                {label}
              </span>
              {typeof badgeCount === 'number' && badgeCount > 0 && (
                <span
                  className={`text-[11px] font-mono px-2 py-0.5 rounded-full ${
                    isActive
                      ? 'bg-blue-600/10 text-blue-700 dark:bg-sky-500/20 dark:text-sky-300'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {badgeCount}
                </span>
              )}
            </button>
          );
        })}

        <div className="pt-6 px-2">
          <div className="rounded-2xl p-4 bg-blue-50/80 dark:bg-slate-800/90 border border-blue-100 dark:border-slate-700">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-sky-300 mb-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              {calloutTitle}
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
              {calloutText}
            </p>
            <button
              type="button"
              onClick={() => {
                onTabChange(calloutTargetTab);
                setSidebarOpen(false);
              }}
              className="mt-3 text-xs font-semibold text-blue-600 dark:text-sky-400 hover:underline transition-colors"
            >
              {calloutActionLabel}
            </button>
          </div>
        </div>
      </div>

      <div className="p-3 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
        <Link
          to="/"
          className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <Home className="w-4 h-4" />
          Back to Landing Page
        </Link>
        <div className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-xs font-bold text-white shrink-0 shadow-sm">
              {displayInitials}
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-slate-900 dark:text-slate-50 truncate">
                {displayName}
              </div>
              <div className="text-[10px] text-blue-600 dark:text-sky-400 uppercase tracking-wider font-medium">
                {roleLabel}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            title="Sign out"
            aria-label="Sign out"
            className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors shrink-0"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-canvas flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-slate-200 dark:border-slate-800 bg-sidebar sticky top-0 h-screen">
        {renderNavContent()}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/50 dark:bg-[#020617]/80 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-sidebar border-r border-slate-200 dark:border-slate-800 h-full z-10 animate-fade-in">
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Close navigation"
            >
              <X className="w-5 h-5" />
            </button>
            {renderNavContent()}
          </aside>
        </div>
      )}

      {/* Main content area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 navbar-scrolled px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400"
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <h1 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-slate-50 truncate">
                  {pageTitle}
                </h1>
                {pageSubtitle && (
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {pageSubtitle}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/25">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Mock Data Mode
              </span>
              <ThemeToggle />
              <button
                type="button"
                onClick={() => onTabChange(notificationTab)}
                className="relative p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-sky-400 hover:border-blue-300 dark:hover:border-sky-400/50 shadow-sm transition-colors"
                aria-label="View applications updates"
                title="View applications"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-600 dark:bg-sky-400" />
              </button>
              {headerAction}
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
