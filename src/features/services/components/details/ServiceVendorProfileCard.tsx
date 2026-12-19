"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { BriefcaseBusiness, UserRound } from "lucide-react";

interface ServiceVendorCardProps {
  vendor: {
    name?: string;
    image?: string;
  } | null;
}

const ServiceVendorProfileCard = ({ vendor }: ServiceVendorCardProps) => {
  
  const reduceMotion = useReducedMotion();

  const vendorName = vendor?.name || "Wedding Professional";

  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center bg-beige text-mocha dark:bg-[#49372B] dark:text-[#D2B998]">
          <BriefcaseBusiness size={19} />
        </div>

        <div>
          <h2 className="text-xl font-semibold text-espresso dark:text-ivory">
            Meet Your Vendor
          </h2>

          <p className="mt-1 text-xs text-soft-mocha">
            The professional behind this service
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 border border-[#E5D7C6] bg-white/50 p-5 dark:border-[#49372B] dark:bg-[#30241C]/60 sm:flex-row sm:items-center sm:p-6">
        {/* Vendor avatar */}
        <div className="relative flex size-19 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-antique-gold/50 bg-beige text-mocha dark:bg-[#49372B] dark:text-[#D2B998]">
          {vendor?.image ? (
            <Image
              src={vendor.image}
              alt={vendorName}
              fill
              sizes="76px"
              className="object-cover"
            />
          ) : (
            <span className="text-2xl font-semibold">
              {vendorName.charAt(0).toUpperCase()}
            </span>
          )}
        </div>

        {/* Vendor details */}
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-semibold text-espresso dark:text-ivory">
            {vendorName}
          </h3>

          <div className="mt-2 flex items-center gap-2 text-sm text-[#806B5C] dark:text-[#C2AC98]">
            <UserRound size={15} className="text-soft-mocha" />
            Wedding Service Provider
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default ServiceVendorProfileCard;
