import { createPageMetadata } from "@/lib/pageMetadata";

export const metadata = createPageMetadata({
  title: "Admin Dashboard",
  description:
    "Manage WedPlan users, services, and transactions from the admin dashboard.",
  path: "/dashboard/admin",
  noIndex: true,
});

const AdminDashboardPage = () => {
  return <div />;
};

export default AdminDashboardPage;
