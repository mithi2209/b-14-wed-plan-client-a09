import { createPageMetadata } from "@/lib/pageMetadata";

export const metadata = createPageMetadata({
  title: "Vendor Dashboard",
  description:
    "Overview of your services, booking requests, and subscription on WedPlan.",
  path: "/dashboard/vendor",
  noIndex: true,
});

const VendorDashboardPage = () => {
  return <div>vendor page</div>;
};

export default VendorDashboardPage;
