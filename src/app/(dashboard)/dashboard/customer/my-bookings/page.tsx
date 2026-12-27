

import { createPageMetadata } from "@/lib/pageMetadata";

import MyBookings from "@/features/customer/components/my-bookings/MyBookings";

export const metadata = createPageMetadata({
  title: "My Bookings",
  description:
    "View and manage all of your wedding service bookings on WedPlan.",
  path: "/dashboard/customer/my-bookings",
  noIndex: true,
});

const CustomerBookingsPage = () => {

  return (
    <main className="mx-auto w-full container px-2 py-8 sm:px-3 lg:px-8">
      <MyBookings />
    </main>
  );
};

export default CustomerBookingsPage;
