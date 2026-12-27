
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  CalendarDays,
  Heart,
  MapPin,
  Sparkles,
} from "lucide-react";

const BookingFormAnimation = () => {

  const shouldReduceMotion = useReducedMotion();

  const floatAnimation = (duration: number, delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          animate: { y: [0, -12, 0] },
          transition: {
            duration,
            delay,
            repeat: Infinity,
            ease: "easeInOut" as const,
          },
        };

  return (
    <div className="relative flex min-h-120 flex-col justify-between overflow-hidden rounded-2xl border border-beige bg-beige p-7 text-espresso transition-colors duration-300 dark:border-[#514033] dark:bg-[#30241C] dark:text-ivory sm:p-9 lg:min-h-full lg:p-10">

      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <motion.div
          {...(shouldReduceMotion
            ? {}
            : {
                animate: { rotate: 360 },
                transition: {
                  duration: 50,
                  repeat: Infinity,
                  ease: "linear" as const,
                },
              })}
          className="absolute -right-28 top-24 h-80 w-80 rounded-full border border-antique-gold/50 dark:border-antique-gold/35"
        />

        <motion.div
          {...(shouldReduceMotion
            ? {}
            : {
                animate: { rotate: -360 },
                transition: {
                  duration: 65,
                  repeat: Infinity,
                  ease: "linear" as const,
                },
              })}
          className="absolute -right-16 top-36 h-56 w-56 rounded-full border border-dashed border-soft-mocha/60 dark:border-antique-gold/40"
        />

        <div className="absolute bottom-16 left-0 h-52 w-52 rounded-full bg-antique-gold/20 blur-3xl dark:bg-antique-gold/10" />

      </div>

      {/* Main content */}
      <div className="relative z-10">

        <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-mocha dark:text-[#D5B995]">
          <Sparkles size={15} />
          WEDPLAN / BOOKING
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="mt-14 max-w-sm"
        >
          <p className="mb-4 text-sm font-medium tracking-widest text-soft-mocha dark:text-antique-gold">
            YOUR SPECIAL MOMENT
          </p>

          <h2 className="font-heading text-4xl leading-tight sm:text-5xl">
            Let's make your day
            <span className="mt-2 block italic text-mocha dark:text-[#D5B995]">
              unforgettable.
            </span>
          </h2>

          <p className="mt-6 max-w-xs text-sm leading-7 text-mocha/90 dark:text-beige/75">
            Every beautiful celebration begins with a thoughtful plan.
            Tell us what you're dreaming of.
          </p>
        </motion.div>

      </div>

      {/* Decorative heart */}
      <motion.div
        {...floatAnimation(4)}
        className="pointer-events-none absolute right-10 top-1/2 -translate-y-1/2 text-soft-mocha/50 dark:text-antique-gold/70"
      >
        <Heart size={76} strokeWidth={0.8} />
      </motion.div>

      {/* Bottom details */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="relative z-10 mt-16 border-t border-soft-mocha/40 pt-7 dark:border-antique-gold/30"
      >
        <p className="mb-5 text-xs font-semibold tracking-widest text-mocha dark:text-antique-gold">
          A FEW THINGS TO GET STARTED
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">

          <div className="flex items-center gap-3">
            <CalendarDays size={19} className="shrink-0 text-soft-mocha dark:text-[#D5B995]" />
            <span className="whitespace-nowrap text-xs text-mocha dark:text-beige">
              Choose your date
            </span>
          </div>

          <div className="flex items-center gap-3">
            <MapPin size={19} className="shrink-0 text-soft-mocha dark:text-[#D5B995]" />
            <span className="whitespace-nowrap text-xs text-mocha dark:text-beige">
              Share your location
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Heart size={19} className="shrink-0 text-soft-mocha dark:text-[#D5B995]" />
            <span className="whitespace-nowrap text-xs text-mocha dark:text-beige">
              Describe your vision
            </span>
          </div>

        </div>
      </motion.div>

    </div>
  );
};

export default BookingFormAnimation;
