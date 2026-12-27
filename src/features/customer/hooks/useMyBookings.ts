
"use client";

import { useCallback, useEffect, useState } from "react";

import {getMyBookings,cancelBooking,
} from "@/lib/actions/booking-actions";

import type { IBooking } from "@/types/bookingTypes";

const useMyBookings = () => {
  // Store the customer's bookings
  const [bookings, setBookings] = useState<IBooking[]>([]);

  // Track loading state
  const [loading, setLoading] = useState(true);

  // Store error messages
  const [error, setError] = useState("");

  // Track which booking is being cancelled
  const [cancellingBookingId, setCancellingBookingId] = useState<
    string | null
  >(null);

  // Fetch the customer's bookings
  const fetchMyBookings = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getMyBookings();

      setBookings(data);
    } catch (error) {
      console.error("Error fetching customer bookings:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Failed to load your bookings."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch bookings when the hook is first used
  useEffect(() => {
    fetchMyBookings();
  }, [fetchMyBookings]);

  // Cancel a pending booking
  const handleCancelBooking = async (bookingId: string) => {
    try {
      setError("");
      setCancellingBookingId(bookingId);

      await cancelBooking(bookingId);

      // Refresh the booking list after cancellation
      await fetchMyBookings();
    } catch (error) {
      console.error("Error cancelling booking:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Failed to cancel booking."
      );
    } finally {
      setCancellingBookingId(null);
    }
  };

  return {
    bookings,
    loading,
    error,
    cancellingBookingId,
    fetchMyBookings,
    handleCancelBooking,
  };
};

export default useMyBookings;
