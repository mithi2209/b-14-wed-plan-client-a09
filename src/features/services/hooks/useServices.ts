
"use client";

import { useEffect, useState } from "react";

import { getServices } from "@/lib/actions/service-actions";
import type {IBrowseService,UseServicesResult,} from "../serviceTypes/serviceTypes";


const useServices = (): UseServicesResult => {

  const [services, setServices] = useState<IBrowseService[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchServices = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getServices();
      setServices(data);
    } 
    catch (error) {
      console.error(error);
      setError("Failed to load services. Please try again.");
    } 
    finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  return {
    services,
    loading,
    error,
    refetch: fetchServices,
  };
};

export default useServices;
