import { createPageMetadata } from "@/lib/pageMetadata";

export const metadata = createPageMetadata({
  title: "Add a Service",
  description:
    "Create a new wedding service listing for couples to discover on WedPlan.",
  path: "/dashboard/vendor/add-service",
  noIndex: true,
});

const AddNewService = () => {
  return <div />;
};

export default AddNewService;
