

const Loading = () => {

  return (
    
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-background px-5 py-12 text-foreground sm:px-8 sm:py-14">

      {/* Ambient glow — follows the active theme through semantic tokens. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-28 size-72 rounded-full bg-antique-gold/10 blur-[90px] sm:size-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-24 size-72 rounded-full bg-secondary/50 blur-[90px] sm:size-96"
      />

      <output
        aria-live="polite"
        aria-busy="true"
        className="relative flex w-full max-w-md flex-col items-center text-center"
      >
        <span className="sr-only">Loading WedPlan</span>
        {/* Medallion: a slow gold orbit around the wedding-ring mark. */}
        <div
          aria-hidden="true"
          className="relative grid size-24 place-items-center sm:size-28 lg:size-32"
        >
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-antique-gold border-r-antique-gold/35 duration-1600 motion-reduce:animate-none" />
          <div className="absolute inset-2 rounded-full border border-antique-gold/20" />

          <div className="grid size-[76%] place-items-center rounded-full border border-border bg-card/80 shadow-lg shadow-foreground/5 backdrop-blur-sm">
            <div className="relative flex h-9 w-12 items-center sm:h-10 sm:w-14">
              <span className="absolute left-0 top-0 size-9 rounded-full border-[2.5px] border-antique-gold sm:size-10" />
              <span className="absolute left-3.5 top-0 size-9 rounded-full border-[2.5px] border-foreground/60 dark:border-foreground/80 sm:left-4 sm:size-10" />
            </div>
          </div>

          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="absolute -right-1 -top-1 size-4 animate-pulse text-antique-gold motion-reduce:animate-none sm:size-5"
          >
            <title>Sparkle</title>
            <path d="M12 2 L13.8 10.2 L22 12 L13.8 13.8 L12 22 L10.2 13.8 L2 12 L10.2 10.2 Z" />
          </svg>
        </div>

        {/* Brand */}
        <h1 className="mt-8 font-heading text-[clamp(2.25rem,9vw,3.5rem)] leading-none tracking-wide sm:mt-10">
          Wed<span className="shimmer text-antique-gold">Plan</span>
        </h1>
        <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.3em] text-muted-foreground sm:text-[10px] sm:tracking-[0.38em]">
          Your dream day starts here
        </p>

        {/* Indeterminate progress */}
        <div
          aria-hidden="true"
          className="mt-9 h-0.75 w-44 overflow-hidden rounded-full bg-secondary sm:mt-11 sm:w-56"
        >
          <div className="h-full w-1/2 animate-[loading-sweep_1.6s_ease-in-out_infinite] rounded-full bg-linear-to-r from-transparent via-antique-gold to-transparent motion-reduce:w-full motion-reduce:bg-antique-gold motion-reduce:animate-none" />
        </div>

        <p className="mt-5 text-xs text-muted-foreground sm:text-sm">
          Preparing something beautiful
          <span
            aria-hidden="true"
            className="animate-pulse motion-reduce:animate-none"
          >
            ...
          </span>
        </p>
      </output>
    </main>
  );
};

export default Loading;
