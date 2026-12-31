

"use client";

import Image from "next/image";
import { MapPin, Tag } from "lucide-react";
import type { IBooking } from "@/types/bookingTypes";
import BookingDetailsAnimation from "./animations/BookingDetailsAnimation";
import { formatBookingPrice } from "../../utils/bookingDetailsUtils";

interface BookingServiceInfoProps {
  booking: IBooking;
}

const BookingServiceInfo = ({ booking }: BookingServiceInfoProps) => {
  const service = booking.service;

  if (!service) return null;

  const image =
    service.images?.[0] || service.image || "/images/placeholder.jpg";

  return (
    <BookingDetailsAnimation delay={0.1}>
      <section className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] lg:grid-cols-[0.85fr_1.15fr]">
          {/* Service image */}
          <div className="relative aspect-16/10 w-full sm:aspect-16/8 md:aspect-auto md:min-h-75">
            <Image
              src={image}
              alt={service.serviceName}
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1023px) 45vw, 40vw"
              className="object-cover"
            />
          </div>

          {/* Service information */}
          <div className="flex min-w-0 flex-col justify-between gap-6 p-4 sm:p-6 lg:p-7">
            <div className="min-w-0 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-[10px] font-semibold tracking-[0.14em] text-mocha dark:text-soft-mocha sm:text-[11px]">
                  01 / SELECTED SERVICE
                </span>

                <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-xs text-secondary-foreground">
                  <Tag size={12} className="shrink-0" />
                  <span className="truncate">{service.category || "Wedding service"}</span>
                </span>
              </div>

              <h2 className="wrap-break-word font-heading text-2xl leading-tight text-espresso dark:text-ivory sm:text-3xl">
                {service.serviceName}
              </h2>

              {service.description && (
                <p className="line-clamp-3 text-sm leading-6 text-muted-foreground sm:leading-7">
                  {service.description}
                </p>
              )}

              {service.location && (
                <p className="flex min-w-0 items-start gap-2 text-xs leading-5 text-mocha dark:text-soft-mocha sm:text-sm">
                  <MapPin size={14} className="mt-0.5 shrink-0" />
                  <span className="wrap-break-word">{service.location}</span>
                </p>
              )}
            </div>

            {/* Price section */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-mocha px-4 py-3.5 dark:bg-secondary sm:px-5">
              <div className="min-w-0">
                <p className="text-[10px] font-medium tracking-[0.14em] text-white/70 dark:text-beige/70">
                  SERVICE PRICE
                </p>

                <p className="mt-1 wrap-break-word text-lg font-semibold text-white dark:text-ivory sm:text-xl">
                  {typeof service.price === "number"
                    ? formatBookingPrice(service.price)
                    : "Price unavailable"}
                </p>
              </div>

              <span className="text-xs text-white/70 dark:text-beige/70">
                Selected service
              </span>
            </div>
          </div>
        </div>
      </section>
    </BookingDetailsAnimation>
  );
};

export default BookingServiceInfo;

