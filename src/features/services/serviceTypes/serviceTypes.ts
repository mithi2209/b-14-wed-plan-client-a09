

import type { LucideIcon } from "lucide-react";


export interface IBrowseService {
  _id: string;
  serviceName: string;
  category: string;
  image: string;
  imageUrl?: string;
  images?: string[]; // Multiple service images
  price: number;
  priceType?: string;
  location: string;
  description: string;
  status: string;
  isActive: boolean;
  createdAt?: string;
  vendorId?: string;
  vendor?: {
    name: string;
    image?: string;
  } | null; 
}


// Service card
export interface ServiceCardProps {
  service: IBrowseService;
}


// Search
export type ServiceSearchProps = {
  search: string;
  setSearch: (value: string) => void;
};

// Filters
export type ServiceFiltersProps = {
  category: string;
  setCategory: (value: string) => void;
  location: string;
  setLocation: (value: string) => void;
  categories: string[];
  locations: string[];
};

// Empty state
export type ServicesEmptyStateProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  icon?: LucideIcon;
  onRetry?: () => void;
  retryLabel?: string;
};

// Loading skeleton
export type ServicesGridSkeletonProps = {
  count?: number;
};


// Active filter
export type ActiveServiceFilter = {
  key: "search" | "category" | "location";
  label: string;
  clear: () => void;
};


// Search and filter hook
export type UseServiceFiltersResult = {
  search: string;
  setSearch: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
  location: string;
  setLocation: (value: string) => void;
  categories: string[];
  locations: string[];
  filteredServices: IBrowseService[];
  activeFilters: ActiveServiceFilter[];
  clearFilters: () => void;
};

// Services fetching hook
export type UseServicesResult = {
  services: IBrowseService[];
  loading: boolean;
  error: string;
  refetch: () => Promise<void>;
};

// Toolbar
export type ServicesToolbarProps = {
  search: string;
  setSearch: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
  location: string;
  setLocation: (value: string) => void;
  categories: string[];
  locations: string[];
};

