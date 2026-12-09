

"use client";

import ServiceSearch from "./ServiceSearch";
import ServiceFilters from "./ServiceFilters";

import type { ServicesToolbarProps } from "../../serviceTypes/serviceTypes";

const ServicesToolbar = ({
    search,
    setSearch,
    category,
    setCategory,
    location,
    setLocation,
    categories,
    locations,
    }: ServicesToolbarProps) => {

  return (

    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.7fr)_minmax(180px,1fr)_minmax(180px,1fr)]">
        
      <ServiceSearch
        search={search}
        setSearch={setSearch}
      />

      <ServiceFilters
        category={category}
        setCategory={setCategory}
        location={location}
        setLocation={setLocation}
        categories={categories}
        locations={locations}
      />
    </div>
  );
};

export default ServicesToolbar;
