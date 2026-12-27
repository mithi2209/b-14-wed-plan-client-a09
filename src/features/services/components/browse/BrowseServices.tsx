
"use client";

import { X } from "lucide-react";
import BrowseServiceCard from "../browseServiceCard/BrowseServiceCard";

import ServicesToolbar from "./ServicesToolbar";

import useServices from "../../hooks/useServices";
import ServicesEmptyState from "./ServicesEmptyState";
import ServicesGridSkeleton from "./ServicesGridSkeleton";
import BrowseServicesHeader from "./BrowseServicesHeader";

import useServiceFilters from "../../hooks/useServiceFilters";
import BrowseServicesBackground from './BrowseServicesBackground';


const BrowseServices = () => {

  const { services, loading, error, refetch } = useServices();

  const {search,setSearch,category,setCategory,location,setLocation,
    categories,
    locations,
    filteredServices,
    activeFilters,
    clearFilters,
  } = useServiceFilters(services);

  return (
<main className=" min-h-screen bg-ivory dark:bg-dark-espresso">
  <BrowseServicesHeader />

  <section className="relative isolate  overflow-hidden">
    <BrowseServicesBackground />

    <div className="relative z-10 mx-auto w-full container px-4 py-9 sm:px-6 lg:px-8 lg:py-18">

        {loading && <ServicesGridSkeleton />}

        {/* Error state */}
        {!loading && error && (
          <div className="flex min-h-[55vh] items-center justify-center py-10">
            <ServicesEmptyState
              title="Couldn't load services"
              description={error}
              onRetry={refetch}
              retryLabel="Try Again"
            />
          </div>
        )}
        {/* Services Loaded Successfully */}
        {!loading && !error && services.length > 0 && (
          <>
            {/* Search and Filter Container */}
            <div className="rounded-3xl border border-beige bg-linear-to-br from-ivory via-white to-[#F0E5D5] p-4 shadow-[0_8px_30px_rgba(56,40,32,0.04)] sm:p-5 dark:border-[#514033] dark:from-[#30241C] dark:via-[#30241C] dark:to-[#49372B]">

              {/* Heading */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-espresso dark:text-[#F5EADF]">
                    Find your perfect service
                  </p>

                  <p className="mt-1 text-xs text-[#8D7967] dark:text-[#BCA58E]">
                    Search and refine services for your special day.
                  </p>
                </div>

                {/* Clear All Button */}
                {activeFilters.length > 0 && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D9C4AA] px-3.5 py-2 text-xs font-semibold text-mocha transition-all duration-300 hover:border-antique-gold hover:bg-beige/60 hover:text-espresso dark:border-mocha dark:text-beige dark:hover:bg-[#49372B]"
                  >
                    <X size={14} />
                    Clear All
                  </button>
                )}
              </div>

              {/* Search and Filters */}
              <ServicesToolbar
                search={search}
                setSearch={setSearch}
                category={category}
                setCategory={setCategory}
                location={location}
                setLocation={setLocation}
                categories={categories}
                locations={locations}
              />

              {/* Active Filter Chips */}
              {activeFilters.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="mr-1 text-xs font-medium text-[#8D7967] dark:text-[#BCA58E]">
                    Active:
                  </span>

                  {activeFilters.map((filter) => (
                    <button
                      key={filter.key}
                      type="button"
                      onClick={filter.clear}
                      aria-label={`Remove ${filter.label}`}
                      className="inline-flex items-center gap-2 rounded-full border border-[#D9C4AA] bg-white/70 px-3 py-1.5 text-xs font-medium text-mocha transition-colors hover:border-antique-gold hover:bg-beige/60 dark:border-mocha dark:bg-dark-espresso/50 dark:text-beige dark:hover:bg-[#49372B]"
                    >
                      {filter.label}
                      <X size={13} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Results Count */}
            <div className="mb-7 mt-12 lg:mt-20 lg:mb-8">
              <p className="text-sm text-[#806B5A] dark:text-[#C2AD99]">
                Showing{" "}
                <span className="font-semibold text-espresso dark:text-[#F5EADF]">
                  {filteredServices.length}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-espresso dark:text-[#F5EADF]">
                  {services.length}
                </span>{" "}
                services
              </p>
            </div>

            {/* Filtered Service Cards */}
            {filteredServices.length > 0 ? (
              <div className="grid grid-cols-1 justify-center items-center gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mb-10">
                {filteredServices.map((service) => (
                  <BrowseServiceCard key={service._id} service={service} />
                ))}
              </div>
            ) : (
              <div className="flex min-h-[40vh] items-center justify-center py-10">
                <ServicesEmptyState
                  title="No matching services"
                  description="We couldn't find any services matching your search or filters. Try changing your selection."
                  onRetry={clearFilters}
                  retryLabel="Clear All Filters"
                />
              </div>
            )}
          </>
        )}

        {/* No Services in Database */}
        {!loading && !error && services.length === 0 && (
          <div className="flex min-h-[55vh] items-center justify-center py-10">
            <ServicesEmptyState
              title="No services available yet"
              description="There are no wedding services to explore right now. Please check back soon."
            />
          </div>
        )}
      </div>
    </section>
  </main>
  );
};

export default BrowseServices;
