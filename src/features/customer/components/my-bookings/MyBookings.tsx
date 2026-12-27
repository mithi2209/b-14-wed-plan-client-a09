
// "use client";

// import { CalendarDays, RefreshCw } from "lucide-react";

// import useMyBookings from "@/features/customer/hooks/useMyBookings";

// import CustomerBookingCard from "./CustomerBookingCard";

// const MyBookings = () => {
//   const {
//     bookings,
//     loading,
//     error,
//     cancellingBookingId,
//     fetchMyBookings,
//     handleCancelBooking,
//   } = useMyBookings();

//   // Loading state
//   if (loading) {
//     return (
//       <section className="space-y-5">
//         <div className="h-8 w-48 animate-pulse rounded bg-gray-200 dark:bg-gray-800" />

//         {[1, 2].map((item) => (
//           <div
//             key={item}
//             className="h-48 animate-pulse rounded-xl bg-gray-100 dark:bg-gray-800"
//           />
//         ))}
//       </section>
//     );
//   }

//   return (
//     <section className="space-y-6">
//       {/* Page heading */}
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
//             My Bookings
//           </h1>

//           <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
//             Track and manage your wedding service bookings.
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={fetchMyBookings}
//           disabled={loading}
//           className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
//         >
//           <RefreshCw size={16} />
//           Refresh
//         </button>
//       </div>

//       {/* Error message */}
//       {error && (
//         <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-400/20 dark:bg-red-400/10 dark:text-red-300">
//           {error}
//         </div>
//       )}

//       {/* Empty state */}
//       {!error && bookings.length === 0 && (
//         <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 px-6 py-16 text-center dark:border-gray-700">
//           <CalendarDays
//             size={42}
//             className="mb-4 text-gray-400"
//           />

//           <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
//             No bookings yet
//           </h2>

//           <p className="mt-2 max-w-md text-sm text-gray-500 dark:text-gray-400">
//             You haven't requested any wedding services yet.
//             Browse available services and submit your first booking request.
//           </p>
//         </div>
//       )}

//       {/* Booking list */}
//       {bookings.length > 0 && (
//         <>
//           <p className="text-sm text-gray-500 dark:text-gray-400">
//             You have {bookings.length} booking
//             {bookings.length !== 1 ? "s" : ""}.
//           </p>

//           <div className="space-y-5">
//             {bookings.map((booking) => (
//               <CustomerBookingCard
//                 key={booking._id}
//                 booking={booking}
//                 onCancel={handleCancelBooking}
//                 cancelling={cancellingBookingId === booking._id}
//               />
//             ))}
//           </div>
//         </>
//       )}
//     </section>
//   );
// };

// export default MyBookings;
// -----------------------




"use client";

import { CalendarHeart, Compass } from "lucide-react";

import useMyBookings from "@/features/customer/hooks/useMyBookings";
import EmptyState from "@/components/shared/EmptyState";

import CustomerBookingCard from "./CustomerBookingCard";
import MyBookingsHeader from "./MyBookingsHeader";
import MyBookingsSkeleton from "./MyBookingsSkeleton";

const MyBookings = () => {
  const {
    bookings,
    loading,
    error,
    cancellingBookingId,
    fetchMyBookings,
    handleCancelBooking,
  } = useMyBookings();

  if (loading) {
    return <MyBookingsSkeleton />;
  }

  return (
    <section className="space-y-7">
      {/* Page header */}
      <MyBookingsHeader onRefresh={fetchMyBookings} />

      {/* Error message */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-400/20 dark:bg-red-400/10 dark:text-red-300">
          {error}
        </div>
      )}

      {/* Empty state */}
      {!error && bookings.length === 0 && (
        <EmptyState
          eyebrow="Your wedding journey"
          title="No bookings yet"
          description="You haven't requested any wedding services yet. Explore our collection of wedding services and make your first booking request."
          icon={CalendarHeart}
          actions={[
            {
              label: "Explore Services",
              href: "/services",
              icon: Compass,
              variant: "primary",
            },
          ]}
        />
      )}

      {/* Booking list */}
      {bookings.length > 0 && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-espresso dark:text-ivory">
              Your booking requests
            </h2>

            <span className="rounded-full border border-beige bg-ivory px-3 py-1 text-xs font-semibold text-mocha dark:border-[#514033] dark:bg-[#49372B] dark:text-beige">
                
              {bookings.length}{" "}
              {bookings.length === 1 ? "Booking" : "Bookings"}
            </span>
          </div>

          <div className="space-y-5">
            {bookings.map((booking) => (
              <CustomerBookingCard
                key={booking._id}
                booking={booking}
                onCancel={handleCancelBooking}
                cancelling={cancellingBookingId === booking._id}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default MyBookings;
