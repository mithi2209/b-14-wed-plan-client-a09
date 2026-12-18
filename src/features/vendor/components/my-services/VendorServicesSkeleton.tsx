
"use client";

import { Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const skeletonCards = Array.from({ length: 9 }, (_, index) => index + 1);

const VendorServiceCardSkeleton = ({
  index,
}: {
  index: number;
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        delay: index * 0.1,
        ease: "easeOut",
      }}
      className="mx-auto w-full max-w-[400px] overflow-hidden rounded-2xl border border-beige/80 bg-white/75 shadow-[0_4px_18px_rgba(56,40,32,0.03)] dark:border-[#514033] dark:bg-[#30241C]/80"
    >
      {/* Image Placeholder */}
      <div className="relative h-60 overflow-hidden bg-beige/70 dark:bg-[#49372B]/70">
        {!shouldReduceMotion && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "linear",
              repeatDelay: 0.3,
            }}
            className="absolute inset-0 w-full bg-linear-to-r from-transparent via-white/40 to-transparent dark:via-white/8"
          />
        )}

        {/* Status Badge */}
        <div className="absolute left-3 top-3 h-7 w-20 rounded-full bg-white/65 dark:bg-mocha/50" />
      </div>

      {/* Card Content */}
      <div className="p-4 sm:p-5">
        {/* Title + Category */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
          <div className="min-w-0 flex-1 space-y-2">
            <div className="h-5 w-4/5 rounded-full bg-[#DCCAB5]/90 dark:bg-[#66513D]" />
            <div className="h-5 w-2/5 rounded-full bg-[#DCCAB5]/70 dark:bg-[#66513D]/70" />
          </div>

          <div className="h-6 w-24 shrink-0 rounded-full bg-[#EFE6DA] dark:bg-[#49372B]" />
        </div>

        {/* Location */}
        <div className="mt-2.5 flex items-center gap-2">
          <div className="size-3.5 shrink-0 rounded-full bg-[#DCCAB5] dark:bg-[#66513D]" />
          <div className="h-3 w-32 max-w-full rounded-full bg-beige dark:bg-[#514033]" />
        </div>

        {/* Footer */}
        <div className="mt-4 border-t border-[#EDE4D9] pt-3.5 dark:border-[#514033]">
          <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
            {/* Price */}
            <div className="min-w-0 space-y-2">
              <div className="h-2.5 w-20 rounded-full bg-beige dark:bg-[#514033]" />
              <div className="h-6 w-28 rounded-full bg-[#DCCAB5] dark:bg-[#66513D]" />
            </div>

            {/* Availability Toggle */}
            <div className="h-9 w-full rounded-lg bg-green-100/90 dark:bg-green-950/40 sm:w-28" />
          </div>

          {/* Availability Note */}
          <div className="mt-2 h-3 w-36 max-w-full rounded-full bg-beige dark:bg-[#514033]" />

          {/* Action Buttons */}
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="h-10 rounded-xl bg-[#EFE6DA] dark:bg-[#66513D]" />
            <div className="h-10 rounded-xl bg-red-100/80 dark:bg-red-950/30" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const VendorServicesSkeleton = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Loading your service listings"
      aria-busy="true"
    >
      {/* Section Heading */}
      <div className="mb-10 mt-12 flex flex-wrap items-center justify-between gap-3 sm:mb-6 md:mt-16">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="h-px w-6 bg-antique-gold" />

            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-mocha sm:text-[10px] dark:text-[#C9AA87]">
              Your Collection
            </span>

            <Sparkles size={12} className="text-antique-gold" />
          </div>

          <h2 className="font-heading text-2xl tracking-tight text-espresso sm:text-3xl dark:text-[#F5EADF]">
            Your Service Listings
          </h2>

          <p className="mt-1.5 text-xs leading-5 text-[#8D7967] sm:text-sm dark:text-[#BCA58E]">
            Manage and keep track of your wedding services.
          </p>
        </div>

        {/* Count Placeholder */}
        <div className="h-9 w-24 rounded-full border border-beige bg-white/70 dark:border-[#514033] dark:bg-[#30241C]/80">
          <div className="h-full w-full animate-pulse rounded-full bg-antique-gold/10" />
        </div>
      </div>

      {/* Service Card Skeletons */}
      <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skeletonCards.map((card, index) => (
          <VendorServiceCardSkeleton
            key={card}
            index={index}
          />
        ))}
      </div>

      {/* Loading Indicator */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="mt-9 flex items-center justify-center gap-2"
      >
        <motion.span
          animate={shouldReduceMotion ? undefined : { rotate: 360 }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex"
        >
          <Sparkles size={15} className="text-antique-gold" />
        </motion.span>

        <span className="text-xs font-medium tracking-wide text-mocha/80 dark:text-[#BCA58E]">
          Preparing your collection...
        </span>
      </motion.div>
    </section>
  );
};

export default VendorServicesSkeleton;
