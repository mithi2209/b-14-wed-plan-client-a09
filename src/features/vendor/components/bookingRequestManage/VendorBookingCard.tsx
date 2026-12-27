

"use client";

import { CalendarDays, MapPin, MessageSquareText, Clock3,} from "lucide-react";

import type { IBooking } from "@/types/bookingTypes";

import VendorBookingAction from "./VendorBookingAction";
import BookingStatus from "@/features/bookings/components/BookingStatus";

interface VendorBookingCardProps {
  booking: IBooking;
  onUpdateStatus: (
    bookingId: string,
    status: "accepted" | "rejected"
  ) => void;
  isUpdating: boolean;
}

const VendorBookingCard = ({
  booking,
  onUpdateStatus,
  isUpdating,
}: VendorBookingCardProps) => {

  const isPending = booking.status === "pending";

  const serviceImage =
    booking.service?.images?.[0] ||
    booking.service?.image ||
    "/placeholder.png";

  return (
    <article
      className=" group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#E8DED1] bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#CBB89F] hover:shadow-[0_14px_35px_-18px_rgba(56,40,32,0.2)] dark:border-[#5B4635] dark:bg-[#30241C] dark:hover:border-[#B99A75]sm:p-5lg:p-5"
    >
      {/* Customer Header */}
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div
            className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#D8C1A5] bg-beige text-sm font-bold text-espresso dark:border-[#80674F] dark:bg-[#49372B] dark:text-[#F5EDE2] sm:size-11"
          >
            {booking.customer?.image ? (
              <img
                src={booking.customer.image}
                alt={booking.customer.name}
                className="size-full object-cover"
              />
            ) : (
              booking.customer?.name?.charAt(0).toUpperCase() || "C"
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="truncate text-sm font-bold text-espresso dark:text-[#F5EDE2]">
              {booking.customer?.name || "Customer"}
            </h3>

            <p className="mt-0.5 truncate text-xs font-medium text-mocha dark:text-[#C8B8A7]">
              {booking.customer?.email || "No email provided"}
            </p>
          </div>
        </div>

        <div className="shrink-0">
          <BookingStatus status={booking.status} />
        </div>
      </div>

      {/* Divider */}
      <div className="my-4 border-t border-[#EAE1D7] dark:border-[#514033] sm:my-5" />

      {/* Service Information */}
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
        <div
          className="size-19 shrink-0 overflow-hidden rounded-xl
            border border-[#DCC8AE] bg-beige dark:border-[#5B4635] dark:bg-[#49372B]sm:size-22lg:size-24"
        >
          <img
            src={serviceImage}
            alt={booking.service?.serviceName || "Booked service"}
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#92704F] dark:text-[#D0AE86] sm:text-[10px]">
            Booked service
          </p>

          <h4 className="mt-1 line-clamp-2 text-sm font-bold leading-snug text-espresso dark:text-[#F5EDE2] sm:text-base">
            {booking.service?.serviceName || "Service"}
          </h4>

          <p className="mt-1 truncate text-xs font-medium text-mocha dark:text-[#C8B8A7]">
            {booking.service?.category || "Wedding service"}
          </p>

          <p className="mt-1.5 text-sm font-bold text-mocha dark:text-[#D8B995]">
            BDT{" "}
            {Number(booking.service?.price || 0).toLocaleString("en-BD")}
          </p>
        </div>
      </div>

      {/* Event Information */}
      <div className="my-4 rounded-xl border border-[#DCC8AE] bg-ivory p-3 dark:border-[#514033] dark:bg-dark-espresso sm:my-5 sm:p-4">

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          {/* Event Date */}
          <div className="flex min-w-0 items-start gap-2.5">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-beige text-mocha dark:bg-[#49372B] dark:text-[#D8B995] sm:size-9">
              <CalendarDays size={16} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[9px] font-bold uppercase tracking-wider text-[#92704F] dark:text-[#D0AE86] sm:text-[10px]">
                Event date
              </p>

              <p className="mt-1 text-xs font-semibold leading-relaxed text-espresso dark:text-[#F5EDE2]">
                {booking.eventDate
                  ? new Date(booking.eventDate).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })
                  : "Not specified"}
              </p>
            </div>
          </div>

          {/* Event Location */}
          <div className="flex min-w-0 items-start gap-2.5">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-beige text-mocha dark:bg-[#49372B] dark:text-[#D8B995] sm:size-9">
              <MapPin size={16} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[9px] font-bold uppercase tracking-wider text-[#92704F] dark:text-[#D0AE86] sm:text-[10px]">
                Event location
              </p>

              <p className="mt-1 wrap-break-word text-xs font-semibold leading-relaxed text-espresso dark:text-[#F5EDE2]">
                {booking.eventLocation || "Not specified"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Message */}
      {booking.message || booking.customerMessage ? (
        <div className="mb-4 min-w-0">
          <div className="flex items-center gap-2">
            <MessageSquareText
              size={14}
              className="shrink-0 text-[#92704F] dark:text-[#D0AE86]"
            />

            <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#92704F] dark:text-[#D0AE86] sm:text-[10px]">
              Customer message
            </p>
          </div>

          <p className="mt-2 wrap-break-word rounded-lg border-l-[3px] border-antique-gold bg-[#F7F3ED] px-3 py-2.5 text-xs leading-relaxed text-[#49372B] dark:bg-[#49372B] dark:text-[#F0E5D6]">
            {booking.message || booking.customerMessage}
          </p>
        </div>
      ) : null}

      {/* Booking Actions */}
      <div className="mt-auto pt-2">
        {isPending ? (
          <div className="flex flex-col gap-2.5 border-t border-[#DCC8AE] pt-4 dark:border-[#514033] sm:flex-row">
            <VendorBookingAction
              type="accepted"
              onClick={() => onUpdateStatus(booking._id, "accepted")}
              isUpdating={isUpdating}
            />

            <VendorBookingAction
              type="rejected"
              onClick={() => onUpdateStatus(booking._id, "rejected")}
              isUpdating={isUpdating}
            />
          </div>
        ) 
        : (
          <div className="flex items-start gap-2 border-t border-[#DCC8AE] pt-4 text-xs font-medium text-mocha dark:border-[#514033] dark:text-[#C8B8A7]">
            <Clock3
              size={15}
              className="mt-0.5 shrink-0 text-[#92704F] dark:text-[#D0AE86]"
            />

            <span className="leading-relaxed">
              This booking request has been {booking.status}.
            </span>
          </div>
        )}
      </div>
    </article>
  );
};

export default VendorBookingCard;
