
"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface BrowseServiceCTAProps {
  serviceId: string;
}

const BrowseServiceCardCTA = ({ serviceId }: BrowseServiceCTAProps) => {
  
  return (

    <div className="mt-auto flex justify-end pt-5">
      <Link
        href={`/services/${serviceId}`}
        className="
          group/button inline-flex items-center gap-3
          rounded-full border border-antique-gold/40
          bg-linear-to-br from-ivory to-[#EDE0CD]
          py-1.5 pl-4 pr-2.5
          text-espresso
          shadow-[0_3px_12px_rgba(56,40,32,0.06)]
          transition-all duration-300
          hover:border-antique-gold
          hover:shadow-[0_6px_18px_rgba(56,40,32,0.12)]
          dark:from-[#49372B] dark:to-[#30241C]
          dark:text-[#F5E9DB]
          dark:hover:border-antique-gold/70
        "
      >
        <span className="flex flex-col gap-0.5 text-left">
          <span className="whitespace-nowrap text-xs font-bold tracking-wide">
            Explore Service
          </span>

          <span className="whitespace-nowrap text-[9px] text-[#947B64] dark:text-[#C2AD99]">
            Discover more details
          </span>
        </span>

        <span
          className="
            flex size-9 shrink-0 items-center justify-center
            rounded-lg
            bg-linear-to-br from-antique-gold to-[#8E6D4D]
            text-white shadow-sm
            transition-all duration-300
            group-hover/button:rotate-45
            group-hover/button:shadow-md
            dark:from-[#C9AA85] dark:to-[#A98762]
            dark:text-dark-espresso
          "
        >
          <ArrowUpRight size={17} />
        </span>
      </Link>
    </div>
  );
};

export default BrowseServiceCardCTA;
