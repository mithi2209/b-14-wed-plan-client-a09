import { createPageMetadata } from "@/lib/pageMetadata";

export const metadata = createPageMetadata({
  title: "Manage Users",
  description: "View and manage couples and vendors using WedPlan.",
  path: "/dashboard/admin/manage-users",
  noIndex: true,
});

const ManageUsersPage = () => {
  return <div />;
};

export default ManageUsersPage;
