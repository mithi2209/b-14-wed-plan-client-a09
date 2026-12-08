


import BrowseServices from "@/features/services/components/browse/BrowseServices";
import { createPageMetadata } from "@/lib/pageMetadata";

export const metadata = createPageMetadata({

  title: "Wedding Services",
  description:
    "Explore venues, photographers, caterers, and other wedding services from trusted vendors on WedPlan.",
  path: "/services",
  
});




const BrowseAllServices = () => {

  return (
  <div>
    <BrowseServices/>
  </div>

  );
};

export default BrowseAllServices;
