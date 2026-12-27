
"use client";

import { RefreshCw, Sparkles } from "lucide-react";

interface MyBookingsHeaderProps {
  onRefresh: () => void;
}

const MyBookingsHeader = ({ onRefresh }: MyBookingsHeaderProps) => {
  return (
    <div className="flex flex-col justify-between gap-5 border-b border-beige pb-6 dark:border-[#514033] sm:flex-row sm:items-center">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Sparkles size={17} className="text-antique-gold" />

          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-soft-mocha">
            Your wedding journey
          </span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-espresso dark:text-ivory sm:text-3xl">
          My Bookings
        </h1>

        <p className="max-w-lg text-sm leading-relaxed text-mocha dark:text-[#C5B3A1]">
          Keep track of your wedding services and manage your booking requests
          in one place.
        </p>
      </div>

      <button
        type="button"
        onClick={onRefresh}
        className="inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-xl border border-beige bg-white px-4 py-2.5 text-sm font-semibold text-mocha transition-all duration-200 hover:border-antique-gold hover:bg-ivory hover:text-espresso dark:border-[#514033] dark:bg-[#30241C] dark:text-beige dark:hover:border-antique-gold dark:hover:bg-[#49372B]"
      >
        <RefreshCw size={15} />
        Refresh bookings
      </button>
    </div>
  );
};

export default MyBookingsHeader;
