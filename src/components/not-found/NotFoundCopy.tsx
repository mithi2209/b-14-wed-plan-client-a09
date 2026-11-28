

import { Sparkles } from "lucide-react";
import NotFoundActions from "./NotFoundActions";

const NotFoundCopy = () => {

  return (
    
    <section
      aria-labelledby="not-found-title"
      className="text-center lg:text-left"
    >
      <div className="mb-6 flex items-center justify-center gap-3 lg:justify-start">
        <span aria-hidden="true" className="h-px w-8 bg-antique-gold sm:w-12" />
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-mocha dark:text-soft-mocha sm:text-xs">
          A little detour
        </span>
      </div>

      <h1
        id="not-found-title"
        className="font-heading text-balance text-[clamp(2.5rem,6vw,4.75rem)] font-medium leading-[1.12] tracking-tight text-espresso dark:text-ivory"
      >
        This page isn&apos;t on
        <span className="mt-1 block italic text-[#985B32] dark:text-antique-gold">
          the guest list.
        </span>
      </h1>

      <p className="mx-auto mt-6 max-w-lg text-[15px] leading-7 text-mocha/90 dark:text-beige/80 sm:text-base lg:mx-0">
        Like a misplaced invitation, this link doesn&apos;t lead anywhere.
        Let&apos;s get you back to the good part — planning a day you&apos;ll
        never forget.
      </p>

      <NotFoundActions />

      <div className="mt-8 flex items-center justify-center gap-2 text-xs text-mocha/80 dark:text-soft-mocha lg:justify-start">
        <Sparkles className="size-3.5 text-antique-gold" />
        <span>Every great celebration starts with the right invitation.</span>
      </div>
    </section>
  );
};

export default NotFoundCopy;
