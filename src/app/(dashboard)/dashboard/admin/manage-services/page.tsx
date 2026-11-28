import { createPageMetadata } from "@/lib/pageMetadata";

export const metadata = createPageMetadata({
  title: "Manage Services",
  description: "Review and manage every wedding service listed on WedPlan.",
  path: "/dashboard/admin/manage-services",
  noIndex: true,
});

const ManageAllServicesPage = () => {
  return <div />;
};

export default ManageAllServicesPage;
