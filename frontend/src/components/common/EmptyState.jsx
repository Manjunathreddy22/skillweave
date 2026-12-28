import Button from './Button';

export default function EmptyState({ icon: Icon, title, description, actionLabel, onAction }) {
  return (
    <div className="card-surface rounded-2xl p-10 text-center flex flex-col items-center justify-center">
      {Icon && (
        <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-sky-500/10 border border-blue-200 dark:border-sky-500/25 flex items-center justify-center text-blue-600 dark:text-sky-400 mb-4">
          <Icon className="w-6 h-6" />
        </div>
      )}
      <h3 className="text-lg font-display font-semibold text-slate-900 dark:text-slate-50">{title}</h3>
      <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mt-1.5">{description}</p>
      {actionLabel && onAction && (
        <Button variant="secondary" size="sm" onClick={onAction} className="mt-5">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
