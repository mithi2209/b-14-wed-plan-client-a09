


"use client";

import { CalendarHeart } from "lucide-react";

import Loading from "@/app/loading";
import { EmptyState } from "@/components/shared/EmptyState";

import useVendorBookingRequests from "../../hooks/useVendorBookingRequests";
import VendorBookingCard from "./VendorBookingCard";
import VendorBookingAnimation from "./VendorBookingAnimation";

const VendorBookingRequests = () => {
    
  const {
    bookings,
    loading,
    error,
    updatingBookingId,
    handleUpdateBookingStatus,
  } = useVendorBookingRequests();



  if (loading) return <Loading />;

  return (
    <section className="container mx-auto flex w-full flex-col pt-6">
      <div className="mb-7">
        <h1 className="text-2xl font-semibold tracking-tight text-espresso dark:text-[#F5EDE2]">
          Booking Requests
        </h1>

        <p className="mt-1.5 text-sm text-[#89786B] dark:text-[#BDAA98]">
          Review customer bookings and manage your requests.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-400/20 dark:bg-red-400/10 dark:text-red-300"
        >
          {error}
        </div>
      )}

      {!error && bookings.length === 0 && (
        <div className="flex flex-1 items-center justify-center py-7 lg:py-12">
          <EmptyState
            title="No booking requests yet"
            description="When customers book one of your wedding services, their requests will appear here. Keep your services updated to attract more customers."
            eyebrow="All caught up"
            icon={CalendarHeart}
           
          />
        </div>
      )}

      {!error && bookings.length > 0 && (
     
        <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-5 lg:grid-cols-2">
          {bookings.map((booking, index) => (
            <VendorBookingAnimation key={booking._id} index={index}>
              <VendorBookingCard
                booking={booking}
                onUpdateStatus={handleUpdateBookingStatus}
                isUpdating={updatingBookingId === booking._id}
              />
            </VendorBookingAnimation>
          ))}
        </div> 
      )}
    </section>
  );
};

export default VendorBookingRequests;
