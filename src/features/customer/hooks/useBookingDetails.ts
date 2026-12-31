
"use client";

import { useEffect, useState } from "react";

import type { IBooking } from "@/types/bookingTypes";
import { getBookingById } from "@/lib/actions/booking-actions";



const useBookingDetails = (bookingId: string) => {

  const [booking, setBooking] = useState<IBooking | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookingDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getBookingById(bookingId);

        setBooking(data);
      } catch (error) {
        console.error("Error fetching booking details:", error);

        setError(
          error instanceof Error
            ? error.message
            : "Failed to load booking details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBookingDetails();
  }, [bookingId]);

  return {
    booking,
    loading,
    error,
  };
};

export default useBookingDetails;
