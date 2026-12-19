


import { createPageMetadata } from "@/lib/pageMetadata";

import ServiceDetails from "@/features/services/components/details/ServiceDetails";


export const metadata = createPageMetadata({
  title: "Service Details",
  description:
    "View wedding service details and booking information on WedPlan.",
  noIndex: true,
});




const ServiceDetailsPage = () => {

  return (
   
      <div>
          <ServiceDetails/> 
      </div>
 

  );
};

export default ServiceDetailsPage;
