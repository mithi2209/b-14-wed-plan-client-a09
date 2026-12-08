
"use client";

import ServiceCard from "./ServiceCard";
import { useEffect, useState } from "react";
import BrowseServicesHeader from "./BrowseServicesHeader";
import { getServices } from "@/lib/actions/service-actions";
import type { IService } from "../../serviceTypes/serviceTypes";


const BrowseServices = () => {
  const [services, setServices] = useState<IService[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getServices();
        setServices(data);
      } catch (error) {
        console.error(error);
        setError("Failed to load services. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  // Loading State
  if (loading) {
    return (
      <div className="py-20 text-center">
        <p className="text-gray-500">Loading services...</p>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="py-20 text-center">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  // Empty State
  if (services.length === 0) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-xl font-semibold">
          No services available yet!
        </h2>
        <p className="mt-2 text-gray-500">
          Please check back later.
        </p>
      </div>
    );
  }

  return (
  //   <section className="py-10 sm:py-12 lg:py-16">

  //  <main>
  //    {/* //  className="container mx-auto px-4" */}

  //     <BrowseServicesHeader />

  //     {/* Services Grid */}
      
  //     <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

  //       {services.map((service) => (
  //         <ServiceCard
  //           key={service._id}
  //           service={service}
  //         />
  //       ))}
  //     </div>

  //   </main>

  // </section>

  <section >

    <main>
        <BrowseServicesHeader/>
    </main>

    <div className="mx-auto w-full container px-4 pb-12 py-0 lg:pb-20 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {services.map((service) => (
          <ServiceCard key={service._id} service={service} />
        ))}
      </div>
    </div>
  </section>


  );
};

export default BrowseServices;
