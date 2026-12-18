"use client";

import Link from "next/link";
import { toast } from "sonner";
import { useState } from "react";

import { ArrowUpRight, Pencil, Power } from "lucide-react";

import { motion, useReducedMotion } from "framer-motion";

import type { IVendorService } from "@/types/service";
import { formatPrice } from "../vendorUtils/vendorUtils";

import DeleteServiceDialog from "./DeleteServiceDialog";
import {
  deleteService,
  updateServiceAvailability,
} from "@/lib/actions/vendor-actions";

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

  // Keep track of the current availability
  const [isActive, setIsActive] = useState(service.isActive);
  // Track whether the availability request is processing
  const [updatingAvailability, setUpdatingAvailability] = useState(false);

  // Handle availability changes
  const handleAvailabilityChange = async () => {
    const newAvailability = !isActive;

    try {
      setUpdatingAvailability(true);

      const result = await updateServiceAvailability(
        service._id,
        newAvailability,
      );

      // Update the UI after successful API response
      setIsActive(newAvailability);

      toast.info(result.message);
    } 
    catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Failed to update availability.";

      toast.error(message);
    } 
    finally {
      setUpdatingAvailability(false);
    }
  };

  // Handle Delete Service
  const handleDelete = async () => {
    try {
      const result = await deleteService(service._id);

      toast.success(result.message);
      onDeleted();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to delete service.";

      toast.error(message);
    }
  };

  return (
    <div className="mt-4 border-t border-[#EDE4D9] pt-3.5 dark:border-[#514033]">
      {/* Price + Availability */}
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A18C77] dark:text-[#BCA58E]">
            Starting from
          </p>

          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="text-[10px] font-bold tracking-wide text-antique-gold">
              BDT
            </span>

            <span className="whitespace-nowrap text-lg font-bold tracking-tight text-espresso dark:text-[#F1E6D8]">
              {formatPrice(service.price)}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAvailabilityChange}
          disabled={updatingAvailability}
          aria-label={`Make service ${isActive ? "unavailable" : "available"}`}
          aria-pressed={isActive}
          className={`inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg px-3 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto ${
            isActive
              ? "bg-green-50 text-green-700 hover:bg-green-100 dark:bg-green-950 dark:text-green-300"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-[#49372B] dark:text-[#D8C5B1]"
          }`}
        >
          <Power size={14} />

          {updatingAvailability
            ? "Updating..."
            : isActive
              ? "Available"
              : "Unavailable"}
        </button>
      </div>

      <p className="mt-2 text-[11px] leading-relaxed text-[#A18C77] dark:text-[#BCA58E]">
        {isActive ? "Visible to customers." : "Hidden from customers."}
      </p>

      {/* Action Buttons */}
      <div className="mt-3 grid grid-cols-2 gap-2">
        {/* Edit Button */}
        {href && (
          <motion.div
            whileHover={shouldReduceMotion ? undefined : { y: -2 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            className="min-w-0"
          >
            <Link
              href={href}
              className="group/edit inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-[#DCCBB7] bg-linear-to-r from-ivory to-[#F1E5D5] px-3 text-xs font-semibold text-espresso transition-all duration-300 hover:border-antique-gold hover:shadow-md dark:border-[#66503D] dark:from-[#49372B] dark:to-[#3D2D22] dark:text-[#F5EADF] dark:hover:border-antique-gold"
            >
              <Pencil
                size={13}
                className="shrink-0 transition-transform duration-300 group-hover/edit:-rotate-12"
              />
              <span className="truncate">Edit</span>
              <ArrowUpRight
                size={14}
                className="shrink-0 transition-transform duration-300 group-hover/edit:translate-x-0.5 group-hover/edit:-translate-y-0.5"
              />
            </Link>
          </motion.div>
        )}

        {/* Delete Button */}
        <div className={href ? "min-w-0" : "col-span-2 min-w-0"}>
          <DeleteServiceDialog
            serviceName={service.serviceName}
            onDelete={handleDelete}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );




};

export default VendorServiceCardFooter;
