



"use client";

import { motion, useReducedMotion } from "framer-motion";

const BrowseServicesHeader = () => {

  const shouldReduceMotion = useReducedMotion();

  const ribbonTransition = (delay: number) => ({
    duration: 8,
    delay,
    repeat: shouldReduceMotion ? 0 : Infinity,
    ease: "easeInOut" as const,
  });

  const ribbonAnimation = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          x: [0, 10, 0],
          rotate: [0, 1.5, 0],
          transition: ribbonTransition(delay),
        };

  return (
    <section className="relative isolate overflow-hidden bg-ivory px-4 py-8 transition-colors duration-300 dark:bg-dark-espresso sm:py-9 lg:py-10">

      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-beige/40 blur-3xl dark:bg-mocha/10"
      />

      {/* Left ribbon */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-6.25 top-1/2 z-0 block w-[42%] -translate-y-1/2 opacity-70 sm:-left-15 sm:w-[34%] sm:opacity-60 lg:-left-10"
        
        animate={ribbonAnimation(0)}
      >
        <svg viewBox="0 0 420 220" fill="none" className="w-full">
          <path
            d="M-20 170 C 75 10, 165 15, 245 100 S 350 190, 440 30"
            stroke="#B99A75"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M-20 195 C 75 55, 165 60, 245 125 S 350 210, 440 65"
            stroke="#D5BFA3"
            strokeWidth="1.5"
            strokeDasharray="8 10"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>

      {/* Right ribbon */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6.25 top-1/2 z-0 block w-[42%] -translate-y-1/2 scale-x-[-1] opacity-70 sm:-right-15 sm:w-[34%] sm:opacity-60 lg:-right-10"
       
        animate={ribbonAnimation(1)}
      >
        <svg viewBox="0 0 420 220" fill="none" className="w-full">
          <path
            d="M-20 170 C 75 10, 165 15, 245 100 S 350 190, 440 30"
            stroke="#B99A75"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          <path
            d="M-20 195 C 75 55, 165 60, 245 125 S 350 210, 440 65"
            stroke="#D5BFA3"
            strokeWidth="2"
            strokeDasharray="8 10"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>

      {/* Header content */}
      {/* <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center"> */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">

        {/* Icon-only brand mark */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-antique-gold/60 bg-ivory/80 text-[#8D6849] shadow-sm dark:bg-[#30241C]/80 dark:text-[#C5A47D]"
          aria-label="WedPlan wedding rings emblem"
        >
          <svg
            viewBox="0 0 48 48"
            fill="none"
            className="h-7 w-7"
            aria-hidden="true"
          >
            <ellipse
              cx="19"
              cy="25"
              rx="9"
              ry="13"
              transform="rotate(-35 19 25)"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <ellipse
              cx="29"
              cy="23"
              rx="9"
              ry="13"
              transform="rotate(-35 29 23)"
              stroke="#B99A75"
              strokeWidth="1.7"
            />
            <path
              d="M24 8 L26 11 L29 12 L26 14 L24 17 L22 14 L19 12 L22 11 Z"
              fill="#B99A75"
            />
          </svg>
        </motion.div>

        {/* Small eyebrow */}
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#A8845E] dark:text-[#C5A47D]"
        >
          Find everything for your day
        </motion.p>

        {/* Main heading */}
        <motion.h1
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-3 font-heading text-4xl leading-tight text-espresso dark:text-ivory sm:text-5xl"
        >
          Browse Wedding{" "}
          <span className="text-[#A8845E] dark:text-[#C5A47D]">
            Services
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-4 max-w-lg text-sm leading-6 text-[#806B5C] dark:text-[#C6B5A5] sm:text-base"
        >
          From the little details to the grand celebrations, discover
          thoughtful wedding services to bring your dream day to life.
        </motion.p>

        {/* Small divider */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scaleX: 0.5 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-5 flex items-center gap-2"
          aria-hidden="true"
        >
          <span className="h-px w-8 bg-antique-gold/70" />
          <span className="h-1.5 w-1.5 rotate-45 border border-antique-gold" />
          <span className="h-px w-8 bg-antique-gold/70" />
        </motion.div>
      </div>
    </section>
  );
};

export default BrowseServicesHeader;
