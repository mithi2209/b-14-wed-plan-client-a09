

"use client";

import Link from "next/link";

import { ArrowUpRight, Pencil } from "lucide-react";

import { motion, useReducedMotion } from "framer-motion";

import type { IVendorService } from "@/types/service";
import { formatPrice } from "../vendorUtils/vendorUtils";

interface VendorServiceCardFooterProps {
  service: IVendorService;
  href?: string;
}

const VendorServiceCardFooter = ({
  service,
  href,
}: VendorServiceCardFooterProps) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="mt-5 flex items-end justify-between gap-3 border-t border-[#EDE4D9] pt-4 dark:border-[#514033]">
      {/* Price */}
      <div className="min-w-0">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A18C77] dark:text-[#BCA58E]">
          Starting from
        </p>

        <span className="text-[10px] font-bold tracking-wide text-antique-gold mr-1.5">
          BDT
        </span>

        <span className="whitespace-nowrap text-base font-bold tracking-tight text-espresso dark:text-[#F1E6D8]">
          {formatPrice(service.price)}
        </span>
      </div>

      {/* Edit Button */}
      {href && (
        <motion.div
          whileHover={shouldReduceMotion ? undefined : { y: -2 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
          className="shrink-0"
        >
          <Link
            href={href}
            className="group/edit inline-flex h-10 items-center gap-2 rounded-xl border border-[#DCCBB7] bg-linear-to-r from-ivory to-[#F1E5D5] px-3.5 text-xs font-semibold text-espresso transition-all duration-300 hover:border-antique-gold hover:shadow-md dark:border-[#66503D] dark:from-[#49372B] dark:to-[#3D2D22] dark:text-[#F5EADF] dark:hover:border-antique-gold"
          >
            <Pencil
              size={13}
              className="transition-transform duration-300 group-hover/edit:-rotate-12"
            />
            Edit Service
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover/edit:translate-x-0.5 group-hover/edit:-translate-y-0.5"
            />
          </Link>
        </motion.div>
      )}
    </div>
  );
};

export default VendorServiceCardFooter;
