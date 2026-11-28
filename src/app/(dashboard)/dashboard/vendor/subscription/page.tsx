import { createPageMetadata } from "@/lib/pageMetadata";

export const metadata = createPageMetadata({
  title: "Subscription",
  description: "Manage your WedPlan vendor subscription and billing details.",
  path: "/dashboard/vendor/subscription",
  noIndex: true,
});

const VendorSubscription = () => {
  return <div />;
};

export default VendorSubscription;
