



// "use client";
// import { motion, useReducedMotion } from "framer-motion";

// const BrowseServicesHeader = () => {
//   const shouldReduceMotion = useReducedMotion();

//   const fadeUp = {
//     hidden: { opacity: 0, y: 20 },
//     visible: { opacity: 1, y: 0 },
//   };

//   return (
//   <section className="relative mb-10 overflow-hidden py-8 sm:py-12 lg:mb-14 lg:py-14">

//       {/* <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12"> */}
//    <div className="grid items-center gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
//         {/* LEFT: Heading Content */}
//         <div 
//         className="relative z-10 mx-auto max-w-2xl text-center lg:mx-0 lg:text-left"
//         // className="relative z-10 text-center lg:text-left"
//         >

//           {/* Editorial label */}
//           <motion.div
//             initial={shouldReduceMotion ? false : "hidden"}
//             animate="visible"
//             variants={fadeUp}
//             transition={{ duration: 0.65 }}
//             className="mb-5 flex items-center justify-center gap-3 lg:justify-start"
//           >
//             <span className="h-px w-8 bg-antique-gold" />

//             <span className="text-[10px] font-semibold tracking-[0.25em] text-mocha uppercase sm:text-xs dark:text-antique-gold">
//               The WedPlan Edition
//             </span>

//             <span className="h-px w-8 bg-antique-gold lg:hidden" />
//           </motion.div>

//           {/* Main Heading */}
//           <motion.h1
//             initial={shouldReduceMotion ? false : "hidden"}
//             animate="visible"
//             variants={fadeUp}
//             transition={{ duration: 0.8, delay: 0.12 }}
//             className="font-heading text-4xl leading-[1.15] tracking-tight text-espresso sm:text-5xl md:text-6xl dark:text-ivory"
//           >
//             Browse Wedding

//             <span className="block mt-1 italic text-mocha dark:text-antique-gold">
//               Services
//             </span>
//           </motion.h1>

//           {/* Description */}
//           <motion.p
//             initial={shouldReduceMotion ? false : "hidden"}
//             animate="visible"
//             variants={fadeUp}
//             transition={{ duration: 0.7, delay: 0.25 }}
//             className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base lg:mx-0"
//           >
//             Discover exceptional wedding professionals and thoughtfully
//             selected services to bring every detail of your special
//             celebration to life.
//           </motion.p>

//           {/* Bottom editorial detail */}
//           <motion.div
//             initial={shouldReduceMotion ? false : { opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ duration: 0.8, delay: 0.45 }}
//             className="mt-6 flex items-center justify-center gap-3 lg:justify-start"
//           >
//             <span className="h-px w-8 bg-antique-gold" />

//             <span className="text-[10px] font-medium tracking-[0.2em] text-mocha/80 uppercase dark:text-antique-gold/80">
//               Every detail tells a love story
//             </span>
//           </motion.div>
//         </div>

//         {/* RIGHT: Animated Wedding Illustration */}
//         <motion.div
//           initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.88 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 1, delay: 0.2 }}

//         //   className="relative mx-auto flex h-48 w-full max-w-75 items-center justify-center sm:h-60 lg:h-72 lg:max-w-none"

//         className="relative mx-auto flex h-48 w-full max-w-65 items-center justify-center sm:h-56 lg:h-64 lg:max-w-none lg:translate-x-4"
        
//           aria-hidden="true"
//         >
//           {/* Ambient glow */}
//           <div className="absolute inset-8 rounded-full bg-antique-gold/10 blur-3xl" />

//           {/* Outer orbit */}
//           <motion.div
//             animate={shouldReduceMotion ? undefined : { rotate: 360 }}
//             transition={{
//               duration: 35,
//               repeat: Infinity,
//               ease: "linear",
//             }}
//             className="absolute size-44 rounded-full border border-dashed border-antique-gold/40 sm:size-56 lg:size-64"
//           >
//             <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-antique-gold" />
//           </motion.div>

//           {/* Inner orbit */}
//           <div className="absolute size-36 rounded-full border border-antique-gold/20 sm:size-44 lg:size-52" />

//           {/* Wedding rings */}
//           <motion.svg
//             viewBox="0 0 220 180"
//             className="relative z-10 w-52 sm:w-60 lg:w-64"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//             animate={
//               shouldReduceMotion
//                 ? undefined
//                 : { y: [0, -8, 0], rotate: [0, 2, 0] }
//             }
//             transition={{
//               duration: 5,
//               repeat: Infinity,
//               ease: "easeInOut",
//             }}
//           >
//             <ellipse
//               cx="87"
//               cy="95"
//               rx="37"
//               ry="53"
//               stroke="currentColor"
//               strokeWidth="2"
//               className="text-mocha dark:text-antique-gold"
//               transform="rotate(-35 87 95)"
//             />

//             <ellipse
//               cx="133"
//               cy="95"
//               rx="37"
//               ry="53"
//               stroke="currentColor"
//               strokeWidth="2"
//               className="text-antique-gold"
//               transform="rotate(35 133 95)"
//             />

//             <path
//               d="M110 19 L115 31 L127 36 L115 41 L110 53 L105 41 L93 36 L105 31 Z"
//               fill="#B99A75"
//             />

//             <circle
//               cx="110"
//               cy="95"
//               r="4"
//               fill="#B99A75"
//             />

