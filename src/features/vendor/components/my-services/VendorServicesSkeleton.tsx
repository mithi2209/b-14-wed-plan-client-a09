
"use client";

import { Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const skeletonCards = [1, 2, 3];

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
      className="w-full overflow-hidden rounded-2xl border border-beige/80 bg-white/75 dark:border-[#514033] dark:bg-[#30241C]/80"
    >
      {/* Image Placeholder */}
      <div className="relative aspect-video overflow-hidden bg-beige/70 dark:bg-[#49372B]/70">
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

        {/* Image Label */}
        <div className="absolute left-4 top-4 h-6 w-20 rounded-full bg-white/60 dark:bg-mocha/50" />

        {/* Image Corner Detail */}
        <div className="absolute bottom-4 right-4 size-9 rounded-xl bg-white/50 dark:bg-mocha/50" />
      </div>

      {/* Card Content */}
      <div className="space-y-4 p-4 sm:p-5">
        {/* Category */}
        <div className="h-3 w-24 rounded-full bg-[#DCCAB5] dark:bg-[#66513D]" />

        {/* Title */}
        <div className="space-y-2">
          <div className="h-5 w-4/5 rounded-full bg-[#DCCAB5]/90 dark:bg-[#66513D]" />
          <div className="h-5 w-2/5 rounded-full bg-[#DCCAB5]/70 dark:bg-[#66513D]/70" />
        </div>

        {/* Location */}
        <div className="flex items-center gap-2">
          <div className="size-3.5 rounded-full bg-[#DCCAB5] dark:bg-[#66513D]" />
          <div className="h-3 w-28 rounded-full bg-beige dark:bg-[#514033]" />
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-beige/80 dark:bg-[#514033]" />

        {/* Price and Action */}
        <div className="flex items-center justify-between gap-3">
          <div className="space-y-2">
            <div className="h-3 w-14 rounded-full bg-beige dark:bg-[#514033]" />
            <div className="h-5 w-24 rounded-full bg-[#DCCAB5] dark:bg-[#66513D]" />
          </div>

          <div className="h-10 w-28 rounded-xl bg-beige dark:bg-[#66513D]" />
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
          animate={
            shouldReduceMotion ? undefined : { rotate: 360 }
          }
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
