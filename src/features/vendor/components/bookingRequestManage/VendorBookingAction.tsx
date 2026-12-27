
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check, X, LoaderCircle } from "lucide-react";

interface VendorBookingActionProps {
  type: "accepted" | "rejected";
  onClick: () => void;
  isUpdating: boolean;
}

const VendorBookingAction = ({
  type,
  onClick,
  isUpdating,
}: VendorBookingActionProps) => {
  const reduceMotion = useReducedMotion();
  const isAccept = type === "accepted";

  const Icon = isUpdating
    ? LoaderCircle
    : isAccept
      ? Check
      : X;

  const label = isUpdating
    ? "Processing..."
    : isAccept
      ? "Accept Request"
      : "Reject Request";

  const styles = isAccept
    ? "bg-[#65785D] text-white hover:bg-[#53664C] dark:bg-[#71876A] dark:hover:bg-[#829979]"
    : "border border-[#E7C8C3] bg-white text-[#B45D54] hover:bg-[#FFF4F2] dark:border-red-400/25 dark:bg-transparent dark:text-red-300 dark:hover:bg-red-400/10";

  const iconVariants = isAccept
    ? {
        rest: { scale: 1, rotate: 0 },
        hover: { scale: 1.2, rotate: -15 },
        tap: { scale: 0.85, rotate: 15 },
      }
    : {
        rest: { scale: 1, rotate: 0 },
        hover: { scale: 1.2, rotate: 90 },
        tap: { scale: 0.85, rotate: -45 },
      };

  return (
    <motion.button
      type="button"
      disabled={isUpdating}
      onClick={onClick}
      initial="rest"
      animate="rest"
      whileHover={
        reduceMotion || isUpdating ? undefined : "hover"
      }
      whileTap={
        reduceMotion || isUpdating ? undefined : "tap"
      }
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={`
        inline-flex min-h-11 flex-1 items-center
        justify-center gap-2 rounded-xl px-4 py-2.5
        text-sm font-semibold transition-colors
        disabled:cursor-not-allowed disabled:opacity-60
        ${styles}
      `}
    >
      <motion.span
        variants={iconVariants}
        transition={{
          type: "spring",
          stiffness: 350,
          damping: 12,
        }}
        className="flex shrink-0 items-center justify-center"
      >
        <Icon
          size={17}
          strokeWidth={2.5}
          className={
            isUpdating && !reduceMotion
              ? "animate-spin"
              : ""
          }
        />
      </motion.span>

      <span>{label}</span>
    </motion.button>
  );
};

export default VendorBookingAction;
