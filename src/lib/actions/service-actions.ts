// --Next.js Server Actions for frontend-triggered operations---# Service fetching and CRUD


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
    const response = await fetch(`${API_BASE_URL}/api/services/${id}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch service details");
    }

    const data = await response.json();

    return data.service;
  } 
  catch (error) {
    console.error("Error fetching service details:", error);
    throw error;
  }
};
