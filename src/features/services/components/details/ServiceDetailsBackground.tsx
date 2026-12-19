


"use client";

import { motion, useReducedMotion } from "framer-motion";

const ServiceDetailsBackground = () => {

  const reduceMotion = useReducedMotion();
  const shouldAnimate = reduceMotion !== true;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Rich ambient background */}
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(198,167,126,0.13),transparent_40%,rgba(168,140,117,0.12))] dark:bg-[linear-gradient(135deg,rgba(185,154,117,0.12),transparent_45%,rgba(112,83,67,0.2))]" />

      {/* Top-right champagne glow */}
      <motion.div
        className="absolute -right-40 -top-40 h-137.5 w-137.5 rounded-full bg-[#C6A77E]/30 blur-[100px] dark:bg-antique-gold/20"
        animate={shouldAnimate ? {
          x: [0, -45, 0],
          y: [0, 35, 0],
          scale: [1, 1.12, 1],
        } : undefined}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Bottom-left mocha glow */}
      <motion.div
        className="absolute -bottom-48 -left-40 h-137.5 w-137.5 rounded-full bg-soft-mocha/25 blur-[110px] dark:bg-mocha/30"
        animate={shouldAnimate ? {
          x: [0, 55, 0],
          y: [0, -35, 0],
          scale: [1, 1.15, 1],
        } : undefined}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating glass panel - upper right */}
      <motion.div
        className="absolute right-[7%] top-[13%] hidden h-48 w-64 -rotate-12 rounded-4xl border border-antique-gold/40 bg-[#C6A77E]/10 shadow-[0_20px_80px_rgba(112,83,67,0.12)] backdrop-blur-[3px] dark:border-antique-gold/25 dark:bg-antique-gold/[0.07] lg:block"
        animate={shouldAnimate ? {
          y: [0, -22, 0],
          rotate: [-12, -8, -12],
        } : undefined}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute left-7 top-7 h-px w-20 bg-linear-to-r from-soft-mocha to-transparent" />
        <div className="absolute bottom-8 right-7 h-12 w-12 rounded-xl border border-antique-gold/40 bg-[#C6A77E]/10" />
      </motion.div>

      {/* Floating glass panel - lower left */}
      <motion.div
        className="absolute bottom-[23%] left-[5%] hidden h-36 w-52 rotate-14 rounded-[1.8rem] border border-antique-gold/35 bg-[#C6A77E]/10 shadow-[0_15px_60px_rgba(112,83,67,0.08)] backdrop-blur-[3px] dark:border-antique-gold/20 dark:bg-antique-gold/6 lg:block"
        animate={shouldAnimate ? {
          y: [0, 20, 0],
          rotate: [14, 9, 14],
        } : undefined}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <div className="absolute right-6 top-6 h-8 w-8 rounded-full border border-antique-gold/40 bg-[#C6A77E]/10" />
        <div className="absolute bottom-7 left-7 h-px w-16 bg-linear-to-r from-soft-mocha to-transparent" />
      </motion.div>

      {/* LEFT SIDE: visible flowing champagne ribbons */}
      <div className="absolute -left-28 top-[20%] hidden h-120 w-72 lg:block">
        <motion.div
          className="absolute left-16 top-0 h-full w-24 rounded-[100%] border-2 border-antique-gold/45 shadow-[0_0_35px_rgba(185,154,117,0.15)]"
          animate={shouldAnimate ? {
            rotate: [0, 12, -5, 0],
            x: [0, 15, -5, 0],
          } : undefined}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute left-24 top-8 h-[85%] w-16 rounded-[100%] border border-[#C6A77E]/65 bg-linear-to-r from-[#C6A77E]/15 via-antique-gold/10 to-transparent"
          animate={shouldAnimate ? {
            rotate: [0, -15, 8, 0],
            x: [0, -12, 8, 0],
          } : undefined}
          transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute left-20 top-16 h-32 w-32 rounded-full bg-[#C6A77E]/25 blur-2xl"
          animate={shouldAnimate ? {
            y: [0, 90, 0],
            opacity: [0.4, 0.9, 0.4],
          } : undefined}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute left-32 top-28 h-2 w-2 rounded-full bg-antique-gold shadow-[0_0_20px_6px_rgba(185,154,117,0.35)]"
          animate={shouldAnimate ? {
            y: [0, 100, 0],
            opacity: [0.4, 1, 0.4],
          } : undefined}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* BOTTOM: richer layered flowing waves */}
      <div className="absolute -bottom-16 left-0 h-72 w-full overflow-hidden">
        <motion.div
          className="absolute -bottom-28 left-[-10%] h-60 w-[120%] rounded-[50%] border-t-2 border-antique-gold/40 bg-linear-to-t from-[#C6A77E]/25 via-[#C6A77E]/10 to-transparent"
          animate={shouldAnimate ? {
            x: ["-2%", "3%", "-2%"],
            y: [0, -16, 0],
            rotate: [0, 1.5, 0],
          } : undefined}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute -bottom-36 left-[-15%] h-64 w-[130%] rounded-[50%] border-t-2 border-soft-mocha/35 bg-linear-to-t from-soft-mocha/25 via-soft-mocha/10 to-transparent dark:from-mocha/30 dark:via-mocha/10"
          animate={shouldAnimate ? {
            x: ["2%", "-3%", "2%"],
            y: [0, -18, 0],
            rotate: [0, -1.5, 0],
          } : undefined}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />

        <motion.div
          className="absolute -bottom-44 left-[-5%] h-64 w-[110%] rounded-[50%] border-t border-[#C6A77E]/30 bg-linear-to-t from-antique-gold/15 to-transparent dark:from-antique-gold/15"
          animate={shouldAnimate ? {
            x: ["-3%", "2%", "-3%"],
            y: [0, -12, 0],
          } : undefined}
          transition={{ duration: 19, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>

      {/* More visible moving light streaks */}
      <motion.div
        className="absolute left-[-30%] top-[38%] h-0.5 w-[160%] rotate-[-13deg] bg-linear-to-r from-transparent via-antique-gold/55 to-transparent dark:via-antique-gold/35"
        animate={shouldAnimate ? {
          x: ["-8%", "8%", "-8%"],
          opacity: [0.3, 0.9, 0.3],
        } : undefined}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute left-[-20%] top-[72%] h-0.5 w-[140%] rotate-[9deg] bg-linear-to-r from-transparent via-soft-mocha/50 to-transparent dark:via-antique-gold/30"
        animate={shouldAnimate ? {
          x: ["7%", "-7%", "7%"],
          opacity: [0.2, 0.8, 0.2],
        } : undefined}
        transition={{ duration: 17, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Floating light particles */}
      {[
        { left: "18%", top: "22%", delay: 0, duration: 8 },
        { left: "76%", top: "32%", delay: 1.5, duration: 10 },
        { left: "88%", top: "76%", delay: 2.5, duration: 9 },
        { left: "30%", top: "82%", delay: 1, duration: 11 },
        { left: "60%", top: "15%", delay: 3, duration: 8 },
      ].map((particle, index) => (
        <motion.div
          key={index}
          className="absolute size-1.5 rounded-full bg-antique-gold/65 shadow-[0_0_16px_4px_rgba(185,154,117,0.3)]"
          style={{ left: particle.left, top: particle.top }}
          animate={shouldAnimate ? {
            y: [0, -22, 0],
            opacity: [0.3, 1, 0.3],
            scale: [0.8, 1.5, 0.8],
          } : undefined}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: particle.delay,
          }}
        />
      ))}

      {/* Fine texture */}
      <div className="absolute inset-0 opacity-[0.035] dark:opacity-[0.05] bg-[radial-gradient(#705343_0.7px,transparent_0.7px)] bg-size-[24px_24px]" />
    </div>
  );
};

export default ServiceDetailsBackground;


