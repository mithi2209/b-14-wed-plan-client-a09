


"use client";

import Link from "next/link";

import { motion, useReducedMotion } from "framer-motion";

import {
  Flower2,
  Heart,
  Sparkles,
  Star,
  Gem,
} from "lucide-react";

import AuthFooter from "./AuthFooter";


const AuthVisualPanel = () => {

  const reduceMotion = useReducedMotion();

  const float = (duration: number, delay = 0) => ({
    y: [0, -12, 0],
    rotate: [0, 5, 0],
    transition: {
      duration,
      delay,
      repeat: Infinity,
      repeatType: "reverse" as const,
      ease: "easeInOut" as const,
    },
  });

  return (
    <aside className="relative hidden min-h-full overflow-hidden bg-[#F1E7D9] text-espresso transition-colors duration-300 dark:bg-dark-espresso dark:text-ivory lg:flex lg:flex-col">
     

      {/* Background gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_15%,rgba(185,154,117,0.25),transparent_45%),radial-gradient(ellipse_at_85%_85%,rgba(168,140,117,0.20),transparent_45%)] dark:bg-[radial-gradient(ellipse_at_20%_20%,rgba(185,154,117,0.22),transparent_45%),radial-gradient(ellipse_at_85%_85%,rgba(112,83,67,0.35),transparent_45%)]" />

      {/* Decorative circles */}
      <motion.div
        animate={
          reduceMotion
            ? {}
            : {
                scale: [1, 1.12, 1],
                opacity: [0.15, 0.3, 0.15],
              }
        }
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-36 top-16 size-95 rounded-full border border-[#A98255]/25 dark:border-antique-gold/20"
      />

      <motion.div
        animate={
          reduceMotion
            ? {}
            : {
                scale: [1.1, 1, 1.1],
                rotate: [0, 12, 0],
              }
        }
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-40 bottom-10 size-110 rounded-full border border-[#A98255]/20 dark:border-antique-gold/15"
      />

      {/* Brand */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 px-8 pt-7 xl:px-10 xl:pt-8"
      >
        <Link href="/" className="inline-block">
          <span className="font-heading text-4xl tracking-tight text-espresso dark:text-ivory">
            Wed<span className="text-[#A98255] dark:text-antique-gold">Plan.</span>
          </span>

          <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-[#92765E] dark:text-[#BCA58E]">
            Plan your perfect day
          </p>
        </Link>
      </motion.div>

      {/* Main illustration and text */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-7 py-6 xl:px-10">

        {/* Animated illustration */}
        
        <div className="relative mx-auto mb-6 aspect-square w-full max-w-72.5 xl:max-w-[320px]">
          
          {/* Outer rotating circle */}
          <motion.div
            animate={reduceMotion ? {} : { rotate: 360 }}
            transition={{
              duration: 45,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-[7%] rounded-full border border-dashed border-[#A98255]/40 dark:border-antique-gold/35"
          />

          {/* Inner rotating circle */}
          <motion.div
            animate={reduceMotion ? {} : { rotate: -360 }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-[18%] rounded-full border border-[#A98255]/25 dark:border-antique-gold/20"
          />

          {/* Center illustration */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 1,
              type: "spring",
              stiffness: 100,
            }}
            className="absolute inset-[24%] flex items-center justify-center rounded-full border border-[#A98255]/20 bg-linear-to-br from-beige via-[#D8C2A6] to-[#C5A88A] shadow-[0_20px_60px_rgba(112,83,67,0.18)] dark:border-antique-gold/20 dark:from-mocha dark:via-[#49372B] dark:to-[#30241C] dark:shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
          >
            <div className="relative flex items-center justify-center">
              <div className="absolute -left-5 size-17 rounded-full border-[3px] border-[#F8F0E5] shadow-[0_0_20px_rgba(185,154,117,0.3)] dark:border-[#D8BE98]" />

              <div className="absolute left-5 size-17 rounded-full border-[3px] border-[#A98255] dark:border-antique-gold" />

              <Heart
                size={34}
                strokeWidth={1.2}
                className="relative z-10 text-[#795A43] dark:text-[#F0D8B5]"
              />
            </div>
          </motion.div>

          {/* Floating flower */}
          <motion.div
            animate={reduceMotion ? {} : float(6)}
            className="absolute left-[2%] top-[14%] rounded-2xl border border-[#A98255]/20 bg-[#FFFCF7]/90 p-3.5 text-[#A98255] shadow-lg backdrop-blur-md dark:border-antique-gold/20 dark:bg-[#49372B]/85 dark:text-[#D8BE98]"
          >
            <Flower2 size={34} strokeWidth={1.2} />
          </motion.div>

          {/* Floating gem */}
          <motion.div
            animate={reduceMotion ? {} : float(7, 0.8)}
            className="absolute right-[2%] top-[24%] rounded-2xl border border-[#A98255]/20 bg-[#FFFCF7]/90 p-3.5 text-[#A98255] shadow-lg backdrop-blur-md dark:border-antique-gold/20 dark:bg-[#49372B]/85 dark:text-[#D8BE98]"
          >
            <Gem size={30} strokeWidth={1.2} />
          </motion.div>

          {/* Bottom flower */}
          <motion.div
            animate={reduceMotion ? {} : float(8, 1.2)}
            className="absolute bottom-[9%] left-[9%] rounded-2xl border border-[#A98255]/20 bg-[#FFFCF7]/90 p-3.5 text-[#A98255] shadow-lg backdrop-blur-md dark:border-antique-gold/20 dark:bg-[#49372B]/85 dark:text-[#D8BE98]"
          >
            <Flower2 size={30} strokeWidth={1.2} />
          </motion.div>

          {/* Sparkle */}
          <motion.div
            animate={
              reduceMotion
                ? {}
                : {
                    opacity: [0.3, 1, 0.3],
                    scale: [0.8, 1.2, 0.8],
                    rotate: [0, 30, 0],
                  }
            }
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
            className="absolute bottom-[12%] right-[8%] text-[#A98255] dark:text-[#D8BE98]"
          >
            <Sparkles size={32} strokeWidth={1.2} />
          </motion.div>

          {/* Stars */}
          <motion.div
            animate={
              reduceMotion
                ? {}
                : {
                    opacity: [0.3, 1, 0.3],
                    scale: [0.8, 1.2, 0.8],
                  }
            }
            transition={{
              duration: 3.5,
              repeat: Infinity,
            }}
            className="absolute left-[45%] top-[2%] text-[#A98255] dark:text-[#D8BE98]"
          >
            <Star size={17} />
          </motion.div>

          <motion.div
            animate={
              reduceMotion
                ? {}
                : {
                    opacity: [0.2, 1, 0.2],
                    scale: [0.7, 1.2, 0.7],
                  }
            }
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: 1,
            }}
            className="absolute bottom-[1%] right-[40%] text-[#A98255] dark:text-antique-gold"
          >
            <Star size={14} />
          </motion.div>
        </div>

        {/* Heading and description */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.3,
            ease: "easeOut",
          }}
          className="mx-auto max-w-sm text-center"
        >
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A98255] dark:text-antique-gold">
            Every love story deserves a plan
          </p>

          <h2 className="font-heading text-[2rem] leading-tight text-espresso dark:text-ivory xl:text-[2.4rem]">
            Your beautiful
            <br />
            beginning starts here.
          </h2>

          <p className="mx-auto mt-4 max-w-75 text-sm leading-6 text-[#806C5D] dark:text-[#C5AD99]">
            Discover trusted wedding professionals, find inspiration,
            and bring every little detail of your dream day together.
          </p>
        </motion.div>
      </div>

      <AuthFooter/>


    </aside>
  );
};

export default AuthVisualPanel;