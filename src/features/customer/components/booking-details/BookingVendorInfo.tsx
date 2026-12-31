


import { Mail, UserRound, ArrowUpRight } from "lucide-react";

import type { IBooking } from "@/types/bookingTypes";

interface BookingVendorInfoProps {
  booking: IBooking;
}

const BookingVendorInfo = ({ booking }: BookingVendorInfoProps) => {
  return (
    <section className="relative flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl bg-espresso p-5 text-ivory sm:p-6 lg:p-7">
      <div className="pointer-events-none absolute -bottom-16 -right-12 size-56 rounded-full border border-antique-gold/20" />

      <div className="relative min-w-0">
        <div className="flex items-center gap-2 text-antique-gold">
          <UserRound size={15} />

          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] sm:tracking-[0.22em]">
            Your Service Provider
          </span>
        </div>

        <h2 className="mt-3 font-heading text-2xl text-ivory sm:text-3xl">
          Meet Your Vendor
        </h2>

        <div className="mt-7 flex min-w-0 items-center gap-3 border-b border-ivory/15 pb-6 sm:mt-8 sm:gap-4 sm:pb-7">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-antique-gold/40 bg-secondary text-antique-gold sm:size-14">
            <UserRound size={24} strokeWidth={1.4} />
          </div>

          <div className="min-w-0">
            <p className="wrap-break-word text-base font-semibold text-ivory sm:text-lg">
              {booking.vendor?.name || "Vendor information unavailable"}
            </p>

            <p className="mt-1 text-xs text-beige/70">
              Your wedding service provider
            </p>
          </div>
        </div>

        {booking.vendor?.email ? (
          <a
            href={`mailto:${booking.vendor.email}`}
            className="mt-5 flex min-w-0 items-center justify-between gap-3 text-sm text-beige/80 transition-colors hover:text-antique-gold sm:mt-6"
          >
            <span className="flex min-w-0 items-start gap-3">
              <Mail size={17} className="mt-0.5 shrink-0 text-antique-gold" />

              <span className="break-all">{booking.vendor.email}</span>
            </span>

            <ArrowUpRight size={17} className="shrink-0" />
          </a>
        ) : (
          <p className="mt-5 text-xs leading-6 text-beige/70 sm:mt-6 sm:text-sm">
            Vendor contact information is currently unavailable.
          </p>
        )}
      </div>

      <div className="relative mt-8 border-t border-ivory/15 pt-4 sm:mt-10 sm:pt-5">
        <p className="text-[9px] uppercase tracking-[0.16em] text-antique-gold sm:text-[10px] sm:tracking-[0.2em]">
          WedPlan · Making moments memorable
        </p>
      </div>
    </section>
  );
};

export default BookingVendorInfo;
