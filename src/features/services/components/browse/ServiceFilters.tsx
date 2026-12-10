
"use client";

import { ChevronDown, MapPin, SlidersHorizontal } from "lucide-react";

import type { ServiceFiltersProps } from "../../serviceTypes/serviceTypes";

const selectClass =
  "h-[50px] w-full appearance-none rounded-xl border border-[#E5D7C6] bg-white/80 pl-11 pr-10 text-sm text-espresso outline-none transition-all duration-300 hover:border-[#C7AD91] focus:border-antique-gold focus:ring-4 focus:ring-antique-gold/10 dark:border-[#514033] dark:bg-[#211912]/60 dark:text-[#F5EADF] dark:hover:border-[#8D7056] dark:focus:border-antique-gold";

const labelClass =
  "mb-2 block text-sm font-semibold text-espresso dark:text-[#F5EADF]";

const ServiceFilters = ({
  category,
  setCategory,
  location,
  setLocation,
  categories,
  locations,
}: ServiceFiltersProps) => {
  return (
    <>
      {/* Category Filter */}
      <div className="w-full">
        <label htmlFor="serviceCategoryFilter" className={labelClass}>
          Service Category
        </label>

        <div className="group relative">
          <SlidersHorizontal
            size={17}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-soft-mocha transition-colors group-focus-within:text-antique-gold"
          />

          <select
            id="serviceCategoryFilter"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            aria-label="Filter by category"
            className={selectClass}
          >
            <option value="">All Categories</option>

            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <ChevronDown
            size={16}
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-soft-mocha"
          />
        </div>
      </div>

      {/* Location Filter */}
      <div className="w-full">
        <label htmlFor="serviceLocationFilter" className={labelClass}>
          Location
        </label>

        <div className="group relative">
          <MapPin
            size={17}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-soft-mocha transition-colors group-focus-within:text-antique-gold"
          />

          <select
            id="serviceLocationFilter"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            aria-label="Filter by location"
            className={selectClass}
          >
            <option value="">All Locations</option>

            {locations.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <ChevronDown
            size={16}
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-soft-mocha"
          />
        </div>
      </div>
    </>
  );
};

export default ServiceFilters;
