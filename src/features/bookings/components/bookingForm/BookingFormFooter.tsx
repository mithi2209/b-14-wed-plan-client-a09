

import Link from "next/link";

const BookingFormFooter = () => {

  return (
    
    <footer className="border-t border-beige bg-ivory dark:border-[#514033] dark:bg-dark-espresso">
      <div className="mx-auto flex container flex-col items-center justify-between gap-3 px-4 py-5 sm:flex-row sm:px-6 lg:px-8">
        {/* Copyright */}
        <p className="text-center text-xs text-soft-mocha sm:text-left">
          © {new Date().getFullYear()}{" "}
          <Link
            href="/"
            className="font-semibold text-mocha transition-colors hover:text-antique-gold dark:text-[#D5B995] dark:hover:text-ivory"
          >
            WedPlan
          </Link>
          . All rights reserved.
        </p>

        {/* Footer Message */}
        <p className="text-center text-xs text-soft-mocha">
          Made for your special moments.
        </p>
      </div>
    </footer>
  );
};

export default BookingFormFooter;
