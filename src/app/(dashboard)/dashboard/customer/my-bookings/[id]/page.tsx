
import { createPageMetadata } from "@/lib/pageMetadata";

import CustomerBookingDetails from "@/features/customer/components/booking-details/CustomerBookingDetails";

export const metadata = createPageMetadata({
  title: "Booking Details",
  description: "View your wedding service booking details.",
  path: "/dashboard/customer/my-bookings",
  noIndex: true,
});

interface CustomerBookingDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

const CustomerBookingDetailsPage = async ({params,}: CustomerBookingDetailsPageProps) => {

  // Get the booking ID from the URL
  const { id } = await params;

  return (
    <main className="">
      <CustomerBookingDetails bookingId={id} />
    </main>
  );
};

export default CustomerBookingDetailsPage;
