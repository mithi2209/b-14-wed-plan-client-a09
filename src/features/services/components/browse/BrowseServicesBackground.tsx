
"use client";

import { motion, useReducedMotion } from "framer-motion";

import {
  Flower2,
  Heart,
  Sparkles,
  Gem,
  Star,
} from "lucide-react";

const BrowseServicesBackground = () => {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Rotating Decorative Ring - Top Left */}
      <motion.div
        className="absolute -left-16 top-28 flex size-52 items-center justify-center rounded-full border border-antique-gold/20 dark:border-antique-gold/15"
        animate={
          reduceMotion
            ? undefined
            : {
                rotate: 360,
                scale: [1, 1.04, 1],
              }
        }
        transition={{
          rotate: {
            duration: 45,
            repeat: Infinity,
            ease: "linear",
          },
          scale: {
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
      >
        {/* Inner Rotating Ring */}
        <motion.div
          className="absolute inset-4 rounded-full border border-dashed border-antique-gold/25"
          animate={reduceMotion ? undefined : { rotate: -360 }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* Animated Flower */}
        <motion.div
          className="absolute right-5 top-7 text-antique-gold/50"
          animate={
            reduceMotion
              ? undefined
              : {
                  rotate: [0, 25, -25, 0],
                  y: [0, -5, 0],
                }
          }
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Flower2 size={30} strokeWidth={1} />
        </motion.div>

        {/* Animated Star */}
        <motion.div
          className="absolute bottom-7 left-8 text-antique-gold/50"
          animate={
            reduceMotion
              ? undefined
              : {
                  scale: [1, 1.4, 1],
                  rotate: [0, 45, 0],
                }
          }
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Star size={15} />
        </motion.div>

        {/* Pulsing Center */}
        <motion.div
          className="size-2 rounded-full border border-antique-gold/60"
          animate={
            reduceMotion
              ? undefined
              : {
                  scale: [1, 1.8, 1],
                  opacity: [0.4, 1, 0.4],
                }
          }
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>

      {/* Floating Flower - Top Right */}
      <motion.div
        className="absolute right-[12%] top-[16%] text-antique-gold/35 dark:text-antique-gold/25"
        animate={
          reduceMotion
            ? undefined
            : {
                y: [0, -18, 0],
                rotate: [0, 25, 0],
                scale: [1, 1.12, 1],
              }
        }
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Flower2 size={38} strokeWidth={1} />
      </motion.div>

      {/* Floating Gem - Upper Right */}
      <motion.div
        className="absolute right-[25%] top-[30%] text-antique-gold/40 dark:text-antique-gold/25"
        animate={
          reduceMotion
            ? undefined
            : {
                y: [0, -18, 0],
                x: [0, 8, 0],
                rotate: [0, 45, 0],
                scale: [1, 1.15, 1],
              }
        }
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Gem size={27} strokeWidth={1} />
      </motion.div>

      {/* Rotating Gem - Far Right */}
      <motion.div
        className="absolute right-[8%] top-[48%] text-antique-gold/35 dark:text-antique-gold/25"
        animate={
          reduceMotion
            ? undefined
            : {
                rotate: [0, 180, 360],
                scale: [1, 1.12, 1],
                y: [0, -10, 0],
              }
        }
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Gem size={34} strokeWidth={1} />
      </motion.div>

      {/* Floating Sparkles - Right Side */}
      <motion.div
        className="absolute right-[35%] top-[62%] text-antique-gold/45 dark:text-antique-gold/30"
        animate={
          reduceMotion
            ? undefined
            : {
                rotate: [0, 90, 180, 270, 360],
                scale: [0.7, 1.3, 0.7],
                opacity: [0.3, 1, 0.3],
                y: [0, -12, 0],
              }
        }
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Sparkles size={29} strokeWidth={1} />
      </motion.div>

      {/* Floating Star - Far Right */}
      <motion.div
        className="absolute right-[6%] top-[75%] text-antique-gold/40 dark:text-antique-gold/25"
        animate={
          reduceMotion
            ? undefined
            : {
                y: [0, -14, 0],
                rotate: [0, 180, 360],
                scale: [1, 1.25, 1],
              }
        }
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Star size={21} strokeWidth={1} />
      </motion.div>

      {/* Moving Sparkles - Left Side */}
      <motion.div
        className="absolute left-[25%] top-[55%] text-antique-gold/50"
        animate={
          reduceMotion
            ? undefined
            : {
                rotate: [0, 90, 180, 270, 360],
                scale: [0.7, 1.2, 0.7],
                opacity: [0.25, 1, 0.25],
                y: [0, -12, 0],
              }
        }
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Sparkles size={24} strokeWidth={1.2} />
      </motion.div>

      {/* Floating Heart - Bottom Left */}
      <motion.div
        className="absolute bottom-[18%] left-[8%] text-antique-gold/35 dark:text-[#B99A75]/25"
        animate={
          reduceMotion
            ? undefined
            : {
                y: [0, -16, 0],
                rotate: [-12, 12, -12],
                scale: [1, 1.15, 1],
              }
        }
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Heart size={25} strokeWidth={1} />
      </motion.div>

      {/* Rotating Decorative Ring - Bottom Right */}
      <motion.div
        className="absolute -bottom-20 right-[22%] flex size-64 items-center justify-center rounded-full border border-dashed border-antique-gold/20 dark:border-antique-gold/15"
        animate={
          reduceMotion
            ? undefined
            : {
                rotate: -360,
                scale: [1, 1.03, 1],
              }
        }
        transition={{
          rotate: {
            duration: 55,
            repeat: Infinity,
            ease: "linear",
          },
          scale: {
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
      >
        {/* Inner Ring */}
        <motion.div
          className="absolute inset-5 rounded-full border border-antique-gold/20"
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* Animated Star */}
        <motion.div
          className="absolute right-8 top-8 text-antique-gold/40"
          animate={
            reduceMotion
              ? undefined
              : {
                  rotate: [0, 90, 180, 270, 360],
                  scale: [1, 1.3, 1],
                }
          }
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Star size={19} />
        </motion.div>

        {/* Animated Sparkles */}
        <motion.div
          className="absolute bottom-8 left-8 text-antique-gold/40"
          animate={
            reduceMotion
              ? undefined
              : {
                  rotate: [0, -90, -180, -270, -360],
                  y: [0, -8, 0],
                }
          }
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Sparkles size={23} />
        </motion.div>
      </motion.div>

      {/* Decorative Moving Line */}
      <motion.div
        className="absolute left-[42%] top-[75%] h-px w-20 origin-left bg-linear-to-r from-transparent via-antique-gold/40 to-transparent"
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, 45, 0],
                opacity: [0.2, 0.8, 0.2],
                scaleX: [0.7, 1.3, 0.7],
              }
        }
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
};

export default BrowseServicesBackground;
