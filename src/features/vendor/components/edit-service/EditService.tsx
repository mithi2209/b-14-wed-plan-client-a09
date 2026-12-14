


 
"use client";

import { useParams } from "next/navigation";

import ErrorState from "@/app/ErrorState";

import useEditVendorService from "@/features/vendor/hooks/useEditVendorService";

import EditServiceForm from "@/features/vendor/components/forms/EditServiceForm";


import Loading from "@/components/shared/Loading";
import ServicesEmptyState from "@/features/services/components/browse/ServicesEmptyState";


const EditService = () => {

  const params = useParams<{ id: string }>();
  const serviceId = params.id;

  const { service, loading, error, refetch } = useEditVendorService(serviceId);

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <ErrorState
        title="Couldn't load this service"
        message={error}
        onRetry={refetch}
      />
    );
  }

  if (!service) {
    return (
      <ServicesEmptyState/>
    );
  }

  return <EditServiceForm service={service} />;
};

export default EditService;
