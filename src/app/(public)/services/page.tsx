

import { Suspense } from "react";

import Loading from "@/app/loading";

import { createPageMetadata } from "@/lib/pageMetadata";

import BrowseServices from "@/features/services/components/browse/BrowseServices";

export const metadata = createPageMetadata({

  title: "Wedding Services",
  description:
    "Explore venues, photographers, caterers, and other wedding services from trusted vendors on WedPlan.",
  path: "/services",
  
});




const BrowseAllServices = () => {

  return (
    <Suspense fallback={<Loading />}>
      <BrowseServices />
    </Suspense>

  );
};

export default BrowseAllServices;
