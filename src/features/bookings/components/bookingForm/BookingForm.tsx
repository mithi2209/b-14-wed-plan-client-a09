
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight,CalendarDays,MapPin,MessageSquareText,
  RotateCcw,
  LoaderCircle,
} from "lucide-react";

import useBookingForm from "../../hooks/useBookingForm";
import BookingFormAnimation from "./BookingFormAnimation";

interface BookingFormProps {
  serviceId: string;
}

const BookingForm = ({ serviceId }: BookingFormProps) => {
  
  const shouldReduceMotion = useReducedMotion();

  const {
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
  } = useBookingForm(serviceId);

  const formVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
        staggerChildren: 0.12,
        delayChildren: 0.15,
      },
    },
  };

  const fieldVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut" as const,
      },
    },
  };

  const inputStyles =
    "w-full rounded-xl border border-[#E8DCCB] bg-[#FAF6EF] px-4 py-3.5 text-sm text-[#382820] outline-none transition-all duration-200 placeholder:text-[#A88C75] focus:border-[#B99A75] focus:ring-2 focus:ring-[#B99A75]/20 dark:border-[#514033] dark:bg-[#211912] dark:text-[#FAF6EF] dark:placeholder:text-[#A88C75] dark:focus:border-[#B99A75]";

  const labelStyles =
    "mb-2 block text-sm font-medium text-[#382820] dark:text-[#E8DCCB]";

  return (
    <section className="w-full bg-ivory px-4 py-8 dark:bg-dark-espresso sm:px-6 sm:py-12">
      <div className="mx-auto max-w-7xl ">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
          {/* Animated visual panel */}
          <BookingFormAnimation />

          {/* Form panel */}
          <motion.div
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
            variants={formVariants}
            className="rounded-2xl border border-beige bg-white p-6 dark:border-[#514033] dark:bg-[#30241C] sm:p-8 lg:p-10"
          >
            {/* Form heading */}
            <motion.div variants={fieldVariants} className="mb-8">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-soft-mocha">
                Booking request
              </span>

              <h1 className="mt-3 font-heading text-3xl text-espresso dark:text-ivory sm:text-4xl">
                Your event details
              </h1>

              <p className="mt-3 max-w-md text-sm leading-6 text-mocha dark:text-[#C8B29E]">
                Share a few details about your upcoming event so we can get your
                booking request started.
              </p>
            </motion.div>

            {/* Booking form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Event date */}
              <motion.div variants={fieldVariants}>
                <label htmlFor="eventDate" className={labelStyles}>
                  <span className="flex items-center gap-2">
                    <CalendarDays size={16} className="text-soft-mocha" />
                    Event Date
                  </span>
                </label>

                <input
                  id="eventDate"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  required
                  className={inputStyles}
                />
              </motion.div>

              {/* Event location */}
              <motion.div variants={fieldVariants}>
                <label htmlFor="eventLocation" className={labelStyles}>
                  <span className="flex items-center gap-2">
                    <MapPin size={16} className="text-soft-mocha" />
                    Event Location
                  </span>
                </label>

                <input
                  id="eventLocation"
                  type="text"
                  value={eventLocation}
                  onChange={(e) => setEventLocation(e.target.value)}
                  placeholder="Enter your event location"
                  required
                  className={inputStyles}
                />
              </motion.div>

              {/* Customer message */}
              <motion.div variants={fieldVariants}>
                <label htmlFor="customerMessage" className={labelStyles}>
                  <span className="flex items-center gap-2">
                    <MessageSquareText size={16} className="text-soft-mocha" />
                    Additional Details
                  </span>
                </label>

                <textarea
                  id="customerMessage"
                  value={customerMessage}
                  onChange={(e) => setCustomerMessage(e.target.value)}
                  placeholder="Tell us more about your event, requirements, or preferences..."
                  rows={5}
                  className={`${inputStyles} resize-none`}
                />
              </motion.div>

              {/* Error message */}
              {error && (
                <p
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400"
                >
                  {error}
                </p>
              )}

              {/* Booking actions */}
              <motion.div variants={fieldVariants} className="space-y-4 pt-2">
                <div className="flex flex-col-reverse gap-3 sm:flex-row">
                  {/* Clear Form */}
                  <motion.button
                    type="button"
                    onClick={handleReset}
                    disabled={isSubmitting}
                    whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                    className="group inline-flex min-h-13.5 items-center justify-center gap-2.5 rounded-xl border border-beige bg-transparent px-6 py-3.5 text-sm font-semibold text-mocha transition-all duration-300 hover:border-antique-gold hover:bg-beige/40 disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#514033] dark:text-[#D5B995] dark:hover:border-antique-gold dark:hover:bg-[#49372B]"
                  >
                    <RotateCcw
                      size={16}
                      className="transition-transform duration-300 group-hover:-rotate-45"
                    />
                    Clear Form
                  </motion.button>

                  {/* Submit Booking */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                    className="group relative inline-flex min-h-13.5 flex-1 items-center justify-center gap-3 overflow-hidden rounded-xl bg-espresso px-6 py-3.5 text-sm font-semibold text-ivory shadow-sm transition-all duration-300 hover:bg-mocha hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60 dark:bg-antique-gold dark:text-dark-espresso dark:hover:bg-[#D5B995]"
                  >
                    {isSubmitting ? (
                      <>
                        <LoaderCircle size={18} className="animate-spin" />
                        Submitting Request...
                      </>
                    ) : (
                      <>
                        Submit Booking Request
                        <ArrowRight
                          size={18}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </>
                    )}
                  </motion.button>
                </div>

                <p className="text-center text-xs leading-5 text-soft-mocha">
                  Your booking request will be sent for review.
                </p>
              </motion.div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
