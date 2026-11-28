import { createPageMetadata } from "@/lib/pageMetadata";

export const metadata = createPageMetadata({
  title: "Dashboard",
  description: "Your WedPlan dashboard overview.",
  path: "/dashboard",
  noIndex: true,
});

const DashboardPage = () => {
  return <div />;
};

export default DashboardPage;
