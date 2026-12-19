
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MapPin, Tag, Heart } from "lucide-react";

interface ServiceOverviewProps {
  service: {
    serviceName: string;
    category: string;
    location: string;
    description: string;
  };
}

const ServiceOverview = ({ service }: ServiceOverviewProps) => {
    
  const reduceMotion = useReducedMotion();

  return (
    <section>
      {/* Category and favorite-style decoration */}
      <div className="flex flex-wrap items-center justify-between gap-4">

        <span className="inline-flex items-center gap-2 border border-[#DCC6A8] bg-beige/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-mocha dark:border-mocha dark:bg-[#30241C] dark:text-[#D2B998]">
          <Tag size={14} />
          {service.category}
        </span>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-2 text-antique-gold"
        >
          <Heart size={17} strokeWidth={1.4} />
          <span className="text-xs tracking-wider">
            MADE FOR YOUR SPECIAL DAY
          </span>
        </motion.div>
      </div>

      {/* Title */}
      <h1 className="mt-6 max-w-3xl font-heading text-3xl leading-tight text-espresso dark:text-ivory sm:text-4xl lg:text-5xl">
        {service.serviceName}
      </h1>

      {/* Location */}
      <div className="mt-5 flex items-center gap-2 text-sm text-[#806B5C] dark:text-[#C2AC98]">
        <MapPin size={17} className="shrink-0 text-antique-gold" />
        <span>{service.location}</span>
      </div>

      {/* Decorative line */}
      <div className="mt-8 flex items-center gap-3">
        <div className="h-px w-12 bg-antique-gold" />
        <span className="font-heading text-sm text-soft-mocha">
          The Details
        </span>
      </div>

      {/* Description */}
      <div className="mt-5">
        <h2 className="text-xl font-semibold text-espresso dark:text-ivory sm:text-2xl">
          About This Service
        </h2>

        <p className="mt-4 whitespace-pre-line text-sm leading-8 text-[#806B5C] dark:text-[#C2AC98] sm:text-base">
          {service.description}
        </p>
      </div>
    </section>
  );
};

export default ServiceOverview;
