 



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
    
    <section
      aria-busy="true"
      aria-live="polite"
      className="mx-auto w-full container space-y-8 px-4 pb-16 sm:px-6 lg:px-8"
    >
      <p className="sr-only">Loading wedding services...</p>

      {/* Search and Filter Container */}
      <div className="rounded-3xl border border-beige bg-linear-to-br from-ivory via-white to-[#F0E5D5] p-4 shadow-[0_8px_30px_rgba(56,40,32,0.04)] sm:p-5 dark:border-[#514033] dark:from-[#30241C] dark:via-[#30241C] dark:to-[#49372B]">
        {/* Heading and Clear All */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-2">
            <div className="h-4 w-48 animate-pulse rounded-full bg-espresso/15 dark:bg-beige/15" />

            <div className="h-3 w-64 max-w-full animate-pulse rounded-full bg-[#D9C4AA]/50 dark:bg-[#BCA58E]/15" />
          </div>

          <div className="h-9 w-24 animate-pulse rounded-full border border-[#D9C4AA]/70 bg-beige/50 dark:border-mocha/50 dark:bg-[#49372B]/60" />
        </div>

        {/* Search and Filters */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.7fr)_minmax(180px,1fr)_minmax(180px,1fr)]">
          {/* Search field */}
          <div className="flex h-13.5 animate-pulse items-center rounded-2xl border border-[#E5D7C6] bg-white/80 px-4 shadow-sm dark:border-[#514033] dark:bg-[#30241C]">
            <div className="size-4.75 shrink-0 rounded-full bg-soft-mocha/35" />

            <div className="ml-3 h-3 w-40 max-w-[65%] rounded-full bg-beige dark:bg-[#49372B]" />

            <div className="ml-auto size-7 shrink-0 rounded-full bg-beige/70 dark:bg-[#49372B]/70" />
          </div>

          {/* Category and Location filters */}
          {FILTER_KEYS.map((key, index) => (
            <div
              key={key}
              className="flex h-13.5 animate-pulse items-center rounded-2xl border border-[#E5D7C6] bg-white/80 px-4 shadow-sm dark:border-[#514033] dark:bg-[#30241C]"
            >
              <div
                className={`size-4.25 shrink-0 ${
                  index === 0 ? "rounded-md" : "rounded-full"
                } bg-soft-mocha/35`}
              />

              <div className="ml-3 h-3 w-24 rounded-full bg-beige dark:bg-[#49372B]" />

              <div className="ml-auto size-2 rotate-45 border-b-2 border-r-2 border-antique-gold/50" />
            </div>
          ))}
        </div>

        {/* Active Filter Chips */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <div className="mr-1 h-3 w-10 animate-pulse rounded-full bg-[#8D7967]/25 dark:bg-[#BCA58E]/25" />

          <div className="h-7 w-32 animate-pulse rounded-full border border-[#D9C4AA]/70 bg-white/70 dark:border-mocha/60 dark:bg-dark-espresso/50" />

          <div className="h-7 w-28 animate-pulse rounded-full border border-[#D9C4AA]/70 bg-white/70 dark:border-mocha/60 dark:bg-dark-espresso/50" />
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-7 mt-12 lg:mt-20 lg:mb-8">
        <div className="h-4 w-48 animate-pulse rounded-full bg-muted" />
      </div>

      {/* Service Cards Grid */}
      <div className="mb-10 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {SKELETON_KEYS.slice(0, count).map((key) => (
          <article
            key={key}
            className="
              flex h-full flex-col overflow-hidden
              rounded-2xl border border-antique-gold/25
              bg-linear-to-br from-white via-ivory to-[#F0E4D3]
              shadow-[0_5px_24px_rgba(56,40,32,0.06)]
              dark:border-[#514033]
              dark:from-[#30241C] dark:via-[#382A20] dark:to-[#49372B]
            "
          >
            {/* Image Skeleton */}
            <div className="relative aspect-5/4 w-full animate-pulse overflow-hidden bg-linear-to-br from-beige via-[#DCC9B0] to-[#CBB18F] dark:from-[#49372B] dark:via-[#574333] dark:to-mocha">
              {/* Category Badge */}
              <div className="absolute left-4 top-4 h-7 w-24 rounded-lg border border-white/20 bg-white/30 dark:bg-white/10" />

              {/* Image Gradient */}
              <div className="absolute inset-0 bg-linear-to-t from-dark-espresso/25 via-transparent to-dark-espresso/5" />

              {/* Bottom Accent */}
              <div className="absolute bottom-0 left-0 h-1 w-full bg-linear-to-r from-antique-gold via-[#E8D0AD] to-transparent" />
            </div>

            {/* Card Information */}
            <div className="flex flex-1 flex-col p-4 sm:p-5">
              {/* Service Title */}
              <div className="space-y-3">
                <div className="h-5 w-4/5 animate-pulse rounded-md bg-espresso/15 dark:bg-[#F1E6D8]/15" />

                {/* Location */}
                <div className="flex items-center gap-2">
                  <div className="size-4 shrink-0 animate-pulse rounded-full bg-antique-gold/30" />

                  <div className="h-3 w-28 max-w-[75%] animate-pulse rounded-full bg-[#A18B77]/25 dark:bg-[#BCA58E]/20" />
                </div>
              </div>

              {/* Divider */}
              <div className="my-4 h-px bg-linear-to-r from-antique-gold/40 via-antique-gold/15 to-transparent" />

              {/* Vendor and Price */}
              <div className="flex items-center justify-between gap-3">
                {/* Vendor */}
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="size-9 shrink-0 animate-pulse rounded-full border border-antique-gold/20 bg-linear-to-br from-beige to-[#D4BE9F] dark:from-[#594333] dark:to-mocha" />

                  <div className="min-w-0 space-y-2">
                    <div className="h-2.5 w-12 animate-pulse rounded-full bg-[#A18B77]/25 dark:bg-[#BCA58E]/20" />

                    <div className="h-3 w-20 max-w-full animate-pulse rounded-full bg-espresso/15 dark:bg-[#F1E6D8]/15" />
                  </div>
                </div>

                {/* Price */}
                <div className="shrink-0 space-y-2 text-right">
                  <div className="ml-auto h-2.5 w-20 animate-pulse rounded-full bg-[#A18B77]/25 dark:bg-[#BCA58E]/20" />

                  <div className="ml-auto h-5 w-20 animate-pulse rounded-md bg-antique-gold/25 dark:bg-antique-gold/20" />
                </div>
              </div>

              {/* CTA Skeleton */}
              <div className="mt-auto flex justify-end pt-5">
                <div
                  className="
                    flex animate-pulse items-center gap-3
                    rounded-xl border border-antique-gold/30
                    bg-linear-to-br from-ivory to-[#EDE0CD]
                    py-2 pl-4 pr-2.5
                    dark:from-[#49372B] dark:to-[#30241C]
                  "
                >
                  {/* CTA Text */}
                  <div className="space-y-1.5">
                    <div className="h-3 w-24 rounded-full bg-espresso/20 dark:bg-[#F1E6D8]/20" />

                    <div className="h-2 w-28 rounded-full bg-[#947B64]/20 dark:bg-[#C2AD99]/20" />
                  </div>

                  {/* Arrow Circle */}
                  <div className="size-9 shrink-0 rounded-lg bg-linear-to-br from-antique-gold/45 to-mocha/35 dark:from-[#C9AA85]/30 dark:to-[#A98762]/30" />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ServicesGridSkeleton;
