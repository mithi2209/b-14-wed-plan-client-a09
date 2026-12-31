


"use client";

import Loading from "@/app/loading";
import { EmptyState } from "@/components/shared/EmptyState";
import ErrorMessage from "@/components/shared/ErrorMessage";

import BookingMessage from "./BookingMessage";
import BookingOverview from "./BookingOverview";
import BookingNavigation from "./BookingNavigation";
import BookingServiceInfo from "./BookingServiceInfo";
import BookingDetailsGrid from "./BookingDetailsGrid";
import useBookingDetails from "@/features/customer/hooks/useBookingDetails";
import BookingDetailsAnimation from "./animations/BookingDetailsAnimation";

interface CustomerBookingDetailsProps {
  bookingId: string;
}

const CustomerBookingDetails = ({
  bookingId,
}: CustomerBookingDetailsProps) => {
  const { booking, loading, error } = useBookingDetails(bookingId);

  if (loading) return <Loading />;

  if (error) {
    return (
      <ErrorMessage
        title="Unable to Load Booking"
        message={error}
        retryLabel="Try Again"
        onRetry={() => window.location.reload()}
      />
    );
  }

  if (!booking) return <EmptyState />;

  return (
    <section className="mx-auto w-full container space-y-7 pb-12 sm:space-y-9 px-2 py-8 md:px-6 lg:px-8">
      <BookingNavigation />

      <BookingOverview booking={booking} />

      <BookingServiceInfo booking={booking} />

      <BookingDetailsGrid booking={booking} />

      <BookingDetailsAnimation delay={0.3}>
        <BookingMessage booking={booking} />
      </BookingDetailsAnimation>
    </section>
  );
};

export default CustomerBookingDetails;
