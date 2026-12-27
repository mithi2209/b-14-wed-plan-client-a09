
import { createPageMetadata } from "@/lib/pageMetadata";

import VendorBookingRequests from "@/features/vendor/components/bookingRequestManage/VendorBookingRequests";



export const metadata = createPageMetadata({
  title: "Booking Requests",
  description:
    "Review and respond to booking requests from couples on WedPlan.",
  path: "/dashboard/vendor/booking-requests",
  noIndex: true,
});


const ManageBookingRequest = () => {

   return (

    <main>
      <VendorBookingRequests />
    </main>
    
  );
};

export default ManageBookingRequest;
