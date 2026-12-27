


// "use client";

// import Image from "next/image";

// import type { IBooking } from "@/types/bookingTypes";

// import { CalendarDays, MapPin, UserRound, X } from "lucide-react";

// import BookingStatus from "@/features/bookings/components/BookingStatus";

// interface CustomerBookingCardProps {
//   booking: IBooking;
//   onCancel: (bookingId: string) => void;
//   cancelling: boolean;
// }

// const CustomerBookingCard = ({booking,onCancel,
//   cancelling,
// }: CustomerBookingCardProps) => {

//   // Use the service image when available.
//   const serviceImage =
//     booking.service?.image ||
//     booking.service?.images?.[0] ||
//     "/images/placeholder.jpg";

//   // Format the event date.
//   const eventDate = new Date(booking.eventDate).toLocaleDateString(
//     "en-GB",
//     {
//       day: "numeric",
//       month: "long",
//       year: "numeric",
//     }
//   );

//   // Format the booking request date.
//   const bookingDate = new Date(booking.createdAt).toLocaleDateString(
//     "en-GB",
//     {
//       day: "numeric",
//       month: "short",
//       year: "numeric",
//     }
//   );

//   return (
//     <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
//       <div className="flex flex-col gap-5 p-5 sm:flex-row">
//         {/* Service image */}
//         <div className="relative h-48 w-full shrink-0 overflow-hidden rounded-lg sm:h-40 sm:w-48">
//           <Image
//             src={serviceImage}
//             alt={booking.service?.serviceName || "Wedding service"}
//             fill
//             sizes="(max-width: 640px) 100vw, 192px"
//             className="object-cover"
//           />
//         </div>

//         {/* Booking information */}
//         <div className="min-w-0 flex-1">
//           <div className="flex flex-wrap items-start justify-between gap-3">
//             <div>
//               <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
//                 {booking.service?.serviceName || "Service unavailable"}
//               </h3>

//               {booking.service?.category && (
//                 <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
//                   {booking.service.category}
//                 </p>
//               )}
//             </div>

//             <BookingStatus status={booking.status} />
//           </div>

//           {/* Vendor */}
//           <div className="mt-4 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
//             <UserRound size={16} />
//             <span>
//               Vendor: {booking.vendor?.name || "Vendor unavailable"}
//             </span>
//           </div>

//           {/* Event date */}
//           <div className="mt-3 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
//             <CalendarDays size={16} />
//             <span>Event date: {eventDate}</span>
//           </div>

//           {/* Event location */}
//           <div className="mt-3 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
//             <MapPin size={16} />
//             <span>{booking.eventLocation}</span>
//           </div>

//           {/* Booking request date */}
//           <p className="mt-3 text-xs text-gray-400">
//             Requested on {bookingDate}
//           </p>

//           {/* Cancel button - pending bookings only */}
//           {booking.status === "pending" && (
//             <button
//               type="button"
//               onClick={() => onCancel(booking._id)}
//               disabled={cancelling}
//               className="mt-4 inline-flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-400/20 dark:hover:bg-red-400/10"
//             >
//               <X size={16} />
//               {cancelling ? "Cancelling..." : "Cancel Booking"}
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CustomerBookingCard;
// -------------------


"use client";

import Image from "next/image";

import type { IBooking } from "@/types/bookingTypes";

import {
  CalendarDays,
  MapPin,
  UserRound,
  X,
  Clock3,
} from "lucide-react";

import BookingStatus from "@/features/bookings/components/BookingStatus";

interface CustomerBookingCardProps {
  booking: IBooking;
  onCancel: (bookingId: string) => void;
  cancelling: boolean;
}

const CustomerBookingCard = ({
  booking,
  onCancel,
  cancelling,
}: CustomerBookingCardProps) => {
  const serviceImage =
    booking.service?.image ||
    booking.service?.images?.[0] ||
    "/images/placeholder.jpg";

  const eventDate = new Date(booking.eventDate).toLocaleDateString(
    "en-GB",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  const bookingDate = new Date(booking.createdAt).toLocaleDateString(
    "en-GB",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  );

  return (
    <article className="group overflow-hidden rounded-2xl border border-beige bg-white transition-all duration-300 hover:border-antique-gold hover:shadow-[0_8px_30px_rgba(56,40,32,0.07)] dark:border-[#514033] dark:bg-[#30241C] dark:hover:border-[#8E7259]">
        
      <div className="flex flex-col gap-5 p-4 sm:flex-row sm:gap-6 sm:p-5 lg:gap-7">
        {/* Service image */}
        <div className="relative h-52 w-full shrink-0 overflow-hidden rounded-xl bg-beige sm:h-44 sm:w-48 lg:h-48 lg:w-56">
          <Image
            src={serviceImage}
            alt={booking.service?.serviceName || "Wedding service"}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 192px, 224px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Booking information */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Title and status */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <h3 className="wrap-break-word text-lg font-bold leading-snug text-espresso transition-colors group-hover:text-[#8D6D4F] dark:text-ivory dark:group-hover:text-[#D4B99A] sm:text-xl">
                {booking.service?.serviceName || "Service unavailable"}
              </h3>

              {booking.service?.category && (
                <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.12em] text-soft-mocha">
                  {booking.service.category}
                </p>
              )}
            </div>

            <div className="shrink-0 self-start">
              <BookingStatus status={booking.status} />
            </div>
          </div>

          {/* Booking details */}
          <div className="mt-5 grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2">
            {/* Vendor */}
            <div className="flex min-w-0 items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ivory text-soft-mocha dark:bg-[#49372B] dark:text-[#D4B99A]">
                <UserRound size={17} />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-soft-mocha">
                  Service provider
                </p>
                <p className="mt-0.5 wrap-break-word text-sm font-semibold text-espresso dark:text-beige">
                  {booking.vendor?.name || "Vendor unavailable"}
                </p>
              </div>
            </div>

            {/* Event date */}
            <div className="flex min-w-0 items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ivory text-soft-mocha dark:bg-[#49372B] dark:text-[#D4B99A]">
                <CalendarDays size={17} />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-soft-mocha">
                  Event date
                </p>
                <p className="mt-0.5 wrap-break-word text-sm font-semibold text-espresso dark:text-beige">
                  {eventDate}
                </p>
              </div>
            </div>

            {/* Location */}
            <div className="flex min-w-0 items-start gap-3 sm:col-span-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ivory text-soft-mocha dark:bg-[#49372B] dark:text-[#D4B99A]">
                <MapPin size={17} />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-soft-mocha">
                  Event location
                </p>
                <p className="mt-0.5 wrap-break-word text-sm font-semibold text-espresso dark:text-beige">
                  {booking.eventLocation}
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-5 flex flex-col gap-4 border-t border-beige pt-4 dark:border-[#514033] sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-center gap-2 text-xs text-soft-mocha">
              <Clock3 size={14} />
              <span>Requested on {bookingDate}</span>
            </div>

            {booking.status === "pending" && (
              <button
                type="button"
                onClick={() => onCancel(booking._id)}
                disabled={cancelling}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition-all duration-200 hover:border-red-300 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-400/20 dark:text-red-400 dark:hover:border-red-400/40 dark:hover:bg-red-400/10 sm:w-auto"
              >
                <X size={15} />
                {cancelling ? "Cancelling..." : "Cancel booking"}
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export default CustomerBookingCard;
