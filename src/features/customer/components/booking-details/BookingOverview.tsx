

import { CalendarDays, Clock3 } from "lucide-react";

import type { IBooking } from "@/types/bookingTypes";
import BookingStatus from "@/features/bookings/components/BookingStatus";

import { formatBookingDate } from "../../utils/bookingDetailsUtils";
import BookingDetailsAnimation from "./animations/BookingDetailsAnimation";

interface BookingOverviewProps {
  booking: IBooking;
}

const BookingOverview = ({ booking }: BookingOverviewProps) => {
  return (
    <BookingDetailsAnimation delay={0.05}>
      <section className="grid gap-7 lg:grid-cols-[1fr_0.85fr] lg:items-center">
        {/* Main content */}
        <div>
          <p className="text-sm font-medium text-soft-mocha">
            Your wedding plans
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-espresso dark:text-ivory sm:text-4xl">
            Booking details
          </h1>

          <p className="mt-3 max-w-md text-sm leading-7 text-[#806957] dark:text-[#C4AC93]">
            Here's everything about your selected service
            and upcoming celebration.
          </p>
        </div>

        {/* Booking summary */}
        <div className="flex flex-col gap-5 rounded-2xl bg-[#F1E7D9] p-5 dark:bg-[#30241C] sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-medium text-[#806957] dark:text-[#C4AC93]">
              Booking status
            </span>

            <BookingStatus status={booking.status} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="flex items-center gap-2 text-soft-mocha">
                <Clock3 size={15} />
                <span className="text-xs">Requested on</span>
              </div>

              <p className="mt-2 text-sm font-semibold text-espresso dark:text-ivory">
                {formatBookingDate(booking.createdAt)}
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-soft-mocha">
                <CalendarDays size={15} />
                <span className="text-xs">Event date</span>
              </div>

              <p className="mt-2 text-sm font-semibold text-espresso dark:text-ivory">
                {formatBookingDate(booking.eventDate)}
              </p>
            </div>
          </div>
        </div>
      </section>
    </BookingDetailsAnimation>
  );
};

export default BookingOverview;
