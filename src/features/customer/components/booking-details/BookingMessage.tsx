

import { MessageSquareQuote, Quote } from "lucide-react";

import type { IBooking } from "@/types/bookingTypes";

interface BookingMessageProps {
  booking: IBooking;
}

const BookingMessage = ({ booking }: BookingMessageProps) => {
  const message =
    booking.message ||
    booking.customerMessage ||
    "No additional message was provided for this booking.";

  const hasMessage = Boolean(
    booking.message || booking.customerMessage
  );

  return (
    <section className="relative overflow-hidden border-y border-border py-7 sm:py-9 lg:py-10">
      <div className="grid gap-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-6 lg:gap-8">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-muted text-mocha dark:bg-secondary dark:text-antique-gold sm:size-12">
          <MessageSquareQuote size={21} strokeWidth={1.4} />
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-soft-mocha sm:tracking-[0.22em]">
              A Note From You
            </p>

            <Quote size={15} className="text-antique-gold" />
          </div>

          <h2 className="mt-2 font-heading text-2xl text-espresso dark:text-ivory sm:mt-3 sm:text-3xl">
            Additional Message
          </h2>

          <p className="mt-3 max-w-3xl whitespace-pre-wrap wrap-break-word text-sm leading-7 text-muted-foreground sm:mt-4 sm:leading-8">
            {message}
          </p>

          {!hasMessage && (
            <p className="mt-3 text-xs italic text-muted-foreground">
              You haven't added a personal note to this booking.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default BookingMessage;