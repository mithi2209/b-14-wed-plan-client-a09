



"use client";

import { useCallback, useEffect, useState } from "react";

import { getMyServiceById } from "@/lib/actions/vendor-actions";
import type { IVendorService } from "@/types/service";

const useEditVendorService = (serviceId: string) => {

  const [service, setService] = useState<IVendorService | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchService = useCallback(async () => {

    try {
        
      setLoading(true);
      setError("");

      const data = await getMyServiceById(serviceId);

      setService(data);
    } catch (error) {
      console.error("Failed to fetch service:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Failed to load service."
      );
    } finally {
      setLoading(false);
    }
  }, [serviceId]);

  useEffect(() => {
    if (serviceId) {
      fetchService();
    } else {
      setError("Invalid service ID.");
      setLoading(false);
    }
  }, [serviceId, fetchService]);

  return {
    service,
    loading,
    error,
    refetch: fetchService,
  };
};

export default useEditVendorService;
