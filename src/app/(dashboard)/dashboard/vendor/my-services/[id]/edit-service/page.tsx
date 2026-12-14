
import type { Metadata } from "next";

import EditService from "@/features/vendor/components/edit-service/EditService";

export const metadata: Metadata = {
  title: "Edit Service | WedPlan",
  description: "Update your wedding service details.",
};

const EditServicePage = () => {

    return (
    <div>
      <EditService />
    </div>
  );
 
};

export default EditServicePage;