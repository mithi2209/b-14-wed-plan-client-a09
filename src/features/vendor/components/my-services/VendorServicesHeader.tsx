

"use client";

import Link from "next/link";

import { ArrowUpRight, Plus, Sparkles, Flower2 } from "lucide-react";

import { motion, useReducedMotion } from "framer-motion";

const VendorServicesHeader = () => {

  const shouldReduceMotion = useReducedMotion();

  return (

    <motion.section
    
      initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative isolate w-full overflow-hidden rounded-2xl border border-beige bg-linear-to-br from-ivory via-[#F7EFE4] to-[#F1E5D5] px-4 py-5 min-[480px]:px-5 sm:px-6 sm:py-6 lg:px-7 lg:py-7 dark:border-[#514033] dark:from-[#30241C] dark:via-[#35271F] dark:to-[#3D2D22]"
    >

    {/* Rotating floral decoration */}
      <motion.div
      
        aria-hidden="true"
        className="pointer-events-none absolute -right-5 -top-10 text-antique-gold/12 sm:-right-2 sm:-top-12"
        animate={shouldReduceMotion ? undefined : { rotate: 360 }}
        transition={{
          duration: 45,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <Flower2 size={150} strokeWidth={0.65} className="sm:size-46.25" />
      </motion.div>

      {/* Floating accent */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute right-28 top-5 text-antique-gold/40"
        
        animate={
          
          shouldReduceMotion
            ? undefined
            : {
                y: [0, -7, 0],
                scale: [1, 1.12, 1],
              }
        }
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Sparkles size={19} />
      </motion.div>

      <div className="relative z-10 flex flex-col justify-between gap-5 min-[480px]:flex-row min-[480px]:items-center"></div>

      <div className="relative z-10 flex flex-col gap-5 sm:gap-6 md:flex-row md:items-center md:justify-between md:gap-4 lg:gap-8">

        {/* Heading section */}

        <div className="flex min-w-0 flex-1 items-start gap-3 sm:gap-4">
          {/* Flower badge */}
          
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, scale: 0.5, rotate: -45 }
            }
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mt-1 flex size-9 shrink-0 items-center justify-center rounded-xl border border-antique-gold/30 bg-white/60 text-antique-gold shadow-sm sm:size-11 dark:border-antique-gold/20 dark:bg-[#49372B]/70"
          >
            <motion.div
              animate={
                shouldReduceMotion
                  ? undefined
                  : { rotate: [0, 15, -15, 0], y: [0, -2, 0] }
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Flower2 size={20} strokeWidth={1.4} className="sm:size-5.5" />
            </motion.div>
          </motion.div>

          {/* Text content */}
          <div className="min-w-0 flex-1">
            {/* Eyebrow */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="mb-1.5 flex items-center gap-2 sm:mb-2"
            >
              <Sparkles size={13} className="shrink-0 text-antique-gold" />

              <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-mocha min-[480px]:text-[10px] sm:tracking-[0.18em] dark:text-[#C9AA87]">
                Vendor Workspace
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="font-heading text-[25px] leading-tight tracking-tight text-espresso min-[400px]:text-[27px] sm:text-3xl lg:text-4xl dark:text-[#F5EADF]"
            >
              My Services
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="mt-1.5 max-w-md text-[11px] leading-[1.7] text-[#897461] min-[400px]:text-xs sm:mt-2 sm:text-sm sm:leading-6 dark:text-[#BCA58E]"
            >
              Manage your listings and showcase your wedding services to
              couples.
            </motion.p>
          </div>
        </div>

        {/* Add Service Button */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          whileHover={shouldReduceMotion ? undefined : { y: -3 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
          className="relative z-10 w-full shrink-0 sm:w-fit md:w-auto"
        >
          <Link
            href="/dashboard/vendor/add-service"
            className="group inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-espresso px-5 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:bg-mocha hover:shadow-lg min-[480px]:h-11 min-[480px]:px-6 sm:w-auto sm:text-sm dark:bg-antique-gold dark:text-dark-espresso dark:hover:bg-[#D0AD84]"
          >
            <Plus
              size={16}
              className="shrink-0 transition-transform duration-300 group-hover:rotate-90"
            />

            <span>Add New Service</span>

            <ArrowUpRight
              size={15}
              className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </motion.div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 h-0.5 w-full bg-linear-to-r from-transparent via-antique-gold/60 to-transparent" />
    </motion.section>
  );
};

export default VendorServicesHeader;
