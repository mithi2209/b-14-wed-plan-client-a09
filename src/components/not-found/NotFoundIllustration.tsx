

import NotFoundRings from "./NotFoundRings";

const NotFoundIllustration = () => {
  
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-sm">
      <div className="not-found-arch relative aspect-4/5 w-full overflow-hidden rounded-t-[50%] rounded-b-4xl border border-antique-gold/50 bg-linear-to-b from-secondary/70 via-card to-background shadow-[0_30px_80px_-40px_rgba(56,40,32,0.55)] dark:border-antique-gold/40 dark:shadow-[0_30px_80px_-40px_rgba(0,0,0,0.75)]">
        <div className="absolute inset-3 rounded-t-[48%] rounded-b-[1.6rem] border border-dashed border-antique-gold/30" />
        <div className="absolute left-1/2 top-[8%] size-56 -translate-x-1/2 rounded-full bg-antique-gold/15 blur-3xl" />

        <div className="relative flex h-full flex-col items-center justify-center px-6">
          <span className="font-heading text-[clamp(5rem,14vw,7.5rem)] leading-none tracking-tight text-espresso/90 dark:text-ivory/90">
            404
          </span>

          <NotFoundRings />

          <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.35em] text-mocha dark:text-soft-mocha">
            Invitation not found
          </p>
        </div>
      </div>

      <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-antique-gold/40 bg-card px-4 py-2 text-[11px] font-medium text-mocha shadow-md dark:text-soft-mocha">
        <span className="size-1.5 rounded-full bg-antique-gold" />
        Please check the address
      </div>
    </div>
  );
};

export default NotFoundIllustration;
