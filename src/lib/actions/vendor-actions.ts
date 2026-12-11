

import getClientJwtToken from "@/lib/jwtTokens/clientJwt-token";

// Vendor operations
const API_BASE_URL=process.env.NEXT_PUBLIC_BASE_API_URL;

// Service information sent to the backend
interface CreateServiceData {
  serviceName: string;
  category: string;
  price: number;
  location: string;
  description: string;
  images: string[];
}

// Response received from the backend
interface CreateServiceResponse {
  success: boolean;
  message: string;
  serviceId?: string;
}



// Create a new service
export const createService = async (
    serviceData: CreateServiceData
  ): Promise<CreateServiceResponse> => {

  try {

    // Step 1: Get the JWT token
    const token = await getClientJwtToken();

    // Step 2: Send the service data with the JWT

    const response = await fetch(`${API_BASE_URL}/api/services`, {

      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },

      body: JSON.stringify(serviceData),

    });

    // Step 3: Read the backend response
    const data: CreateServiceResponse = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Failed to create service.");
    }

    return data;
  } 
  catch (error) {
    console.error("Error creating service:", error);
    throw error;
  }
};