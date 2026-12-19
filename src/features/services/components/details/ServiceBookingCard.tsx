

"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

interface ServiceBookingCardProps {
  service: {
    price: number;
    priceType?: string;
  };
  onBook: () => void;
}

const ServiceBookingCard = ({
  service,
  onBook,
}: ServiceBookingCardProps) => {
  const reduceMotion = useReducedMotion();

  const formattedPrice = new Intl.NumberFormat("en-BD").format(
    service.price
  );

  return (
    <motion.div
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.3 }}
      className="relative overflow-hidden border border-[#DCC6A8] bg-white/75 p-6 shadow-[0_15px_50px_rgba(56,40,32,0.07)] backdrop-blur-xl dark:border-[#514033] dark:bg-[#30241C]/90 sm:p-8"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-12 -top-12 size-36 rounded-full border border-[#B99A75]/20" />

      <div className="relative">

        {/* Label */}
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A88C75]">
          <Sparkles size={15} />
          Booking Details
        </div>

        {/* Price */}
        <p className="mt-7 text-sm text-[#806B5C] dark:text-[#C2AC98]">
          Starting price
        </p>

        <div className="mt-2 flex flex-wrap items-baseline gap-2">
          <span className="text-sm font-semibold text-[#A88C75]">
            BDT
          </span>

          <span className="text-3xl font-bold tracking-tight text-[#382820] dark:text-[#FAF6EF] sm:text-4xl">
            {formattedPrice}
          </span>
        </div>

        {service.priceType && (
          <p className="mt-2 text-xs text-[#A88C75]">
            {service.priceType}
          </p>
        )}

        <div className="my-7 h-px bg-[#E5D7C6] dark:bg-[#514033]" />

        {/* Booking button */}
        <button
          type="button"
          onClick={onBook}
          className="group flex w-full items-center justify-center gap-3 bg-[#382820] px-5 py-4 text-sm font-semibold text-[#FAF6EF] transition-all duration-300 hover:bg-[#705343] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A75] focus-visible:ring-offset-2 dark:bg-[#B99A75] dark:text-[#211912] dark:hover:bg-[#D2B998] dark:focus-visible:ring-offset-[#30241C]"
        >
          <CalendarDays size={18} />
          Book This Service
          <ArrowUpRight
            size={17}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </button>

        <p className="mt-4 text-center text-xs leading-6 text-[#806B5C] dark:text-[#B9A28C]">
          Start planning your special day with this wedding professional.
        </p>

        {/* Reassurance */}
        <div className="mt-7 space-y-4">

          <div className="flex items-center gap-3">
            <CheckCircle2 size={17} className="shrink-0 text-[#A88C75]" />
            <span className="text-xs text-[#705343] dark:text-[#C2AC98]">
              Direct service booking
            </span>
          </div>

          <div className="flex items-center gap-3">
            <ShieldCheck size={17} className="shrink-0 text-[#A88C75]" />
            <span className="text-xs text-[#705343] dark:text-[#C2AC98]">
              Connect with your wedding vendor
            </span>
          </div>

        </div>

      </div>
    </motion.div>
  );
};

export default ServiceBookingCard;
