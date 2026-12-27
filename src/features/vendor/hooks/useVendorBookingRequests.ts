


"use client";

import { useCallback, useEffect, useState } from "react";

import { getVendorBookingRequests, updateBookingStatus,} from "@/lib/actions/booking-actions";


import type { IBooking } from "@/types/bookingTypes";

const useVendorBookingRequests = () => {
    
  // Store all booking requests belonging to the logged-in vendor
  const [bookings, setBookings] = useState<IBooking[]>([]);

  // Track whether booking requests are loading
  const [loading, setLoading] = useState(true);

  // Store API error messages
  const [error, setError] = useState("");

  // Track which booking is currently being updated
  const [updatingBookingId, setUpdatingBookingId] = useState<string | null>(
    null
  );

  // Fetch booking requests from the backend
  const fetchBookingRequests = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getVendorBookingRequests();

      setBookings(data);
    } catch (error) {
      console.error("Error fetching vendor booking requests:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Failed to load booking requests."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch booking requests when the hook is first used
  useEffect(() => {
    fetchBookingRequests();
  }, [fetchBookingRequests]);

  // Accept or reject a booking request
  const handleUpdateBookingStatus = async (
    bookingId: string,
    status: "accepted" | "rejected"
  ) => {
    try {
      setError("");
      setUpdatingBookingId(bookingId);

      await updateBookingStatus(bookingId, status);

      // Refresh the list to display the updated status
      await fetchBookingRequests();
    } catch (error) {
      console.error("Error updating booking status:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Failed to update booking status."
      );
    } finally {
      setUpdatingBookingId(null);
    }
  };

  return {
    bookings,
    loading,
    error,
    updatingBookingId,
    fetchBookingRequests,
    handleUpdateBookingStatus,
  };
};

export default useVendorBookingRequests;
