
"use client";

import { useEffect, useState } from "react";

import type { IBrowseService } from "../serviceTypes/serviceTypes";
import { getServiceById } from "@/lib/actions/service-actions";


const useServiceDetails = (id: string) => {

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [service, setService] = useState<IBrowseService | null>(null);

  useEffect(() => {

    const fetchService = async () => {

      try {
        setLoading(true);
        setError("");

        const data = await getServiceById(id);

        setService(data);
      } 
      catch (error) {
        console.error("Error fetching service:", error);

        setError("Unable to load service details.");
        setService(null);
      } 
      finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchService();
    }
  }, [id]);

  return {
    service,
    loading,
    error,
  };
};

export default useServiceDetails;
