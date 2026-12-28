import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  if (!toast) return null;

  const styles = {
    success: {
      icon: CheckCircle2,
      classes:
        'border-emerald-200 bg-white text-emerald-900 dark:border-emerald-500/35 dark:bg-slate-800 dark:text-emerald-200',
      iconColor: 'text-emerald-600 dark:text-emerald-400',
    },
    error: {
      icon: AlertCircle,
      classes:
        'border-rose-200 bg-white text-rose-900 dark:border-rose-500/35 dark:bg-slate-800 dark:text-rose-200',
      iconColor: 'text-rose-600 dark:text-rose-400',
    },
    info: {
      icon: Info,
      classes:
        'border-blue-200 bg-white text-slate-900 dark:border-sky-500/35 dark:bg-slate-800 dark:text-sky-100',
      iconColor: 'text-blue-600 dark:text-sky-400',
    },
  };

  const cfg = styles[toast.type] || styles.info;
  const Icon = cfg.icon;

  return (
    <div className="fixed bottom-5 right-5 z-[60] max-w-sm animate-fade-in">
      <div
        className={`flex items-start gap-3 px-4 py-3 rounded-xl border shadow-xl backdrop-blur-md ${cfg.classes}`}
      >
        <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${cfg.iconColor}`} />
        <p className="text-sm font-medium leading-snug">{toast.message}</p>
        <button
          type="button"
          onClick={onDismiss}
          className="text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors ml-1"
          aria-label="Dismiss notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
