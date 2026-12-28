export function CardSkeleton() {
  return (
    <div className="card-surface rounded-2xl p-5 space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2 flex-1">
          <div className="h-4 w-24 rounded-full skeleton-shimmer" />
          <div className="h-5 w-3/4 rounded-lg skeleton-shimmer" />
          <div className="h-3.5 w-1/3 rounded-lg skeleton-shimmer" />
        </div>
        <div className="w-12 h-12 rounded-full skeleton-shimmer shrink-0" />
      </div>
      <div className="space-y-2">
        <div className="h-3.5 w-full rounded skeleton-shimmer" />
        <div className="h-3.5 w-5/6 rounded skeleton-shimmer" />
      </div>
      <div className="flex gap-2">
        <div className="h-6 w-16 rounded-full skeleton-shimmer" />
        <div className="h-6 w-20 rounded-full skeleton-shimmer" />
        <div className="h-6 w-14 rounded-full skeleton-shimmer" />
      </div>
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="card-surface rounded-2xl p-5 space-y-3">
            <div className="h-3.5 w-24 rounded skeleton-shimmer" />
            <div className="h-8 w-20 rounded-lg skeleton-shimmer" />
            <div className="h-3 w-32 rounded skeleton-shimmer" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card-surface rounded-2xl p-6 h-72 skeleton-shimmer" />
        <div className="card-surface rounded-2xl p-6 h-72 skeleton-shimmer" />
      </div>
    </div>
  );
}
