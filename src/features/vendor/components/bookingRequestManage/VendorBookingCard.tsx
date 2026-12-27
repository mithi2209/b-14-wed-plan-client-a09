// "use client";

// import Image from "next/image";

// import type { IBooking } from "@/types/bookingTypes";

// interface VendorBookingCardProps {
//   booking: IBooking;
//   onUpdateStatus: (
//     bookingId: string,
//     status: "accepted" | "rejected"
//   ) => void;
//   isUpdating: boolean;
// }

// const VendorBookingCard = ({
//     booking,
//     onUpdateStatus,
//     isUpdating,
//     }: VendorBookingCardProps) => {

//   const isPending = booking.status === "pending";

//   const eventDate = new Date(booking.eventDate).toLocaleDateString(
//     "en-BD",
//     {
//       day: "numeric",
//       month: "long",
//       year: "numeric",
//     }
//   );

//   return (
//     <article className="rounded-2xl border border-[#E8E0D7] bg-white p-5 shadow-sm">
//       {/* Customer information */}
//       <div className="flex items-center gap-3">
//         {booking.customer?.image ? (
//           <Image
//             src={booking.customer.image}
//             alt={booking.customer.name || "Customer"}
//             width={48}
//             height={48}
//             className="h-12 w-12 rounded-full object-cover"
//           />
//         ) : (
//           <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F4EEE7] font-semibold text-[#604B3E]">
//             {booking.customer?.name?.charAt(0).toUpperCase() || "C"}
//           </div>
//         )}

//         <div>
//           <h3 className="font-semibold text-[#352820]">
//             {booking.customer?.name || "Customer"}
//           </h3>
//           <p className="text-sm text-gray-500">
//             {booking.customer?.email || "No email available"}
//           </p>
//         </div>
//       </div>

//       {/* Service information */}
//       <div className="mt-5 flex gap-4">
//         {booking.service?.image && (
//           <Image
//             src={booking.service.image}
//             alt={booking.service.serviceName}
//             width={100}
//             height={100}
//             className="h-24 w-24 rounded-xl object-cover"
//           />
//         )}

//         <div>
//           <h4 className="font-semibold text-[#352820]">
//             {booking.service?.serviceName || "Service unavailable"}
//           </h4>

//           <p className="mt-1 text-sm text-gray-500">
//             {booking.service?.category}
//           </p>

//           {booking.service?.price !== undefined && (
//             <p className="mt-2 font-medium text-[#9A7653]">
//               BDT {booking.service.price.toLocaleString("en-BD")}
//             </p>
//           )}
//         </div>
//       </div>

//       {/* Event details */}
//       <div className="mt-5 space-y-2 text-sm text-gray-600">
//         <p>
//           <span className="font-semibold text-[#352820]">Event date:</span>{" "}
//           {eventDate}
//         </p>

//         <p>
//           <span className="font-semibold text-[#352820]">Event location:</span>{" "}
//           {booking.eventLocation}
//         </p>
//       </div>

//       {/* Customer message */}
//       <div className="mt-4 rounded-xl bg-[#FAF7F3] p-4">
//         <p className="text-sm font-semibold text-[#352820]">
//           Customer message
//         </p>

//         <p className="mt-2 text-sm leading-6 text-gray-600">
//           {booking.message || "No additional message provided."}
//         </p>
//       </div>

//       {/* Booking status */}
//       <div className="mt-4">
//         <span className="text-sm font-medium text-gray-600">
//           Status:{" "}
//         </span>

//         <span className="text-sm font-semibold capitalize text-[#9A7653]">
//           {booking.status}
//         </span>
//       </div>

//       {/* Accept and reject actions */}
//       {isPending && (
//         <div className="mt-5 flex flex-wrap gap-3">
//           <button
//             type="button"
//             disabled={isUpdating}
//             onClick={() => onUpdateStatus(booking._id, "accepted")}
//             className="rounded-lg bg-[#6F8065] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#596A50] disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             {isUpdating ? "Processing..." : "Accept Request"}
//           </button>

