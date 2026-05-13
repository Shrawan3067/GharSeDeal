import { ListingCardSkeleton } from '../../../components/ListingCard';

export default function CategoryLoading() {
  return (
    <div className="flex flex-col h-[calc(100vh-var(--navbar-h-full)-16px)] overflow-hidden">
      {/* Header skeleton */}
      <div className="flex-shrink-0 space-y-3 pb-2">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-1">
          <div className="shimmer h-3 w-12 rounded" />
          <span className="text-muted">/</span>
          <div className="shimmer h-3 w-20 rounded" />
        </div>
        {/* Title */}
        <div className="flex items-center justify-between">
          <div className="shimmer h-7 w-56 rounded" />
          <div className="shimmer h-4 w-28 rounded" />
        </div>
        {/* Filters bar */}
        <div className="flex flex-wrap gap-2 items-center">
          <div className="shimmer h-10 flex-1 min-w-[160px] rounded-xl" />
          <div className="shimmer h-10 w-32 rounded-xl" />
          <div className="shimmer h-10 w-20 rounded-xl" />
          <div className="shimmer h-10 w-20 rounded-xl ml-auto" />
        </div>
      </div>

      {/* Listings grid skeleton */}
      <div className="flex-1 overflow-hidden pt-2 border-t border-border">
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => (
            <ListingCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
