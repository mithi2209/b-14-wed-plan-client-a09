
"use client";

import type { IVendorService } from "@/types/service";

import { motion, useReducedMotion } from "framer-motion";

import VendorServiceCardImage from "./VendorServiceCardImage";
import VendorServiceCardDetails from "./VendorServiceCardDetails";
import VendorServiceCardFooter from "./VendorServiceCardFooter";

interface VendorServiceCardProps {
  service: IVendorService;
  href?: string;
  onDeleted: () => void;
}

const VendorServiceCard = ({
    service,
    href,
    onDeleted,
  }: VendorServiceCardProps) => {
    
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={
        shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
      }
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={shouldReduceMotion ? undefined : { y: -5 }}
      className="group relative mx-auto w-full overflow-hidden rounded-2xl border border-beige bg-white shadow-[0_4px_18px_rgba(56,40,32,0.04)] transition-shadow duration-300 hover:border-[#CDB18F] hover:shadow-[0_14px_35px_rgba(56,40,32,0.12)] dark:border-[#514033] dark:bg-[#30241C] dark:hover:border-[#8D7056] dark:hover:shadow-[0_14px_35px_rgba(0,0,0,0.22)]"
    >
      {/* Service Image */}
      <VendorServiceCardImage service={service} />

      {/* Card Content */}
      <div className="relative p-4 sm:p-5">
        {/* Decorative Accent */}
        <div className="absolute right-5 top-0 h-0.5 w-12 -translate-y-1/2 rounded-full bg-linear-to-r from-antique-gold/30 via-antique-gold to-antique-gold/30 opacity-0 transition-all duration-500 group-hover:w-20 group-hover:opacity-100" />

        {/* Service Details */}
        <VendorServiceCardDetails service={service} />

        {/* Price and Edit Action */}
        <VendorServiceCardFooter
          service={service}
          href={href}
          onDeleted={onDeleted}
        />
      </div>

      {/* Animated Bottom Accent */}
      <div className="absolute bottom-0 left-5 right-5 h-0.5 origin-center scale-x-0 rounded-full bg-linear-to-r from-transparent via-antique-gold to-transparent transition-transform duration-500 group-hover:scale-x-100" />
    </motion.article>
  );
};

export default VendorServiceCard;



