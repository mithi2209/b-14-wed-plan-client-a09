
import { MapPin } from "lucide-react";

import type { IBrowseService } from "../../serviceTypes/serviceTypes";

interface BrowseServiceCardInfoProps {
  service: IBrowseService;
}

const BrowseServiceCardInfo = ({ service }: BrowseServiceCardInfoProps) => {
  return (
    <div>
      <h3
        className="
          line-clamp-1 text-lg font-semibold tracking-tight
          text-espresso transition-colors duration-300
          group-hover:text-mocha
          dark:text-[#F5E9DB]
          dark:group-hover:text-[#D9B991]
        "
      >
        {service.serviceName}
      </h3>

      <div className="mt-2 flex min-w-0 items-center gap-1.5 text-xs text-[#8B7765] dark:text-[#BDA993]">
        <MapPin size={13} className="shrink-0 text-antique-gold" />

        <span className="truncate">{service.location}</span>
      </div>
    </div>
  );
};

export default BrowseServiceCardInfo;
