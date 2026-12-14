
"use client";

import { toast } from "sonner";
import { useCallback, useEffect, useState } from "react";

import type { IVendorService } from "@/types/service";
import { getMyServices } from "@/lib/actions/vendor-actions";

const useFetchVendorServices = () => {
  
  const [services, setServices] = useState<IVendorService[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMyServices = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getMyServices();
      setServices(data);
    } 
    catch (error) {
      console.error("Failed to fetch vendor services:", error);

      setError("We couldn't load your services. Please try again.");
      toast.error("Failed to load your services.");
    } 
    finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMyServices();
  }, [fetchMyServices]);

  return {
    services,
    loading,
    error,
    refetch: fetchMyServices,
  };
};

export default useFetchVendorServices;
