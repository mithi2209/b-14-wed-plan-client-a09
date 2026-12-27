
"use client";
import { toast } from "sonner";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import { createBooking } from "@/lib/actions/booking-actions";
import type { CreateBookingData } from "@/types/bookingTypes";

const useBookingForm = (serviceId: string) => {

  const router = useRouter();

  // Booking form fields
  const [eventDate, setEventDate] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  const [customerMessage, setCustomerMessage] = useState("");

  // Form states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Submit booking request
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setIsSubmitting(true);

    try {
      const bookingData: CreateBookingData = {
        serviceId,
        eventDate,
        eventLocation,
        customerMessage,
      };

      const result = await createBooking(bookingData);

      if (result.success) {
        toast.success("Booking request submitted successfully!");
        router.push("/dashboard/customer/my-bookings");
      }
    } 
   catch (error) {
    const errorMessage =
      error instanceof Error
        ? error.message
        : "Something went wrong. Please try again.";

    setError(errorMessage);
    toast.error(errorMessage);
  } 
    finally {
      setIsSubmitting(false);
    }
  };

  // Clear booking form
  const handleReset = () => {
    setEventDate("");
    setEventLocation("");
    setCustomerMessage("");
    setError("");
  };

  return {
    eventDate,
    setEventDate,
    eventLocation,
    setEventLocation,
    customerMessage,
    setCustomerMessage,
    isSubmitting,
    error,
    handleSubmit,
    handleReset,
  };
};

export default useBookingForm;
