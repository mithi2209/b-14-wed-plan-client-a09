
"use client";

import { motion, useReducedMotion } from "framer-motion";

import type { IBrowseService } from "../../serviceTypes/serviceTypes";

import BrowseServiceImage from "./BrowseServiceCardImage";
import BrowseServiceInfo from "./BrowseServiceCardInfo";
import BrowseServiceMeta from "./BrowseServiceCardMeta";
import BrowseServiceCTA from "./BrowseServiceCardCTA";

interface BrowseServiceCardProps {
  service: IBrowseService;
}

const BrowseServiceCard = ({ service }: BrowseServiceCardProps) => {
  
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      className="group h-full"
    >
      <div
        className="
          relative flex h-full flex-col overflow-hidden
          rounded-2xl border border-antique-gold/25
          bg-linear-to-tl from-white via-ivory to-[#F0E4D3]
          shadow-[0_5px_24px_rgba(56,40,32,0.06)]
          transition-all duration-500
          group-hover:border-antique-gold/50
          group-hover:shadow-[0_18px_40px_rgba(56,40,32,0.13)]
          dark:border-[#514033]
          dark:from-[#30241C] dark:via-[#382A20] dark:to-[#49372B]
        "
      >
        {/* Image Section */}
        <BrowseServiceImage
          service={service}
          reduceMotion={reduceMotion}
        />

        {/* Content Section */}
        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <BrowseServiceInfo service={service} />

          {/* Divider */}
          <div className="my-4 h-px bg-linear-to-r from-antique-gold/40 via-antique-gold/15 to-transparent" />

          <BrowseServiceMeta service={service} />

          <BrowseServiceCTA serviceId={service._id} />
        </div>
      </div>
    </motion.article>
  );
};

export default BrowseServiceCard;
