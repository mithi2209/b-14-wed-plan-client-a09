
"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface BookingDetailsAnimationProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

const BookingDetailsAnimation = ({
  children,
  delay = 0,
  className,
}: BookingDetailsAnimationProps) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : {
              duration: 0.55,
              delay,
              ease: [0.22, 1, 0.36, 1],
            }
      }
    >
      {children}
    </motion.div>
  );
};

export default BookingDetailsAnimation;