//           <button
//             type="button"
//             disabled={isUpdating}
//             onClick={() => onUpdateStatus(booking._id, "rejected")}
//             className="rounded-lg border border-red-200 px-5 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             {isUpdating ? "Processing..." : "Reject Request"}
//           </button>
//         </div>
//       )}
//     </article>
//   );
// };

// export default VendorBookingCard;
// -----------------------

// "use client";

// import Image from "next/image";
// import {
//   CalendarDays,
//   Check,
//   Clock3,
//   MapPin,
//   MessageSquareText,
//   X,
// } from "lucide-react";

// import type { IBooking } from "@/types/bookingTypes";

// import VendorBookingStatus from "./VendorBookingStatus";
// import VendorBookingAction from "./VendorBookingAction";

// interface VendorBookingCardProps {
//   booking: IBooking;
//   onUpdateStatus: (bookingId: string, status: "accepted" | "rejected") => void;
//   isUpdating: boolean;
// }

// const VendorBookingCard = ({
//     booking,
//     onUpdateStatus,
//     isUpdating,
//   }: VendorBookingCardProps) => {

//   const isPending = booking.status === "pending";

//   const eventDate = new Date(booking.eventDate);

//   const formattedDate = !Number.isNaN(eventDate.getTime())
//     ? eventDate.toLocaleDateString("en-BD", {
//         day: "numeric",
//         month: "long",
//         year: "numeric",
//       })
//     : "Date unavailable";

//   return (
//     <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E8DCCB] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C7AC8D] hover:shadow-lg hover:shadow-[#382820]/5 dark:border-[#514033] dark:bg-[#30241C] dark:hover:border-[#8F7255] dark:hover:shadow-black/20">
//       {/* Customer Header */}
//       <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0E9E1] px-5 py-4 dark:border-[#49372B] sm:px-6">
       
//         <div className="flex min-w-0 items-center gap-3">
//           {booking.customer?.image ? (
//             <Image
//               src={booking.customer.image}
//               alt={booking.customer.name || "Customer"}
//               width={48}
//               height={48}
//               className="h-12 w-12 shrink-0 rounded-full border border-[#E8DCCB] object-cover dark:border-[#514033]"
//             />
//           ) : (
//             <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F1E8DC] text-lg font-semibold text-[#705343] dark:bg-[#49372B] dark:text-[#E8DCCB]">
//               {booking.customer?.name?.charAt(0).toUpperCase() || "C"}
//             </div>
//           )}

//           <div className="min-w-0">
//             <h3 className="truncate text-sm font-semibold text-[#382820] dark:text-[#F5EDE2] sm:text-base">
//               {booking.customer?.name || "Customer"}
//             </h3>

//             <p className="mt-0.5 truncate text-xs text-[#89786B] dark:text-[#BDAA98] sm:text-sm">
//               {booking.customer?.email || "No email available"}
//             </p>
//           </div>
//         </div>

//         <VendorBookingStatus status={booking.status} />
//       </div>

//       {/* Card Content */}
//       <div className="flex flex-1 flex-col p-5 sm:p-6">
//         {/* Service Information */}
//         <div className="flex items-center gap-4">
//           <div className="relative h-[88px] w-[100px] shrink-0 overflow-hidden rounded-xl bg-[#F4EEE7] dark:bg-[#49372B] sm:h-24 sm:w-28">
//             {booking.service?.image ? (
//               <Image
//                 src={booking.service.image}
//                 alt={booking.service.serviceName || "Service"}
//                 fill
//                 sizes="112px"
//                 className="object-cover transition-transform duration-500 group-hover:scale-105"
//               />
//             ) : (
//               <div className="flex h-full items-center justify-center text-xs text-[#89786B] dark:text-[#BDAA98]">
//                 No image
//               </div>
//             )}
//           </div>

//           <div className="min-w-0 flex-1">
//             <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A78661] dark:text-[#C9A982]">
//               Requested Service
//             </p>

