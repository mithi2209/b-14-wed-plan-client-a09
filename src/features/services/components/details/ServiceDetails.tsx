
"use client";

import { useParams } from "next/navigation";

import useServiceDetails from "../../hooks/useServiceDetails";

const ServiceDetails = () => {
  // Get service ID from the URL
  const params = useParams<{ id: string }>();
  const id = params.id;

  // Fetch service details
  const { service, loading, error } = useServiceDetails(id);

  // Loading state
  if (loading) {
    return (
      <p className="p-10 text-center">
        Loading service details...
      </p>
    );
  }

  // Error state
  if (error) {
    return (
      <p className="p-10 text-center">
        {error}
      </p>
    );
  }

  // Service not found
  if (!service) {
    return (
      <p className="p-10 text-center">
        Service not found.
      </p>
    );
  }

  return (
    <main className="min-h-screen bg-ivory p-6 dark:bg-dark-espresso">

      <h1 className="text-3xl font-bold text-espresso dark:text-ivory">
        {service.serviceName}
      </h1>

      <p className="mt-3">{service.category}</p>

      <p className="mt-3">{service.location}</p>

      <p className="mt-3">
        BDT {new Intl.NumberFormat("en-BD").format(service.price)}
      </p>

      <p className="mt-5">{service.description}</p>

      <div className="mt-8">
        <h2 className="text-xl font-semibold">
          Vendor Information
        </h2>

        <p className="mt-2">
          {service.vendor?.name || "Wedding Professional"}
        </p>
      </div>

    </main>
  );
};

export default ServiceDetails;
