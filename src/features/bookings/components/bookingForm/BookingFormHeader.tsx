

import Link from "next/link";

import { ArrowLeft, LayoutDashboard } from "lucide-react";
import NavbarLogo from "@/components/shared/navbar/NavbarLogo";

interface BookingFormHeaderProps {
  serviceId: string;
}

const BookingFormHeader = ({ serviceId }: BookingFormHeaderProps) => {

  return (

    <header className="sticky top-0 z-40 border-b border-beige bg-ivory/95 backdrop-blur-md dark:border-[#514033] dark:bg-dark-espresso/95">
      <div className="mx-auto flex h-16 container items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}

        <NavbarLogo/>
        {/* <Link href="/" className="shrink-0">
          <span className="text-2xl font-bold tracking-tight text-[#321B12] dark:text-[#F5E4D3]">
            Wed<span className="text-antique-gold dark:text-[#D9AD83]">Plan</span>
          </span>
        </Link> */}

     

        {/* Navigation */}
        <nav className="flex items-center gap-3 sm:gap-6">
          <Link
            href={`/services/${serviceId}`}
            className="flex items-center gap-2 text-sm font-medium text-mocha transition-colors hover:text-antique-gold dark:text-[#D5B995] dark:hover:text-ivory"
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">Back to Service</span>
            <span className="sm:hidden">Back</span>
          </Link>

          <span className="h-5 w-px bg-beige dark:bg-[#514033]" />

          <Link
            href="/dashboard"
            className="flex items-center gap-2 rounded-lg border border-beige px-3 py-2 text-sm font-medium text-espresso transition-all hover:border-antique-gold hover:bg-beige/40 dark:border-[#514033] dark:text-ivory dark:hover:bg-[#49372B]"
          >
            <LayoutDashboard size={16} />
            <span className="hidden sm:inline">Dashboard</span>
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default BookingFormHeader;
