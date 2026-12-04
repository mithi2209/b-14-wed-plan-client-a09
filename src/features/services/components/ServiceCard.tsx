import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Service } from "../serviceTypes/serviceTypes";

interface ServiceCardProps {
  service: Service;
}

const formatPrice = (price: number) => {
  if (Number.isNaN(price)) return "0";
  return price.toLocaleString("en-US");
};

const ServiceCard = ({ service }: ServiceCardProps) => {
  const detailsHref = `/services/${service._id}`;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-border/60 bg-card shadow-[0_10px_40px_-24px_rgba(56,40,32,0.28)] transition-all duration-500 ease-out hover:-translate-y-2 hover:border-antique-gold/35 hover:shadow-[0_28px_60px_-28px_rgba(56,40,32,0.38)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      {/* Image */}
      <div className="relative aspect-[4/3.8] overflow-hidden bg-muted">
        <Image
          src={service.image}
          alt={service.serviceName}
          fill
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
        />

        {/* Overlays */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark-espresso/60 via-dark-espresso/5 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(250,246,239,0.14)_0%,transparent_45%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none" />

        {/* Category badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className="inline-flex items-center rounded-full border border-white/25 bg-ivory/92 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-espresso uppercase shadow-sm backdrop-blur-md">
            {service.category}
          </span>
        </div>

        {/* Hover reveal label */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex translate-y-3 items-end p-4 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ivory/95 px-3.5 py-2 text-[11px] font-semibold tracking-[0.12em] text-espresso uppercase shadow-sm backdrop-blur-sm">
            Explore service
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="relative flex flex-1 flex-col p-5 sm:p-6">
        <div className="pointer-events-none absolute top-0 right-6 left-6 h-px bg-gradient-to-r from-transparent via-antique-gold/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none" />

        <div className="flex-1">
          <p className="flex items-center gap-1.5 text-[13px] text-muted-foreground">
            <MapPin
              className="size-3.5 shrink-0 text-antique-gold"
              aria-hidden="true"
            />
            <span className="truncate">{service.location}</span>
          </p>

          <h2 className="mt-3 font-heading text-[1.45rem] leading-snug text-foreground transition-colors duration-300 group-hover:text-mocha dark:group-hover:text-antique-gold">
            <Link
              href={detailsHref}
              className="rounded-sm outline-none before:absolute before:inset-0 focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            >
              <span className="relative">{service.serviceName}</span>
            </Link>
          </h2>
        </div>

        <div className="mt-5 flex items-end justify-between gap-4 border-t border-border/70 pt-4">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              Starting from
            </p>
            <div className="mt-1.5 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
              <span className="text-sm font-medium tracking-wide text-antique-gold">
                BDT
              </span>
              <span className="text-[1.35rem] font-semibold tracking-tight text-foreground">
                {formatPrice(service.price)}
              </span>
              {service.priceType && (
                <span className="text-xs font-medium text-muted-foreground">
                  / {service.priceType}
                </span>
              )}
            </div>
          </div>

          <span
            className={cn(
              "relative inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-antique-gold/30 bg-background text-espresso",
              "transition-all duration-300 ease-out",
              "group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-antique-gold/60 group-hover:bg-antique-gold group-hover:text-dark-espresso group-hover:shadow-[0_8px_20px_-10px_rgba(185,154,117,0.9)]",
              "dark:text-antique-gold dark:group-hover:text-dark-espresso",
              "motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
            )}
            aria-hidden="true"
          >
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-[-8deg] motion-reduce:transition-none" />
          </span>
        </div>
      </div>
    </article>
  );
};

export default ServiceCard;

