"use client";

import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

interface ServiceDetailsNavigationProps {
  backHref?: string;
  backLabel?: string;
}

const ServiceDetailsNavigation = ({
    backHref = "/services",
    backLabel = "Back to Services",
    }: ServiceDetailsNavigationProps) => {

  return (

    <div className="mb-7 flex items-center justify-between sm:mb-9">
        
      <Link
        href="/services"
        className="group inline-flex items-center gap-2.5 text-sm font-medium text-mocha transition-colors hover:text-antique-gold dark:text-[#C2AC98] dark:hover:text-[#D2B998]"
      >
        <span className="flex size-9 items-center justify-center border border-[#DCC6A8] transition-all duration-300 group-hover:border-antique-gold group-hover:bg-beige/60 dark:border-[#514033] dark:group-hover:bg-[#49372B]">
          <ArrowLeft
            size={17}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
        </span>

        <span>{backLabel}</span>
      </Link>

      <Link
        href="/"
        aria-label="Go to homepage"
        className="flex size-9 items-center justify-center border border-[#DCC6A8] text-mocha transition-all duration-300 hover:border-antique-gold hover:bg-beige/60 hover:text-antique-gold dark:border-[#514033] dark:text-[#C2AC98] dark:hover:bg-[#49372B] dark:hover:text-[#D2B998]"
      >
        <Home size={17} />
      </Link>
    </div>
  );
};

export default ServiceDetailsNavigation;
