
"use client";

import { Search, X } from "lucide-react";

import type { ServiceSearchProps } from "../../serviceTypes/serviceTypes";

const ServiceSearch = ({
  search,
  setSearch,
}: ServiceSearchProps) => {
  return (
    <div className="w-full">
      <label
        htmlFor="serviceSearch"
        className="mb-2 block text-sm font-semibold text-espresso dark:text-[#F5EADF]"
      >
        Search Services
      </label>

      <div className="group relative">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-mocha transition-colors group-focus-within:text-antique-gold"
        />

        <input
          id="serviceSearch"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search wedding services..."
          aria-label="Search services by name"
          className="h-12.5 w-full rounded-xl border border-[#E5D7C6] bg-white/80 pl-11 pr-12 text-sm text-espresso outline-none transition-all duration-300 placeholder:text-[#A99A8B] hover:border-[#C7AD91] focus:border-antique-gold focus:ring-4 focus:ring-antique-gold/10 dark:border-[#514033] dark:bg-dark-espresso/60 dark:text-[#F5EADF] dark:placeholder:text-soft-mocha dark:hover:border-[#8D7056] dark:focus:border-antique-gold"
        />

        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-soft-mocha transition-colors hover:bg-beige hover:text-espresso dark:hover:bg-[#49372B] dark:hover:text-white"
          >
            <X size={16} />
          </button>
        )}
      </div>
    </div>
  );
};

export default ServiceSearch;
