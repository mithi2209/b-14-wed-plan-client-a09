"use client";

import { motion, useReducedMotion } from "framer-motion";
import { UserRound } from "lucide-react";

const ProfileHeader = () => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? undefined : { opacity: 0, y: 10 }}
      animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      transition={reduceMotion ? undefined : { duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-2xl border border-border/60 bg-card/70 px-5 py-5 shadow-sm backdrop-blur-sm sm:px-6 sm:py-6 lg:px-8 lg:py-7"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#F3DDC8]/50 via-transparent to-transparent dark:from-[#D9AD83]/10"
      />

      <div className="space-y-3 text-center lg:text-left">
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: 6 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={reduceMotion ? undefined : { duration: 0.35, delay: 0.04, ease: "easeOut" }}
          className="inline-flex w-full items-center justify-center gap-2 text-sm font-medium text-[#A47D56] dark:text-antique-gold lg:w-auto lg:justify-start"
        >
          <span className="flex size-7 items-center justify-center rounded-full bg-[#A47D56]/10 dark:bg-antique-gold/15">
            <UserRound className="size-4" />
          </span>
          <span className="tracking-wide">My Account</span>
        </motion.div>

        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={reduceMotion ? undefined : { duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-2"
        >
          <h1 className="font-heading text-2xl tracking-tight text-espresso dark:text-ivory sm:text-3xl lg:text-4xl lg:leading-tight">
            Profile Settings
          </h1>

          <p className="mx-auto max-w-2xl text-sm leading-6 text-[#806C5D] dark:text-[#C5AD99] sm:text-base lg:mx-0 lg:leading-7">
            Manage your personal information and keep your WedPlan account up to date.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ProfileHeader;
