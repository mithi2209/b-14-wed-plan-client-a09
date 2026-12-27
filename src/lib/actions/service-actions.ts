// --Next.js Server Actions for frontend-triggered operations---# Service fetching and CRUD

import getClientJwtToken from "@/lib/jwtTokens/clientJwt-token";

import type { IBrowseService } from "@/features/services/serviceTypes/serviceTypes"




const API_BASE_URL = process.env.NEXT_PUBLIC_BASE_API_URL ;


export const getServices = async ():Promise<IBrowseService[]> => {

    try {

    const response = await fetch(`${API_BASE_URL}/api/services`, {

      cache: "no-store",

    });

    if (!response.ok) {
      throw new Error("Failed to fetch services");
    }

    const data = await response.json();

    console.log("services data " , data.services)

    return data.services;

  } 
  catch (error) {

    console.error("Error fetching services:", error);

    throw error;
  }

}



// service details by id


export const getServiceById = async (
  id: string,
): Promise<IBrowseService> => {

  try {
    
    // Step 1: Get the JWT from Better Auth
    const token = await getClientJwtToken();

    // Step 2: Send the request with the JWT
    const response = await fetch(`${API_BASE_URL}/api/services/${id}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    // Step 3: Check the response
    if (!response.ok) {
      const errorData = await response.json();

      console.error("Service API error:", {
        status: response.status,
        response: errorData,
        serviceId: id,
      });

      throw new Error(
        errorData.message || "Failed to fetch service details"
      );
    }

    // Step 4: Return the service data
    const data = await response.json();

    return data.service;
  }
  catch (error) {
    console.error("Error fetching service details:", error);
    throw error;
  }
};
