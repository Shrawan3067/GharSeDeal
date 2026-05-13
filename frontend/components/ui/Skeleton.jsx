// components/ui/Skeleton.jsx — Reusable skeleton loader

/**
 * Skeleton placeholder component for loading states.
 * Server Component compatible — no 'use client' needed.
 */
export default function Skeleton({ className = '', variant = 'rectangle', ...props }) {
  const variants = {
    text: 'h-4 w-full rounded',
    circle: 'rounded-full',
    rectangle: 'rounded-xl',
    card: 'rounded-2xl',
  };

  return (
    <div
      className={`shimmer bg-gray-200 ${variants[variant] || variants.rectangle} ${className}`}
      {...props}
    />
  );
}

/**
 * Listing card skeleton for grid/list views.
 */
export function ListingGridSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-card border border-border/50">
          <Skeleton className="aspect-[4/3]" />
          <div className="p-3 space-y-2">
            <Skeleton className="h-4 w-20" variant="text" />
            <Skeleton className="h-3 w-full" variant="text" />
            <Skeleton className="h-3 w-3/4" variant="text" />
            <Skeleton className="h-3 w-1/2" variant="text" />
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Detail page skeleton.
 */
export function DetailSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <Skeleton className="h-64 sm:h-80" variant="card" />
      <div className="bg-white rounded-2xl p-5 space-y-3">
        <Skeleton className="h-6 w-3/4" variant="text" />
        <Skeleton className="h-8 w-1/3" variant="text" />
        <div className="flex gap-4 pt-3">
          <Skeleton className="h-4 w-24" variant="text" />
          <Skeleton className="h-4 w-20" variant="text" />
          <Skeleton className="h-4 w-16" variant="text" />
        </div>
      </div>
      <div className="bg-white rounded-2xl p-5 space-y-2">
        <Skeleton className="h-5 w-32" variant="text" />
        <Skeleton className="h-4 w-full" variant="text" />
        <Skeleton className="h-4 w-full" variant="text" />
        <Skeleton className="h-4 w-2/3" variant="text" />
      </div>
    </div>
  );
}

/**
 * Homepage skeleton.
 */
export function HomeSkeleton() {
  return (
    <div className="space-y-6">
      {/* Hero */}
      <Skeleton className="h-48 sm:h-56" variant="card" />
      {/* Featured */}
      <div className="flex gap-4 overflow-hidden">
        {[1, 2, 3].map((i) => (
          <div key={i} className="min-w-[260px] bg-white rounded-2xl overflow-hidden shadow-card">
            <Skeleton className="aspect-[4/3]" />
            <div className="p-3 space-y-2">
              <Skeleton className="h-4 w-20" variant="text" />
              <Skeleton className="h-3 w-full" variant="text" />
            </div>
          </div>
        ))}
      </div>
      {/* Grid */}
      <ListingGridSkeleton count={8} />
    </div>
  );
}