//             <h4 className="line-clamp-2 text-base font-semibold leading-snug text-[#382820] dark:text-[#F5EDE2] sm:text-lg">
//               {booking.service?.serviceName || "Service unavailable"}
//             </h4>

//             {booking.service?.category && (
//               <p className="mt-1 text-xs text-[#89786B] dark:text-[#BDAA98]">
//                 {booking.service.category}
//               </p>
//             )}

//             {booking.service?.price !== undefined && (
//               <p className="mt-2 text-sm font-semibold text-[#A17D56] dark:text-[#D0B18B]">
//                 BDT {booking.service.price.toLocaleString("en-BD")}
//               </p>
//             )}
//           </div>
//         </div>

//         {/* Divider */}
//         <div className="my-5 border-t border-dashed border-[#E8DCCB] dark:border-[#514033]" />

//         {/* Event Details */}
//         <div>
//           <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#89786B] dark:text-[#BDAA98]">
//             Event Information
//           </p>

//           <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//             <div className="flex min-w-0 items-start gap-3 rounded-xl bg-[#FAF6EF] p-3 dark:bg-[#211912]/60">
//               <CalendarDays
//                 size={17}
//                 className="mt-0.5 shrink-0 text-[#A78661] dark:text-[#D0B18B]"
//               />

//               <div className="min-w-0">
//                 <p className="text-[11px] text-[#89786B] dark:text-[#BDAA98]">
//                   Event Date
//                 </p>

//                 <p className="mt-1 text-xs font-semibold text-[#49372B] dark:text-[#E8DCCB]">
//                   {formattedDate}
//                 </p>
//               </div>
//             </div>

//             <div className="flex min-w-0 items-start gap-3 rounded-xl bg-[#FAF6EF] p-3 dark:bg-[#211912]/60">
//               <MapPin
//                 size={17}
//                 className="mt-0.5 shrink-0 text-[#A78661] dark:text-[#D0B18B]"
//               />

//               <div className="min-w-0">
//                 <p className="text-[11px] text-[#89786B] dark:text-[#BDAA98]">
//                   Event Location
//                 </p>

//                 <p className="mt-1 break-words text-xs font-semibold text-[#49372B] dark:text-[#E8DCCB]">
//                   {booking.eventLocation || "Not specified"}
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Customer Message */}
//         <div className="mt-5 rounded-xl border border-[#E8DCCB] bg-[#FAF6EF]/70 p-4 dark:border-[#514033] dark:bg-[#211912]/40">
//           <div className="mb-2 flex items-center gap-2">
//             <MessageSquareText
//               size={16}
//               className="text-[#A78661] dark:text-[#D0B18B]"
//             />

//             <p className="text-xs font-semibold text-[#49372B] dark:text-[#E8DCCB]">
//               Customer Message
//             </p>
//           </div>

//           <p className="text-sm leading-6 text-[#806D5E] dark:text-[#BDAA98]">
//             {booking.message || "No additional message provided."}
//           </p>
//         </div>

//         {/* Booking Actions */}
//         <div className="mt-auto pt-5">
//           {isPending ? (
//             <div className="flex flex-col gap-3 border-t border-[#E8DCCB] pt-4 dark:border-[#514033] sm:flex-row">
//               <VendorBookingAction
//                 type="accepted"
//                 onClick={() => onUpdateStatus(booking._id, "accepted")}
//                 isUpdating={isUpdating}
//               />

//               <VendorBookingAction
//                 type="rejected"
//                 onClick={() => onUpdateStatus(booking._id, "rejected")}
//                 isUpdating={isUpdating}
//               />
//             </div>
//           ) : (
//             <div className="flex items-center gap-2 border-t border-[#F0E9E1] pt-4 text-xs text-[#89786B] dark:border-[#49372B] dark:text-[#BDAA98]">
//               <Clock3 size={14} />
//               This booking request has been {booking.status}.
//             </div>
//           )}
//         </div>
//       </div>
//     </article>
//   );
// };

