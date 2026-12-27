
"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface VendorBookingAnimationProps {
  children: ReactNode;
  index?: number;
}

const VendorBookingAnimation = ({
  children,
  index = 0,
}: VendorBookingAnimationProps) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 22 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.45,
        delay: reduceMotion ? 0 : index * 0.08,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.div>
  );
};

export default VendorBookingAnimation;
