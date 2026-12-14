
"use client";

import { motion, useReducedMotion } from "framer-motion";

const VendorServicesBackground = () => {

  const shouldReduceMotion = useReducedMotion();

  return (

    <div
      aria-hidden="true"

      className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {/* Large rotating orbit */}
      <motion.div
        className="absolute right-[8%] top-[24%] size-36 rounded-full border border-antique-gold/25 sm:size-48"
        animate={
          shouldReduceMotion ? undefined : { rotate: 360 }
        }
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <span className="absolute -left-1 top-1/2 size-3 rounded-full border-2 border-antique-gold bg-ivory dark:bg-dark-espresso" />
        <span className="absolute -right-1 top-[20%] size-2 rounded-full bg-antique-gold" />
      </motion.div>

      {/* Second orbit */}
      <motion.div
        className="absolute -left-12 top-[55%] size-32 rounded-full border border-dashed border-soft-mocha/30 sm:size-44"
        animate={
          shouldReduceMotion ? undefined : { rotate: -360 }
        }
        transition={{
          duration: 45,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <span className="absolute right-[15%] top-[10%] size-2.5 rounded-full border border-soft-mocha bg-ivory dark:bg-dark-espresso" />
      </motion.div>

      {/* Floating diamond - left */}
      <motion.div
        className="absolute left-[12%] top-[22%] size-5 rotate-45 border border-antique-gold/50 sm:size-7"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                y: [0, -20, 0],
                rotate: [45, 135, 225, 315, 405],
              }
        }
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Floating diamond - right */}
      <motion.div
        className="absolute right-[22%] top-[65%] size-4 rotate-45 border border-soft-mocha/60"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                y: [0, 16, 0],
                rotate: [45, 135, 225, 315, 405],
              }
        }
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Floating particles */}
      <motion.span
        className="absolute left-[30%] top-[38%] size-2 rounded-full bg-antique-gold/70"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                y: [0, -25, 0],
                x: [0, 12, 0],
                opacity: [0.3, 1, 0.3],
                scale: [0.8, 1.4, 0.8],
              }
        }
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.span
        className="absolute right-[38%] top-[18%] size-1.5 rounded-full bg-soft-mocha"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                y: [0, 20, 0],
                opacity: [0.2, 1, 0.2],
                scale: [1, 1.8, 1],
              }
        }
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      <motion.span
        className="absolute bottom-[16%] left-[48%] size-2 rounded-full bg-antique-gold/60"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                y: [0, -18, 0],
                opacity: [0.2, 0.9, 0.2],
              }
        }
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      />

      {/* Small moving plus */}
      <motion.span
        className="absolute right-[12%] top-[48%] text-xl font-light text-antique-gold/50"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                rotate: [0, 90, 180, 270, 360],
                y: [0, -12, 0],
                opacity: [0.3, 0.9, 0.3],
              }
        }
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        +
      </motion.span>

      {/* Small moving cross */}
      <motion.span
        className="absolute bottom-[22%] left-[18%] text-lg font-light text-soft-mocha/60"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                rotate: [0, -90, -180, -270, -360],
                opacity: [0.2, 0.8, 0.2],
              }
        }
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        +
      </motion.span>
    </div>
  );
};

export default VendorServicesBackground;
