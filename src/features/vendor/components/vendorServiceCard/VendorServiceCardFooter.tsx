
"use client";

import Link from "next/link";
import { toast } from "sonner";

import { ArrowUpRight, Pencil } from "lucide-react";

import { motion, useReducedMotion } from "framer-motion";

import type { IVendorService } from "@/types/service";
import { formatPrice } from "../vendorUtils/vendorUtils";

import { deleteService } from "@/lib/actions/vendor-actions";
import DeleteServiceDialog from "./DeleteServiceDialog";

interface VendorServiceCardFooterProps {
  service: IVendorService;
  href?: string;
  onDeleted: () => void;
}

const VendorServiceCardFooter = ({
    service,
    href,
    onDeleted,
  }: VendorServiceCardFooterProps) => {

  const shouldReduceMotion = useReducedMotion();

  // Handle Delete Service
  const handleDelete = async () => {
    try {
      const result = await deleteService(service._id);

      toast.success(result.message);
      onDeleted();
    } 
    catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to delete service.";

      toast.error(message);
    }
  };

  return (
    <div className="mt-5 flex flex-wrap items-end justify-between gap-x-3 gap-y-4 border-t border-[#EDE4D9] pt-4 dark:border-[#514033]">
      {/* Price */}
      <div className="min-w-0">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A18C77] dark:text-[#BCA58E]">
          Starting from
        </p>

        <div className="flex items-baseline gap-1.5">
          <span className="text-[10px] font-bold tracking-wide text-antique-gold">
            BDT
          </span>

          <span className="whitespace-nowrap text-base font-bold tracking-tight text-espresso dark:text-[#F1E6D8]">
            {formatPrice(service.price)}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex w-full gap-2 sm:w-auto">
        {/* Edit Button */}
        {href && (
          <motion.div
            whileHover={shouldReduceMotion ? undefined : { y: -2 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            className="min-w-0 flex-1 sm:flex-none"
          >
            <Link
              href={href}
              className="group/edit inline-flex h-10 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#DCCBB7] bg-linear-to-r from-ivory to-[#F1E5D5] px-2.5 text-xs font-semibold text-espresso transition-all duration-300 hover:border-antique-gold hover:shadow-md dark:border-[#66503D] dark:from-[#49372B] dark:to-[#3D2D22] dark:text-[#F5EADF] dark:hover:border-antique-gold sm:w-auto sm:px-3"
            >
              <Pencil
                size={13}
                className="shrink-0 transition-transform duration-300 group-hover/edit:-rotate-12"
              />
              <span>Edit Service</span>
              <ArrowUpRight
                size={13}
                className="shrink-0 transition-transform duration-300 group-hover/edit:translate-x-0.5 group-hover/edit:-translate-y-0.5"
              />
            </Link>
          </motion.div>
        )}

        {/* Delete Button */}
        <div className="min-w-0 flex-1 sm:flex-none">
          <DeleteServiceDialog
            serviceName={service.serviceName}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </div>
  );
};

export default VendorServiceCardFooter;
