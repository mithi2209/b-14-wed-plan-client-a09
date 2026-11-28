




"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

type Direction = "left" | "right" | "up";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.25,
    },
  },
};

const itemVariants: Variants = {
  hidden: (direction: Direction) => ({
    opacity: 0,
    x: direction === "left" ? -30 : direction === "right" ? 30 : 0,
    y: direction === "up" ? 20 : 0,
    filter: "blur(8px)",
  }),

  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const FormEntrance = ({
  children,
}: {
  children: ReactNode;
}) => (
  <motion.div
    variants={containerVariants}
    initial="hidden"
    animate="visible"
  >
    {children}
  </motion.div>
);

export const AnimatedItem = ({children,
  direction = "up",
}: {
  children: ReactNode;
  direction?: Direction;
}) => (
  <motion.div
    custom={direction}
    variants={itemVariants}
  >
    {children}
  </motion.div>
);

export const AnimatedCard = ({ children,}: {
  children: ReactNode;}) => (
  <motion.div
    initial={{
      opacity: 0,
      rotateX: 8,
      scale: 0.94,
      y: 35,
      filter: "blur(12px)",
    }}
    animate={{
      opacity: 1,
      rotateX: 0,
      scale: 1,
      y: 0,
      filter: "blur(0px)",
    }}
    transition={{
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    }}
    style={{
      transformPerspective: 1200,
      transformOrigin: "top center",
    }}
  >
    {children}
  </motion.div>
);

export const FloatingDecoration = ({
  className,
}: {
  className: string;
}) => (
  <motion.div
    className={className}
    animate={{
      rotate: [0, 12, 0, -12, 0],
      scale: [1, 1.06, 1],
    }}
    transition={{
      duration: 16,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);




const SignInAnimations = () => {

    return (
        <div>
            
        </div>
    );
};

export default SignInAnimations;