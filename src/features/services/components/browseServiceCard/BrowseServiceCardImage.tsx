
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

import type { IBrowseService } from "../../serviceTypes/serviceTypes";

interface BrowseServiceCardImageProps {
  service: IBrowseService;
  reduceMotion: boolean | null;
}

const BrowseServiceCardImage = ({
  service,
  reduceMotion,
}: BrowseServiceCardImageProps) => {
  return (
    <div className="relative aspect-5/4 overflow-hidden">
      {/* Service Image */}
      <motion.div
        className="absolute inset-0"
        whileHover={reduceMotion ? undefined : { scale: 1.06 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <Image
          src={service.image}
          alt={service.serviceName}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </motion.div>

      {/* Image Gradient */}
      <div className="absolute inset-0 bg-linear-to-t from-dark-espresso/65 via-transparent to-dark-espresso/10" />

      {/* Category Badge */}
      <div className="absolute left-3 top-3">
        <span
          className="
            inline-flex items-center gap-1
            rounded-md border border-white/20
            bg-dark-espresso/50
            px-2 py-1
            text-[9px] font-medium tracking-wide
            text-white backdrop-blur-md
          "
        >
          <Sparkles size={9} className="text-[#E8CDA7]" />
          {service.category}
        </span>
      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-0 h-1 w-full bg-linear-to-r from-antique-gold via-[#E8D0AD] to-transparent" />
    </div>
  );
};

export default BrowseServiceCardImage;
