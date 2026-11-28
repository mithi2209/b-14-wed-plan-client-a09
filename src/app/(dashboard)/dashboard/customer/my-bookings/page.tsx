import { createPageMetadata } from "@/lib/pageMetadata";

export const metadata = createPageMetadata({
  title: "My Bookings",
  description:
    "View and manage all of your wedding service bookings on WedPlan.",
  path: "/dashboard/customer/my-bookings",
  noIndex: true,
});

const CustomerBookingsPage = () => {
  return <div />;
};

export default CustomerBookingsPage;
