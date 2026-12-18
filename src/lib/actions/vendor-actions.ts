

import getClientJwtToken from "@/lib/jwtTokens/clientJwt-token";

import type {CreateServiceData,
  CreateServiceResponse,
  IVendorService,
  MyServicesResponse,
  UpdateServiceResponse,
} from "@/types/service";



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
      cache: "no-store",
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


// Get allservices submitted by the logged-in vendor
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
        cache: "no-store",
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




// update one service by ID after editing
export const updateService = async (
    serviceId: string,
    serviceData: CreateServiceData
  ): Promise<UpdateServiceResponse> => {

  try {

    // Step 1: Get the JWT token
    const token = await getClientJwtToken();

    // Step 2: Send updated information to the backend
    const response = await fetch(
      `${API_BASE_URL}/api/services/${serviceId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
        body: JSON.stringify(serviceData),
      }
    );

    // Step 3: Read the backend response
    const data: UpdateServiceResponse = await response.json();

    // Step 4: Check whether the update was successful
    if (!response.ok || !data.success) {
      throw new Error(data.message || "Failed to update service.");
    }

    return data;
  } 
  catch (error) {
    console.error("Error updating service:", error);
    throw error;
  }
};



// Get one service by ID for editing
export const getMyServiceById = async (
    serviceId: string
  ): Promise<IVendorService> => {

  // Get the logged-in vendor's JWT token
  const token = await getClientJwtToken();

  const response = await fetch(
    `${API_BASE_URL}/api/services/my-services/${serviceId}`,
    {
      method: "GET",
      headers: {
        Authorization:`Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  const data = await response.json();


  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch service.");
  }

  return data.service;
};




// Delete a vendor's service
export const deleteService = async (
  serviceId: string
): Promise<{ success: boolean; message: string }> => {

  try {

    // Get the logged-in vendor's JWT token
    const token = await getClientJwtToken();

    // Send DELETE request to the backend
    const response = await fetch(
      `${API_BASE_URL}/api/services/${serviceId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      }
    );

    const data = await response.json();

    // Check whether the request was successful
    if (!response.ok || !data.success) {
      throw new Error(data.message || "Failed to delete service.");
    }

    return data;

  } 
  catch (error) {
    console.error("Error deleting service:", error);
    throw error;
  }
};


// Update service availability
export const updateServiceAvailability = async (
    serviceId: string,
    isActive: boolean
  ) => {
    
  const token = await getClientJwtToken();

  const response = await fetch(
    `${API_BASE_URL}/api/services/${serviceId}/availability`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ isActive }),
    }
  );

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to update availability.");
  }

  return data;
};

