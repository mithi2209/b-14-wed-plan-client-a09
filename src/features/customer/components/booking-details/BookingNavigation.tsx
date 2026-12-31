


import Link from "next/link";
import { ArrowLeft, ChevronRight } from "lucide-react";

const BookingNavigation = () => {
  return (
    <nav className="flex w-full items-center justify-between gap-2">
      <Link
        href="/dashboard/customer/my-bookings"
        className="group inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-mocha transition-colors hover:text-antique-gold dark:text-[#C4AC93] dark:hover:text-[#D9B98E] sm:gap-2 sm:text-sm"
      >
        <ArrowLeft
          size={15}
          className="shrink-0 transition-transform duration-300 group-hover:-translate-x-1 sm:size-4"
        />
        <span>Back to My Bookings</span>
      </Link>

      <div className="flex shrink-0 items-center gap-1 text-[10px] text-muted-foreground sm:gap-2 sm:text-xs">
        <span>My Bookings</span>
        <ChevronRight size={12} className="shrink-0" />
        <span className="font-medium text-[#806957] dark:text-[#D9B98E]">
          Details
        </span>
      </div>
    </nav>
  );
};

export default BookingNavigation;
