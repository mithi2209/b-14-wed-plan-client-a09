
const MyBookingsSkeleton = () => {
  return (
    <section className="space-y-6">
      {/* Header skeleton */}
      <div className="space-y-3 border-b border-beige pb-6 dark:border-[#514033]">
        <div className="h-3 w-36 animate-pulse rounded bg-gray-200 dark:bg-gray-800" />

        <div className="h-8 w-48 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800" />

        <div className="h-4 w-72 max-w-full animate-pulse rounded bg-gray-100 dark:bg-gray-800/80" />
      </div>

      {/* Booking card skeletons */}
      {[1, 2].map((item) => (
        <div
          key={item}
          className="flex animate-pulse flex-col gap-5 rounded-2xl border border-beige bg-white p-5 dark:border-[#514033] dark:bg-[#30241C] sm:flex-row"
        >
          <div className="h-48 w-full shrink-0 rounded-xl bg-gray-200 dark:bg-gray-700 sm:h-44 sm:w-48 lg:h-48 lg:w-56" />

          <div className="flex-1 space-y-4">
            <div className="h-5 w-2/3 rounded bg-gray-200 dark:bg-gray-700" />

            <div className="h-3 w-1/3 rounded bg-gray-100 dark:bg-gray-800" />

            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
              <div className="h-10 rounded-lg bg-gray-100 dark:bg-gray-800" />
              <div className="h-10 rounded-lg bg-gray-100 dark:bg-gray-800" />
              <div className="h-10 rounded-lg bg-gray-100 dark:bg-gray-800 sm:col-span-2" />
            </div>

            <div className="h-px bg-gray-200 dark:bg-gray-700" />

            <div className="h-9 w-36 rounded-lg bg-gray-100 dark:bg-gray-800" />
          </div>
        </div>
      ))}
    </section>
  );
};

export default MyBookingsSkeleton;
