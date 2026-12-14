

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import type { IVendorService } from "@/types/service";
import { updateServiceHandler } from "../components/vendorUtils/updateServiceHandler";

const useUpdateService = (service: IVendorService) => {

  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleUpdate = async (
    formData: FormData,
    imageFile: File | null
  ) => {

    try {

      setLoading(true);

      const result = await updateServiceHandler({
        service,
        formData,
        imageFile,
      });

      toast.success(result.message || "Service updated successfully!");

      router.push("/dashboard/vendor/my-services");
      router.refresh();

      return true;
    } 
    catch (error) {
      console.error("Update service error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update service."
      );

      return false;
    } 
    finally {
      setLoading(false);
    }
  };

  return {
    loading,
    handleUpdate,
  };
};

export default useUpdateService;
