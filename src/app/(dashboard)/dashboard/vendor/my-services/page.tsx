
import VendorServices from "@/features/vendor/components/my-services/VendorServices";


import { createPageMetadata } from "@/lib/pageMetadata";

export const metadata = createPageMetadata({
  title: "My Services",
  description: "Manage the wedding services you offer on WedPlan.",
  path: "/dashboard/vendor/my-services",
  noIndex: true,
});

const VendorMyServicesPage = () => {

   return <VendorServices/>;
};

export default VendorMyServicesPage;