//             <path
//               d="M34 142 Q45 129 56 141 M164 49 Q177 37 188 49"
//               stroke="#B99A75"
//               strokeWidth="1.3"
//               strokeLinecap="round"
//             />
//           </motion.svg>

//           {/* Floating decorative dots */}
//           <motion.span
//             animate={
//               shouldReduceMotion
//                 ? undefined
//                 : { y: [0, -12, 0], opacity: [0.5, 1, 0.5] }
//             }
//             transition={{
//               duration: 4,
//               repeat: Infinity,
//               ease: "easeInOut",
//             }}
//             className="absolute right-8 top-9 size-2 rounded-full bg-antique-gold sm:right-12"
//           />

//           <motion.span
//             animate={
//               shouldReduceMotion
//                 ? undefined
//                 : { y: [0, 10, 0], opacity: [0.4, 0.9, 0.4] }
//             }
//             transition={{
//               duration: 5,
//               repeat: Infinity,
//               ease: "easeInOut",
//               delay: 1,
//             }}
//             className="absolute bottom-8 left-8 size-1.5 rounded-full bg-antique-gold"
//           />
//         </motion.div>

//       </div>
//     </section>
//   );
// };

// export default BrowseServicesHeader;




"use client";

import { motion, useReducedMotion } from "framer-motion";

const BrowseServicesHeader = () => {

  const shouldReduceMotion = useReducedMotion();

  const ribbonTransition = (delay: number) => ({
    duration: 8,
    delay,
    repeat: shouldReduceMotion ? 0 : Infinity,
    ease: "easeInOut" as const,
  });

  const ribbonAnimation = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          x: [0, 10, 0],
          rotate: [0, 1.5, 0],
          transition: ribbonTransition(delay),
        };

  return (
    <section className="relative isolate overflow-hidden bg-ivory px-4 py-12 transition-colors duration-300 dark:bg-dark-espresso sm:py-14 lg:py-16">

      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-beige/40 blur-3xl dark:bg-mocha/10"
      />

      {/* Left ribbon */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-25px] top-1/2 z-0 block w-[42%] -translate-y-1/2 opacity-70 sm:-left-15 sm:w-[34%] sm:opacity-60 lg:-left-10"
        
        animate={ribbonAnimation(0)}
      >
        <svg viewBox="0 0 420 220" fill="none" className="w-full">
          <path
            d="M-20 170 C 75 10, 165 15, 245 100 S 350 190, 440 30"
            stroke="#B99A75"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M-20 195 C 75 55, 165 60, 245 125 S 350 210, 440 65"
            stroke="#D5BFA3"
            strokeWidth="1.5"
            strokeDasharray="8 10"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>

      {/* Right ribbon */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6.25 top-1/2 z-0 block w-[42%] -translate-y-1/2 scale-x-[-1] opacity-70 sm:-right-15 sm:w-[34%] sm:opacity-60 lg:-right-10"
       
        animate={ribbonAnimation(1)}
      >
        <svg viewBox="0 0 420 220" fill="none" className="w-full">
          <path
            d="M-20 170 C 75 10, 165 15, 245 100 S 350 190, 440 30"
            stroke="#B99A75"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          <path
            d="M-20 195 C 75 55, 165 60, 245 125 S 350 210, 440 65"
            stroke="#D5BFA3"
            strokeWidth="2"
            strokeDasharray="8 10"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>

      {/* Header content */}
      {/* <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center"> */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">

        {/* Icon-only brand mark */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-antique-gold/60 bg-ivory/80 text-[#8D6849] shadow-sm dark:bg-[#30241C]/80 dark:text-[#C5A47D]"
          aria-label="WedPlan wedding rings emblem"
        >
          <svg
            viewBox="0 0 48 48"
            fill="none"
            className="h-7 w-7"
            aria-hidden="true"
          >
            <ellipse
              cx="19"
              cy="25"
              rx="9"
              ry="13"
              transform="rotate(-35 19 25)"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <ellipse
              cx="29"
              cy="23"
              rx="9"
              ry="13"
              transform="rotate(-35 29 23)"
              stroke="#B99A75"
              strokeWidth="1.7"
            />
            <path
              d="M24 8 L26 11 L29 12 L26 14 L24 17 L22 14 L19 12 L22 11 Z"
              fill="#B99A75"
            />
          </svg>
        </motion.div>

        {/* Small eyebrow */}
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#A8845E] dark:text-[#C5A47D]"
        >
          Find everything for your day
        </motion.p>

        {/* Main heading */}
        <motion.h1
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-3 font-heading text-4xl leading-tight text-espresso dark:text-ivory sm:text-5xl"
        >
          Browse Wedding{" "}
          <span className="text-[#A8845E] dark:text-[#C5A47D]">
            Services
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-4 max-w-lg text-sm leading-6 text-[#806B5C] dark:text-[#C6B5A5] sm:text-base"
        >
          From the little details to the grand celebrations, discover
          thoughtful wedding services to bring your dream day to life.
        </motion.p>

        {/* Small divider */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scaleX: 0.5 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-5 flex items-center gap-2"
          aria-hidden="true"
        >
          <span className="h-px w-8 bg-antique-gold/70" />
          <span className="h-1.5 w-1.5 rotate-45 border border-antique-gold" />
          <span className="h-px w-8 bg-antique-gold/70" />
        </motion.div>
      </div>
    </section>
  );
};

export default BrowseServicesHeader;
