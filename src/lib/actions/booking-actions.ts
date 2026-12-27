
import getClientJwtToken from "@/lib/jwtTokens/clientJwt-token";

import type {
  BookingStatus,
  CreateBookingData,
  IBooking,
} from "@/types/bookingTypes";

// Backend API URL
const API_BASE_URL = process.env.NEXT_PUBLIC_BASE_API_URL;
const BOOKING_API_URL = `${API_BASE_URL}/api/bookings`;

// Common API response structure
interface BookingResponse {
  success: boolean;
  message?: string;
}

// Get JWT token and prepare request headers
const getBookingHeaders = async () => {
  const token = await getClientJwtToken();

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
};


// 1. Customer creates a booking request
export const createBooking = async (
  bookingData: CreateBookingData
): Promise<BookingResponse & { bookingId?: string }> => {

  const headers = await getBookingHeaders();

  const response = await fetch(BOOKING_API_URL, {
    method: "POST",
    headers,
    body: JSON.stringify(bookingData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create booking.");
  }

  return data;
};


// 2. Customer gets all their bookings
export const getMyBookings = async (): Promise<IBooking[]> => {

  const headers = await getBookingHeaders();

  const response = await fetch(
    `${BOOKING_API_URL}/my-bookings`,
    {
      method: "GET",
      headers,
      cache: "no-store",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch bookings.");
  }

  return data.bookings;
};


// 3. Customer gets one booking by ID
export const getBookingById = async (
  bookingId: string
): Promise<IBooking> => {

  const headers = await getBookingHeaders();

  const response = await fetch(
    `${BOOKING_API_URL}/${bookingId}`,
    {
      method: "GET",
      headers,
      cache: "no-store",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch booking details.");
  }

  return data.booking;
};


// 4. Customer cancels a pending booking
export const cancelBooking = async (
  bookingId: string
): Promise<BookingResponse> => {

  const headers = await getBookingHeaders();

  const response = await fetch(
    `${BOOKING_API_URL}/${bookingId}/cancel`,
    {
      method: "PATCH",
      headers,
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to cancel booking.");
  }

  return data;
};


// 5. Vendor gets booking requests
export const getVendorBookingRequests = async (): Promise<IBooking[]> => {

  const headers = await getBookingHeaders();

  const response = await fetch(
    `${BOOKING_API_URL}/vendor-requests`,
    {
      method: "GET",
      headers,
      cache: "no-store",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to fetch booking requests."
    );
  }

  return data.bookings;
};


// 6. Vendor accepts or rejects a booking request
export const updateBookingStatus = async (
  bookingId: string,
  status: "accepted" | "rejected"
): Promise<BookingResponse> => {

  const headers = await getBookingHeaders();

  const response = await fetch(
    `${BOOKING_API_URL}/${bookingId}/status`,
    {
      method: "PATCH",
      headers,
      body: JSON.stringify({ status }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to update booking status."
    );
  }

  return data;
};