// export default VendorBookingCard;


// ......................................





"use client";

import {
  CalendarDays,
  MapPin,
  MessageSquareText,
  Clock3,
} from "lucide-react";

import type { IBooking } from "@/types/bookingTypes";

import VendorBookingStatus from "./VendorBookingStatus";
import VendorBookingAction from "./VendorBookingAction";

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
            className="
              flex size-10 shrink-0 items-center justify-center
              overflow-hidden rounded-full border-2 border-[#D8C1A5]
              bg-[#E8DCCB] text-sm font-bold text-[#382820]
              dark:border-[#80674F] dark:bg-[#49372B]
              dark:text-[#F5EDE2]
              sm:size-11
            "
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
            <h3 className="truncate text-sm font-bold text-[#382820] dark:text-[#F5EDE2]">
              {booking.customer?.name || "Customer"}
            </h3>

            <p className="mt-0.5 truncate text-xs font-medium text-[#705343] dark:text-[#C8B8A7]">
              {booking.customer?.email || "No email provided"}
            </p>
          </div>
        </div>

        <div className="shrink-0">
          <VendorBookingStatus status={booking.status} />
        </div>
      </div>

      {/* Divider */}
      <div className="my-4 border-t border-[#EAE1D7] dark:border-[#514033] sm:my-5" />

      {/* Service Information */}
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
        <div
          className="
            size-[76px] shrink-0 overflow-hidden rounded-xl
            border border-[#DCC8AE] bg-[#E8DCCB]
            dark:border-[#5B4635] dark:bg-[#49372B]
            sm:size-[88px]
            lg:size-24
          "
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

          <h4 className="mt-1 line-clamp-2 text-sm font-bold leading-snug text-[#382820] dark:text-[#F5EDE2] sm:text-base">
            {booking.service?.serviceName || "Service"}
          </h4>

          <p className="mt-1 truncate text-xs font-medium text-[#705343] dark:text-[#C8B8A7]">
            {booking.service?.category || "Wedding service"}
          </p>

          <p className="mt-1.5 text-sm font-bold text-[#705343] dark:text-[#D8B995]">
            BDT{" "}
            {Number(booking.service?.price || 0).toLocaleString("en-BD")}
          </p>
        </div>
      </div>

      {/* Event Information */}
      <div className="my-4 rounded-xl border border-[#DCC8AE] bg-[#FAF6EF] p-3 dark:border-[#514033] dark:bg-[#211912] sm:my-5 sm:p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          {/* Event Date */}
          <div className="flex min-w-0 items-start gap-2.5">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#E8DCCB] text-[#705343] dark:bg-[#49372B] dark:text-[#D8B995] sm:size-9">
              <CalendarDays size={16} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[9px] font-bold uppercase tracking-wider text-[#92704F] dark:text-[#D0AE86] sm:text-[10px]">
                Event date
              </p>

              <p className="mt-1 text-xs font-semibold leading-relaxed text-[#382820] dark:text-[#F5EDE2]">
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
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#E8DCCB] text-[#705343] dark:bg-[#49372B] dark:text-[#D8B995] sm:size-9">
              <MapPin size={16} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[9px] font-bold uppercase tracking-wider text-[#92704F] dark:text-[#D0AE86] sm:text-[10px]">
                Event location
              </p>

              <p className="mt-1 break-words text-xs font-semibold leading-relaxed text-[#382820] dark:text-[#F5EDE2]">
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

          <p className="mt-2 break-words rounded-lg border-l-[3px] border-[#B99A75] bg-[#F7F3ED] px-3 py-2.5 text-xs leading-relaxed text-[#49372B] dark:bg-[#49372B] dark:text-[#F0E5D6]">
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
        ) : (
          <div className="flex items-start gap-2 border-t border-[#DCC8AE] pt-4 text-xs font-medium text-[#705343] dark:border-[#514033] dark:text-[#C8B8A7]">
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
