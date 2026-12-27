


import { createPageMetadata } from "@/lib/pageMetadata";

import ServiceDetails from "@/features/services/components/details/ServiceDetails";


export const metadata = createPageMetadata({
  title: "Service Details",
  description:
    "View wedding service details and booking information on WedPlan.",
  noIndex: true,
});




interface ServiceDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

const ServiceDetailsPage = async ({
  params,
}: ServiceDetailsPageProps) => {
  const { id } = await params;

  return (
    <div>
      <ServiceDetails id={id} />
    </div>
  );
};

export default ServiceDetailsPage;
