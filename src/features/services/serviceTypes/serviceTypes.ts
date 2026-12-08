import type { LucideIcon } from "lucide-react";

export interface IService {
  _id: string;
  serviceName: string;
  category: string;
  image: string;
  price: number;
  priceType: string;
  location: string;
  description: string;
  status: string;
  isActive: boolean;
  createdAt?: string;
  vendorId: string;
  vendor: {
    name: string;
    image?: string;
  } | null;
}

export interface ServiceCardProps {
  service: IService;
}

export type ServiceSearchProps = {
  search: string;
  setSearch: (value: string) => void;
};

export type FilterSelectProps = {
  id: string;
  name: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
  icon: LucideIcon;
};

export type ServiceFiltersProps = {
  category: string;
  setCategory: (value: string) => void;
  location: string;
  setLocation: (value: string) => void;
  categories?: readonly string[];
  locations?: readonly string[];
};

export type ServicesEmptyStateProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  icon?: LucideIcon;
  onRetry?: () => void;
  retryLabel?: string;
};

export type ServicesGridSkeletonProps = {
  count?: number;
};

export type ActiveServiceFilter = {
  key: "search" | "category" | "location";
  label: string;
  clear: () => void;
};

export type UseServiceFiltersResult = {
  search: string;
  setSearch: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
  location: string;
  setLocation: (value: string) => void;
  categories: string[];
  locations: string[];
  filteredServices: IService[];
  activeFilters: ActiveServiceFilter[];
  clearFilters: () => void;
};

export type UseServicesResult = {
  services: IService[];
  loading: boolean;
  error: string;
  refetch: () => Promise<void>;
};

export type ServicesToolbarProps = {
  search: string;
  setSearch: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
  location: string;
  setLocation: (value: string) => void;
  categories: readonly string[];
  locations: readonly string[];
};

export type ServicesResultsProps = {
  totalCount: number;
  filteredServices: IService[];
  activeFilters: ActiveServiceFilter[];
  onClearFilters: () => void;
};
