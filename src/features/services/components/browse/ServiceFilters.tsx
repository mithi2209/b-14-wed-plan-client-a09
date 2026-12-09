

"use client";

import { MapPin, SlidersHorizontal } from "lucide-react";

import type { ServiceFiltersProps } from "../../serviceTypes/serviceTypes";

const selectClass =
  "h-[54px] w-full appearance-none rounded-2xl border border-[#E5D7C6] bg-white/80 px-4 pr-10 text-sm text-[#594333] shadow-sm outline-none transition-all duration-300 hover:border-[#C7AD91] focus:border-[#B99A75] focus:ring-4 focus:ring-[#B99A75]/10 dark:border-[#514033] dark:bg-[#30241C] dark:text-[#F5EADF] dark:hover:border-[#8D7056] dark:focus:border-[#B99A75]";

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
      <div className="relative w-full">
        <SlidersHorizontal
          size={17}
          className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-soft-mocha"
        />

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          aria-label="Filter by category"
          className={`${selectClass} pl-11`}
        >
          <option value="">All Categories</option>

          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {/* Location Filter */}
      <div className="relative w-full">
        <MapPin
          size={17}
          className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-soft-mocha"
        />

        <select
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          aria-label="Filter by location"
          className={`${selectClass} pl-11`}
        >
          <option value="">All Locations</option>

          {locations.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
    </>
  );
};

export default ServiceFilters;
