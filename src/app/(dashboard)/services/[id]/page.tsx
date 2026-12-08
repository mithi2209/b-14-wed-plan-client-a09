import { createPageMetadata } from "@/lib/pageMetadata";

export const metadata = createPageMetadata({
  title: "Service Details",
  description:
    "View wedding service details and booking information on WedPlan.",
  noIndex: true,
});

const ServiceDetailsPage = () => {
  return <div>services DETAILS</div>;
};

export default ServiceDetailsPage;
