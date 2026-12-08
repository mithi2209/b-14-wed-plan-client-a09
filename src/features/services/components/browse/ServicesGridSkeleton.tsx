import type { ServicesGridSkeletonProps } from "../../serviceTypes/serviceTypes";

const SKELETON_KEYS = Array.from(
  { length: 12 },
  (_, index) => `service-skeleton-${index}`,
);

const FILTER_KEYS = Array.from(
  { length: 2 },
  (_, index) => `service-filter-skeleton-${index}`,
);

const ServicesGridSkeleton = ({ count = 8 }: ServicesGridSkeletonProps) => {
  return (
    <div aria-busy="true" aria-live="polite" className="space-y-8">
      <p className="sr-only">Loading services...</p>

      {/* Search & filter toolbar skeleton */}
      <div className="rounded-2xl border border-border/70 bg-card p-2.5 shadow-sm dark:border-white/10 dark:bg-card/60">
        <div className="grid gap-2 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div className="h-11 animate-pulse rounded-xl bg-muted" />
          {FILTER_KEYS.map((key) => (
            <div key={key} className="h-11 animate-pulse rounded-xl bg-muted" />
          ))}
        </div>
      </div>

      {/* Results bar skeleton */}
      <div className="flex items-center justify-between border-b border-border/60 pb-4">
        <div className="h-4 w-36 animate-pulse rounded-full bg-muted" />
        <div className="h-4 w-24 animate-pulse rounded-full bg-muted" />
      </div>

      {/* Cards grid skeleton */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        {SKELETON_KEYS.slice(0, count).map((key) => (
          <div
            key={key}
            className="overflow-hidden rounded-[1.75rem] border border-border/60 bg-card p-2.5 shadow-sm dark:border-white/10"
          >
            <div className="relative aspect-[4/3.4] overflow-hidden rounded-[1.35rem] bg-muted">
              <div className="absolute top-3.5 left-3.5 h-5 w-24 animate-pulse rounded-full bg-background/50" />
            </div>

            <div className="space-y-3 px-2.5 pt-4 pb-2 sm:px-3 sm:pt-5">
              <div className="h-2.5 w-24 animate-pulse rounded-full bg-muted" />
              <div className="h-5 w-4/5 animate-pulse rounded-full bg-muted" />
              <div className="h-5 w-2/3 animate-pulse rounded-full bg-muted" />
              <div className="flex items-end justify-between gap-4 border-t border-border/60 pt-4">
                <div className="space-y-2">
                  <div className="h-2.5 w-20 animate-pulse rounded-full bg-muted" />
                  <div className="h-6 w-24 animate-pulse rounded-full bg-muted" />
                </div>
                <div className="mb-1 h-3 w-14 animate-pulse rounded-full bg-muted" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesGridSkeleton;
