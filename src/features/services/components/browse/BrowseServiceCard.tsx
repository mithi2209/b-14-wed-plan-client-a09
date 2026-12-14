

"use client";

import Link from "next/link";
import Image from "next/image";

import type {IBrowseService} from "../../serviceTypes/serviceTypes";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight,MapPin,Sparkles,} from "lucide-react";

interface ServiceCardProps {
  service: IBrowseService;
}



const ServiceCard = ({service}: ServiceCardProps)  => {

  const reduceMotion = useReducedMotion();

  const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-BD").format(price);

  const vendorName = service.vendor?.name || "Wedding Professional";

    const cardAnimation = {
    initial: reduceMotion ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1] as const,
    },
    whileHover: reduceMotion ? undefined : { y: -5 },
  };

  return (

    <motion.article

      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={reduceMotion ? undefined : { y: -7 }}
      className="group h-full"
    >
      <div className="relative flex h-full flex-col overflow-hidden rounded-[22px]  shadow-[0_8px_28px_rgba(56,40,32,0.07)] transition-all duration-500  group-hover:shadow-[0_22px_45px_rgba(56,40,32,0.15)] dark:border-[#514033] dark:bg-[#30241C] border border-antique-gold bg-linear-to-l from-ivory to-beige dark:from-espresso dark:to-[#49372B] ">
      

        {/* Image */}
        <div className="relative aspect-5/4 overflow-hidden">
          <motion.div
            className="absolute inset-0"
            whileHover={reduceMotion ? undefined : { scale: 1.07 }}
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

          {/* Image gradient */}
          <div className="absolute inset-0 bg-linear-to-t from-dark-espresso/85 via-dark-espresso/10 to-transparent" />

          {/* Category badge */}
          <div className="absolute left-4 top-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-dark-espresso/45 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white shadow-sm backdrop-blur-md">
              <Sparkles size={11} className="text-[#E8CDA7]" />
              {service.category}
            </span>
          </div>

          {/* Image bottom details */}
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
            <div className="min-w-0">
              <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#E8CDA7]">
                WedPlan Collection
              </p>
              <h3 className="line-clamp-2 text-xl font-semibold leading-snug text-white sm:text-[22px]">
                {service.serviceName}
              </h3>
            </div>

            <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/15 text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:bg-antique-gold">
              <ArrowUpRight size={17} />
            </span>
          </div>
        </div>

        {/* Card content */}
        <div className="flex flex-1 flex-col p-5 sm:p-5">
          {/* Location */}
          <div className="mb-4 flex items-center gap-1.5 text-sm text-[#806B5A] dark:text-[#C2AD99]">
            <MapPin size={14} className="shrink-0 text-antique-gold" />
            <span className="truncate">{service.location}</span>
          </div>

          {/* Vendor and price */}
          <div className="flex items-center justify-between gap-3 border-t border-beige pt-4 dark:border-[#514033]">
            <div className="flex min-w-0 items-center gap-2.5">
              {service.vendor?.image ? (
                <Image
                  src={service.vendor.image}
                  alt={service.vendor.name}
                  width={36}
                  height={36}
                  className="size-9 rounded-full object-cover ring-2 ring-beige dark:ring-mocha"
                />
              ) : (
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-antique-gold to-mocha text-sm font-semibold text-white">
                  {/* {service.vendor?.name?.charAt(0).toUpperCase() || "V"} */}
                  {vendorName}
                </div>
              )}

              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[0.13em] text-[#A18B77] dark:text-[#BCA58E]">
                  Offered by
                </p>
                <p className="truncate text-sm font-medium text-espresso dark:text-[#F1E6D8]">
                  {service.vendor?.name || "Wedding Vendor"}
                </p>
              </div>
            </div>

            <div className="shrink-0 rounded-xl bg-linear-to-br from-[#F0E2CE] via-[#E8D4B7] to-[#D4B58E] px-3 py-2 text-right shadow-sm dark:from-mocha dark:via-[#8B6C50] dark:to-antique-gold">
              <p className="text-[9px] font-semibold uppercase tracking-wider text-mocha dark:text-[#FFF4E7]">
                Starting at
              </p>
              <p className="text-sm font-bold text-espresso dark:text-white">
                BDT {formatPrice(service.price)}
              </p>
            </div>
          </div>

          {/* Action */}
          <div className="mt-auto flex justify-end pt-5">
            <Link
              href={`/services/${service._id}`}
              className="group/button inline-flex items-center gap-2 rounded-full bg-linear-to-r from-espresso via-[#594333] to-mocha px-5 py-2.5 text-xs font-semibold tracking-wide text-ivory shadow-md shadow-espresso/10 transition-all duration-300 hover:shadow-lg hover:shadow-espresso/20 dark:from-antique-gold dark:via-[#C9AA85] dark:to-[#E0C7A6] dark:text-dark-espresso"
            >
              View Details
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );

   
};

export default ServiceCard;

