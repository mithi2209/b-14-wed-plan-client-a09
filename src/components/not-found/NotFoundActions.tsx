

import { ArrowUpRight, House } from "lucide-react";
import Link from "next/link";

const NotFoundActions = () => {
  return (

    <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4 lg:justify-start">

      <Link
        href="/"
        className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-ivory shadow-lg shadow-espresso/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-espresso/90 hover:shadow-xl dark:bg-antique-gold dark:text-dark-espresso dark:shadow-antique-gold/20 dark:hover:bg-antique-gold/90 sm:w-auto"
      >
        <House className="size-4 transition-transform group-hover:-translate-x-0.5" />
        Back to home
      </Link>
      
      <Link
        href="/services"
        className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-antique-gold/60 px-6 py-3 text-sm font-semibold text-espresso transition-all duration-300 hover:-translate-y-0.5 hover:bg-antique-gold/10 dark:border-antique-gold/50 dark:text-ivory dark:hover:bg-antique-gold/10 sm:w-auto"
      >
        Explore services
        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </div>
  );
};

export default NotFoundActions;
