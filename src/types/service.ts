


export type ServiceStatus = "pending" | "approved" | "rejected";

export interface IVendorService {
  _id: string;
  serviceName: string;
  category: string;
  price: number;
  location: string;
  description: string;
  images: string[];
  status: ServiceStatus;
  isActive: boolean;
  createdAt: string;

  // Additional populated or presentation data
  image?: string;
  imageUrl?: string;
  priceType?: string;
  vendorId?: string;
  vendor?: {
    name: string;
    image?: string;
  } | null;
}

// Service information sent to the backend
export interface CreateServiceData {
  serviceName: string;
  category: string;
  price: number;
  location: string;
  description: string;
  images: string[];
}

// Response received after creating a service
export interface CreateServiceResponse {
  success: boolean;
  message: string;
  serviceId?: string;
}

// Response received when fetching vendor services
export interface MyServicesResponse {
  success: boolean;
  message: string;
  totalServices: number;
  services: IVendorService[];
}


// Response received after updating a service
export interface UpdateServiceResponse {
  success: boolean;
  message: string;
}