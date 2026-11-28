import { createPageMetadata } from "@/lib/pageMetadata";

export const metadata = createPageMetadata({
  title: "Booking Requests",
  description:
    "Review and respond to booking requests from couples on WedPlan.",
  path: "/dashboard/vendor/booking-requests",
  noIndex: true,
});

const ManageBookingRequest = () => {
  return <div />;
};

export default ManageBookingRequest;
