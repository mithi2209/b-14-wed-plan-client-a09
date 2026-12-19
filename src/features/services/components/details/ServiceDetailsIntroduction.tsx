
"use client";

import { Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";



const ServiceDetailsIntroduction = () => {

  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mb-8 sm:mb-10"
    >
      <div className="flex items-center gap-2 text-soft-mocha">
        <Sparkles size={15} strokeWidth={1.5} />

        <span className="text-xs font-semibold uppercase tracking-[0.28em]">
          Discover Something Beautiful
        </span>
      </div>

      <h2 className="mt-3 font-heading text-2xl leading-tight text-espresso dark:text-ivory sm:text-3xl">
        Find the Perfect Touch for Your Special Day
      </h2>

      <p className="mt-3 max-w-xl text-sm leading-7 text-mocha dark:text-[#C2AC98]">
        Discover the right wedding professional to make your special day
        unforgettable. Explore the details, get inspired, and start planning
        your celebration.
      </p>
    </motion.div>
  );
};

export default ServiceDetailsIntroduction;
