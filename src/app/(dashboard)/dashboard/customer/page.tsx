import { createPageMetadata } from "@/lib/pageMetadata";

export const metadata = createPageMetadata({
  title: "Customer Dashboard",
  description: "Overview of your wedding plans, bookings, and saved services.",
  path: "/dashboard/customer",
  noIndex: true,
});

const CustomerDashboardPage = () => {
  return <div />;
};

export default CustomerDashboardPage;
