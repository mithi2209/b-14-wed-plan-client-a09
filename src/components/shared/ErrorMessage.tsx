


"use client";

import { motion, useReducedMotion } from "framer-motion";
import { AlertCircle, RefreshCw, Sparkles } from "lucide-react";

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry: () => void | Promise<void>;
  retryLabel?: string;
}


const ErrorMessage = ({
    title = "Something went wrong",
    message = "We couldn't load the information. Please try again.",
    onRetry,
    retryLabel = "Try Again",
    }: ErrorStateProps)  => {

     const shouldReduceMotion = useReducedMotion();

  return (
    <section
      role="alert"
      className="relative isolate flex w-full items-center justify-center overflow-hidden rounded-3xl border border-[#E8C9BE] bg-gradient-to-br from-white/80 via-[#FBF3EE]/80 to-[#F5E7DE]/70 px-5 py-12 text-center dark:border-[#68483C] dark:from-[#30241C] dark:via-[#35271F] dark:to-[#3D2D22]"
    >
      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.span
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  rotate: 360,
                  scale: [1, 1.08, 1],
                }
          }
          transition={{
            rotate: {
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            },
            scale: {
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          className="absolute -right-12 -top-14 size-44 rounded-full border border-[#C98C78]/20"
        />

        <motion.span
          animate={
            shouldReduceMotion
              ? undefined
              : { rotate: -360 }
          }
          transition={{
            duration: 45,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -bottom-16 -left-12 size-48 rounded-full border border-antique-gold/20"
        />

        <Sparkles
          size={18}
          className="absolute right-[15%] top-[25%] text-[#C98C78]/40"
        />

        <Sparkles
          size={14}
          className="absolute bottom-[22%] left-[17%] text-antique-gold/50"
        />
      </div>

      {/* Main Content */}
      <motion.div
        initial={
          shouldReduceMotion ? false : { opacity: 0, y: 16 }
        }
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10 mx-auto max-w-md"
      >
        {/* Error Icon */}
        <div className="relative mx-auto flex size-[76px] items-center justify-center sm:size-20">
          <motion.div
            animate={
              shouldReduceMotion
                ? undefined
                : { rotate: 360 }
            }
            transition={{
              duration: 24,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-0 rounded-full border border-dashed border-[#C98C78]/50"
          />

          <div className="flex size-14 items-center justify-center rounded-2xl border border-[#C98C78]/30 bg-[#F8E8E1] text-[#AD6957] dark:bg-[#59392F] dark:text-[#E5A18B]">
            <AlertCircle size={30} strokeWidth={1.6} />
          </div>

          <motion.span
            animate={
              shouldReduceMotion
                ? undefined
                : { scale: [1, 1.2, 1] }
            }
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -right-0.5 -top-0.5 size-3 rounded-full border-2 border-white bg-[#C98C78] dark:border-[#30241C]"
          />
        </div>

        {/* Eyebrow */}
        <div className="mt-6 flex items-center justify-center gap-2">
          <span className="h-px w-5 bg-[#C98C78]/60" />

          <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#A66D5D] sm:text-[10px] dark:text-[#D9A18C]">
            A Little Setback
          </span>

          <span className="h-px w-5 bg-[#C98C78]/60" />
        </div>

        {/* Title */}
        <h2 className="mt-3 font-heading text-2xl tracking-tight text-espresso sm:text-3xl dark:text-[#F5EADF]">
          {title}
        </h2>

        {/* Message */}
        <p className="mx-auto mt-3 max-w-sm text-xs leading-6 text-[#8D7967] sm:text-sm dark:text-[#BCA58E]">
          {message}
        </p>

        {/* Retry Button */}
        <motion.button
          type="button"
          onClick={onRetry}
          whileHover={
            shouldReduceMotion ? undefined : { y: -3 }
          }
          whileTap={
            shouldReduceMotion ? undefined : { scale: 0.97 }
          }
          className="group mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-espresso px-6 text-xs font-semibold text-white transition-colors duration-300 hover:bg-mocha focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-gold focus-visible:ring-offset-2 dark:bg-antique-gold dark:text-dark-espresso dark:hover:bg-[#D0AD84] dark:focus-visible:ring-offset-[#211912] sm:text-sm"
        >
          <RefreshCw
            size={15}
            className="transition-transform duration-500 group-hover:rotate-180"
          />

          {retryLabel}
        </motion.button>
      </motion.div>
    </section>
  );
};

export default ErrorMessage;