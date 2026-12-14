 



"use client";

import Link from "next/link";

import {
  ArrowUpRight,
  Flower2,
  Plus,
  Sparkles,
} from "lucide-react";

import { motion, useReducedMotion } from "framer-motion";

const VendorServicesEmpty = () => {
    
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden rounded-3xl border border-dashed border-[#D9C4AA] bg-linear-to-br from-white/70 via-[#F8F1E8]/70 to-[#F1E5D5]/60 px-5 py-14 text-center sm:px-10 sm:py-16 dark:border-[#66513D] dark:from-[#30241C]/80 dark:via-[#35271F]/80 dark:to-[#3D2D22]/80">

      {/* Background Decorations */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Top right flower */}
        <motion.div
          className="absolute -right-8 -top-10 text-antique-gold/13"
          animate={
            shouldReduceMotion
              ? undefined
              : { rotate: 360 }
          }
          transition={{
            duration: 45,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <Flower2 size={150} strokeWidth={0.6} />
        </motion.div>

        {/* Bottom left flower */}
        <motion.div
          className="absolute -bottom-12 -left-10 text-antique-gold/10"
          animate={
            shouldReduceMotion
              ? undefined
              : { rotate: -360 }
          }
          transition={{
            duration: 55,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <Flower2 size={140} strokeWidth={0.6} />
        </motion.div>

        {/* Soft glowing orb */}
        <motion.div
          className="absolute left-1/2 top-1/2 size-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-antique-gold/[0.07] blur-[75px]"
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  scale: [1, 1.3, 1],
                  opacity: [0.4, 0.8, 0.4],
                }
          }
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Main Content */}
      <motion.div
        initial={
          shouldReduceMotion
            ? false
            : { opacity: 0, y: 18 }
        }
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 mx-auto max-w-md"
      >

        {/* Animated Icon */}
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: [0, -7, 0],
                  rotate: [0, 4, -4, 0],
                }
          }
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative mx-auto flex size-18 items-center justify-center rounded-2xl border border-antique-gold/25 bg-linear-to-br from-white to-beige text-antique-gold shadow-lg shadow-antique-gold/10 sm:size-20 dark:from-[#49372B] dark:to-[#30241C]"
        >
          <Flower2
            size={35}
            strokeWidth={1.2}
          />

          {/* Plus badge */}
          <motion.span
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    scale: [1, 1.2, 1],
                  }
            }
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-antique-gold text-white shadow-md"
          >
            <Plus size={14} />
          </motion.span>
        </motion.div>

        {/* Eyebrow */}
        <div className="mt-7 flex items-center justify-center gap-2">
          <Sparkles
            size={13}
            className="text-antique-gold"
          />

          <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-mocha sm:text-[10px] dark:text-[#C9AA87]">
            A Beautiful Beginning
          </span>

          <Sparkles
            size={13}
            className="text-antique-gold"
          />
        </div>

        {/* Title */}
        <h2 className="mt-3 font-heading text-2xl tracking-tight text-espresso sm:text-3xl dark:text-[#F5EADF]">
          Your story starts here
        </h2>

        {/* Description */}
        <p className="mx-auto mt-3 max-w-sm text-xs leading-6 text-[#8D7967] sm:text-sm dark:text-[#BCA58E]">
          You haven't listed any wedding services yet. Create your
          first listing and let couples discover the beautiful
          experiences you offer.
        </p>

        {/* CTA */}
        <motion.div
          whileHover={
            shouldReduceMotion ? undefined : { y: -3 }
          }
          whileTap={
            shouldReduceMotion ? undefined : { scale: 0.97 }
          }
          className="mt-7"
        >
          <Link
            href="/dashboard/vendor/add-service"
            className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-espresso px-6 text-xs font-semibold text-white shadow-md shadow-espresso/10 transition-all duration-300 hover:bg-mocha hover:shadow-lg sm:text-sm dark:bg-antique-gold dark:text-dark-espresso dark:hover:bg-[#D0AD84]"
          >
            <Plus
              size={16}
              className="transition-transform duration-300 group-hover:rotate-90"
            />

            Create Your First Listing

            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default VendorServicesEmpty;