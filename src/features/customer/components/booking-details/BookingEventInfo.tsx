

import type { IBooking } from "@/types/bookingTypes";
import { CalendarDays, MapPin, Heart } from "lucide-react";
import { formatBookingDate } from "../../utils/bookingDetailsUtils";

interface BookingEventInfoProps {
  booking: IBooking;
}

const BookingEventInfo = ({ booking }: BookingEventInfoProps) => {

  return (
    <section className="relative h-full min-w-0 overflow-hidden rounded-2xl border border-border bg-card p-5 sm:p-6 lg:p-7">
      <div className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full border border-antique-gold/15" />

      <div className="relative">
        <div className="flex items-center gap-2 text-soft-mocha">
          <Heart size={15} />
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] sm:tracking-[0.22em]">
            The Celebration
          </span>
        </div>

        <h2 className="mt-3 font-heading text-2xl text-espresso dark:text-ivory sm:text-3xl">
          Event Details
        </h2>

        <p className="mt-2 max-w-sm text-xs leading-6 text-muted-foreground sm:text-sm">
          The important details of your special occasion.
        </p>

        <div className="mt-7 space-y-5 sm:mt-8 sm:space-y-6">
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-muted text-mocha dark:bg-secondary dark:text-antique-gold sm:size-12">
              <CalendarDays size={20} strokeWidth={1.5} />
            </div>

            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-soft-mocha">
                Event Date
              </p>

              <p className="mt-1 wrap-break-word text-sm font-semibold text-espresso dark:text-ivory sm:text-base">
                {formatBookingDate(booking.eventDate)}
              </p>
            </div>
          </div>

          <div className="h-px bg-border" />

          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-muted text-mocha dark:bg-secondary dark:text-antique-gold sm:size-12">
              <MapPin size={20} strokeWidth={1.5} />
            </div>

            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-soft-mocha">
                Event Location
              </p>

              <p className="mt-1 wrap-break-word text-sm font-semibold leading-6 text-espresso dark:text-ivory sm:text-base">
                {booking.eventLocation || "Location not provided"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingEventInfo;