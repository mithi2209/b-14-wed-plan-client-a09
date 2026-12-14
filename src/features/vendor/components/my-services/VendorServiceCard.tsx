


"use client";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  MapPin,
  Pencil,
  Tag,
  Sparkles,
} from "lucide-react";

import { motion, useReducedMotion } from "framer-motion";

import type { IVendorService } from "@/types/service";
import { formatPrice } from "../vendorUtils/vendorUtils";

interface VendorServiceCardProps {
  service: IVendorService;
  href?: string;
}

const VendorServiceCard = ({
    service,
    href,
  }: VendorServiceCardProps) => {

  const shouldReduceMotion = useReducedMotion();

  const imageSrc =
    service.images?.[0] || service.image || service.imageUrl;

  // Show approval status before approval.
  // Show availability only after approval.
  const isApproved = service.status === "approved";

  const statusLabel = isApproved
    ? service.isActive
      ? "Active"
      : "Inactive"
    : service.status;

  const statusStyle = isApproved
    ? service.isActive
      ? "border-white/30 bg-[#253C2D]/80 text-white"
      : "border-white/30 bg-[#382820]/80 text-white"
    : service.status === "pending"
      ? "border-amber-200/50 bg-amber-100/90 text-amber-800"
      : "border-red-200/50 bg-red-100/90 text-red-800";

  return (
    
    <motion.article
      initial={
        shouldReduceMotion ? false : { opacity: 0, y: 18 }
      }
      whileInView={
        shouldReduceMotion
          ? undefined
          : { opacity: 1, y: 0 }
      }
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={
        shouldReduceMotion ? undefined : { y: -5 }
      }
      className="group relative mx-auto w-full  overflow-hidden rounded-2xl border border-beige bg-white shadow-[0_4px_18px_rgba(56,40,32,0.04)] transition-shadow duration-300 hover:border-[#CDB18F] hover:shadow-[0_14px_35px_rgba(56,40,32,0.12)] dark:border-[#514033] dark:bg-[#30241C] dark:hover:border-[#8D7056] dark:hover:shadow-[0_14px_35px_rgba(0,0,0,0.22)]"
    >
      {/* Service image */}
      <div className="relative h-45 overflow-hidden bg-linear-to-br from-beige via-[#F5EADF] to-[#D8C2A8] dark:from-[#49372B] dark:via-[#382A20] dark:to-[#604833]">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={service.serviceName}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 390px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-antique-gold">
            <Sparkles size={34} strokeWidth={1.2} />
          </div>
        )}

        {/* Image overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#211912]/55 via-transparent to-[#211912]/10" />

        {/* Status badge */}
        <div className="absolute left-3 top-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-bold capitalize tracking-wide shadow-sm backdrop-blur-md ${statusStyle}`}
          >
            <span className="size-1.5 rounded-full bg-current" />
            {statusLabel}
          </span>
        </div>

        {/* Category */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs font-medium text-white">
          <Tag size={12} />
          {service.category}
        </div>
      </div>

      {/* Card content */}
      <div className="relative p-4 sm:p-5">
        {/* Decorative accent */}
        <div className="absolute right-5 top-0 h-[2px] w-12 -translate-y-1/2 rounded-full bg-gradient-to-r from-antique-gold/30 via-antique-gold to-antique-gold/30 opacity-0 transition-all duration-500 group-hover:w-20 group-hover:opacity-100" />

        {/* Service details */}
        <div className="min-w-0">
          <h3 className="line-clamp-1 text-lg font-semibold tracking-tight text-espresso transition-colors duration-300 group-hover:text-mocha dark:text-[#F5EADF] dark:group-hover:text-[#D0AD84]">
            {service.serviceName}
          </h3>

          <div className="mt-2 flex items-center gap-1.5 text-xs text-[#927D69] dark:text-[#BCA58E]">
            <MapPin
              size={13}
              className="shrink-0 text-antique-gold"
            />
            <span className="line-clamp-1">
              {service.location}
            </span>
          </div>
        </div>

        {/* Price and edit action */}
        <div className="mt-5 flex items-end justify-between gap-3 border-t border-[#EDE4D9] pt-4 dark:border-[#514033]">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A18C77] dark:text-[#BCA58E]">
              Starting from
            </p>

            <p className="mt-1 text-lg font-bold tracking-tight text-espresso dark:text-[#F5EADF]">
              {formatPrice(service.price)}
            </p>
          </div>

          {href && (
            <motion.div
              whileHover={
                shouldReduceMotion ? undefined : { y: -2 }
              }
              whileTap={
                shouldReduceMotion ? undefined : { scale: 0.97 }
              }
              className="shrink-0"
            >
              <Link
                href={href}
                className="group/edit inline-flex h-10 items-center gap-2 rounded-xl border border-[#DCCBB7] bg-gradient-to-r from-[#FAF6EF] to-[#F1E5D5] px-3.5 text-xs font-semibold text-espresso transition-all duration-300 hover:border-antique-gold hover:shadow-md dark:border-[#66503D] dark:from-[#49372B] dark:to-[#3D2D22] dark:text-[#F5EADF] dark:hover:border-antique-gold"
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
      </div>

      {/* Animated bottom accent */}
      <div className="absolute bottom-0 left-5 right-5 h-[2px] origin-center scale-x-0 rounded-full bg-gradient-to-r from-transparent via-antique-gold to-transparent transition-transform duration-500 group-hover:scale-x-100" />
    </motion.article>
  );
};

export default VendorServiceCard;
