

import { EmptyState } from "@/components/shared/EmptyState";
import { createPageMetadata } from "@/lib/pageMetadata";

export const metadata = createPageMetadata({
  title: "Wedding Inspiration",
  description:
    "Find ideas, themes, and planning inspiration for a celebration that feels uniquely yours.",
  path: "/inspiration",
});

const InspirationPage = () => {
  return (
    <div>
      <EmptyState />
    </div>
  );
};

export default InspirationPage;
