
"use client";

import { Sparkles } from "lucide-react";

import ErrorState from "@/app/ErrorState";

import VendorServicesEmpty from "./VendorServicesEmpty";
import VendorServicesHeader from "./VendorServicesHeader";
import VendorServicesSkeleton from "./VendorServicesSkeleton";
import VendorServicesBackground from "./VendorServicesBackground";
import VendorServiceCard from "../vendorServiceCard/VendorServiceCard";

import useFetchVendorServices from "../../hooks/useFetchVendorServices";


const VendorServices = () => {

  const { services, loading, error, refetch } = useFetchVendorServices();
 
  return (

    <main className="relative isolate  overflow-hidden bg-ivory dark:bg-dark-espresso">

      {/* Background Animation */}
      <VendorServicesBackground />

      {/* Main Content */}
      <div className="container relative z-10 mx-auto w-full pb-6   ">
        <div className="">
          <VendorServicesHeader />
        </div>

        {loading && <VendorServicesSkeleton />}

        {!loading && error && (

          <div className="pt-10 md:pt-14 lg:pt-20">

              <ErrorState
                title="Couldn't load your services"
                message={error}
                onRetry={refetch}
              />

          </div>
        )}

        {!loading && !error && (

          <section
            className={
              services.length === 0
                ? "flex flex-1 items-center justify-center "
                : ""
            }
          >
            {services.length > 0 ? (
              <>
                {/* Section Heading */}
                <div className="flex flex-wrap items-center justify-between gap-3 sm:mb-6 mb-10 mt-12 md:mt-16  px-4 ">
                  <div>
                    <div className="mb-2 flex items-center gap-2">
                      <span className="h-px w-6 bg-antique-gold" />

                      <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-mocha sm:text-[10px] dark:text-[#C9AA87]">
                        Your Collection
                      </span>

                      <Sparkles size={12} className="text-antique-gold" />
                    </div>

                    <h2 className="font-heading text-2xl tracking-tight text-espresso sm:text-3xl dark:text-[#F5EADF]">
                      Your Service Listings
                    </h2>

                    <p className="mt-1.5 text-xs leading-5 text-[#8D7967] sm:text-sm dark:text-[#BCA58E]">
                      Manage and keep track of your wedding services.
                    </p>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-beige bg-white/70 px-3.5 py-2 text-xs font-semibold text-mocha backdrop-blur-sm sm:px-4 dark:border-[#514033] dark:bg-[#30241C]/80 dark:text-beige">
                    <span className="size-1.5 rounded-full bg-antique-gold" />

                    {services.length}{" "}        
                    {services.length === 1 ? "Listing" : "Listings"}
                  </span>
                </div>

                {/* Service Cards */}
                <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3 px-2 ">
                  {services.map((service) => (
                    <VendorServiceCard
                      key={service._id}
                      service={service}
                      href={`/dashboard/vendor/my-services/${service._id}/edit-service`}
                      onDeleted={refetch}
                    />
                  ))}
                </div>
            
              </>
            ) : (
              <div className="w-full mt-10 ">
                <VendorServicesEmpty />
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
};

export default VendorServices;
