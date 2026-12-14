

import getClientJwtToken from "@/lib/jwtTokens/clientJwt-token";

import { CreateServiceData, CreateServiceResponse, IVendorService, MyServicesResponse } from "@/types/service";

// Vendor operations
const API_BASE_URL=process.env.NEXT_PUBLIC_BASE_API_URL;



// Create a new service
export const createService = async (
    serviceData: CreateServiceData
  ): Promise<CreateServiceResponse> => {

  try {

    // Step 1: Get the JWT token
    const token = await getClientJwtToken();

    // Step 2: Send service information to the backend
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


// Get all services submitted by the logged-in vendor
export const getMyServices = async (): Promise<IVendorService[]> => {

  try {

    // Step 1: Get the JWT token
    const token = await getClientJwtToken();

    // Step 2: Request the vendor's services
    const response = await fetch(
      `${API_BASE_URL}/api/services/my-services`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    // Step 3: Read the backend response
    const data: MyServicesResponse = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Failed to fetch your services.");
    }

    // Step 4: Return the services
    return data.services;

  } 
  catch (error) {

    console.error("Error fetching vendor services:", error);
    throw error;

  }

};
