
"use client";

import { useState } from "react";

import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";


import type {
  IService,
  ActiveServiceFilter,
  UseServiceFiltersResult,
} from "../serviceTypes/serviceTypes";




const useServiceFilters = (

    services: IService[],
    ): UseServiceFiltersResult => {


    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    // Read filter values from the URL
    const search = searchParams.get("search") ?? "";

    const category = searchParams.get("category") ?? "";

    const location = searchParams.get("location") ?? "";
    

   // Update a URL parameter
  const updateFilter = (key: string, value: string) => {

    const params = new URLSearchParams(searchParams.toString());

    if (value.trim()) {
      params.set(key, value.trim());
    } 
    else {
      params.delete(key);
    }

    const queryString = params.toString();

    router.replace(
      queryString
       ? `${pathname}?${queryString}`
       : pathname,
      { scroll: false },
    );
  };


    // Functions used by the search and filter components
    
    const setSearch = (value: string) => {
      updateFilter("search", value);
    };

    const setCategory = (value: string) => {
        updateFilter("category", value);
    };

    const setLocation = (value: string) => {
        updateFilter("location", value);
    };

  // Get  unique categories from the services.
  const categories = Array.from(
    new Set(
      services
        .map((service) => service.category)
        .filter((category) => category.trim() !== ""),
    ),
  ).sort();



  // Get  unique locations from the services.
  const locations = Array.from(
    new Set(
      services
        .map((service) => service.location)
        .filter((location) => location.trim() !== ""),
    ),
  ).sort();


  // Apply search and filters together
  const filteredServices = services.filter((service) => {

    const matchesSearch = service.serviceName
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesCategory =
      category === "" ||
      service.category.toLowerCase() === category.toLowerCase();

    const matchesLocation =
      location === "" ||
      service.location.toLowerCase() === location.toLowerCase();

    return matchesSearch && matchesCategory && matchesLocation;
  });

  // Create a list of currently active filters.
  const activeFilters: ActiveServiceFilter[] = [];

  if (search.trim() !== "") {
        activeFilters.push({
            key: "search",
            label: `Search: ${search.trim()}`,
            clear: () => setSearch(""),
        });
    }

  if (category !== "") {
        activeFilters.push({
            key: "category",
            label: `Category: ${category}`,
            clear: () => setCategory(""),
        });
    }

  if (location !== "") {
        activeFilters.push({
            key: "location",
            label: `Location: ${location}`,
            clear: () => setLocation(""),

        });
    }

    // Clear search and all filters together.
    const clearFilters = () => {
        const params = new URLSearchParams(searchParams.toString());

        params.delete("search");
        params.delete("category");
        params.delete("location");

        const queryString = params.toString();

        router.replace(
        queryString ? `${pathname}?${queryString}` : pathname,
        { scroll: false },
        );
    };

  return {
    search,
    setSearch,
    category,
    setCategory,
    location,
    setLocation,
    categories,
    locations,
    filteredServices,
    activeFilters,
    clearFilters,
  };
};

export default useServiceFilters;
