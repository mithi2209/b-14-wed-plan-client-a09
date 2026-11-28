import { createPageMetadata } from "@/lib/pageMetadata";

export const metadata = createPageMetadata({
  title: "Transactions",
  description: "Track payments and transactions across WedPlan.",
  path: "/dashboard/admin/transactions",
  noIndex: true,
});

const ViewTransactionsPage = () => {
  return <div />;
};

export default ViewTransactionsPage;
