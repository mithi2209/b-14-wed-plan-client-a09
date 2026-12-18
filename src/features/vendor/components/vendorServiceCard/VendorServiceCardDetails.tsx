
import { MapPin, Tag } from "lucide-react";

import type { IVendorService } from "@/types/service";

interface VendorServiceCardDetailsProps {
  service: IVendorService;
}

const VendorServiceCardDetails = ({
  service,
}: VendorServiceCardDetailsProps) => {
    
  return (
    <div className="min-w-0">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
        <h3 className="line-clamp-2 min-w-0 text-[1.05rem] font-semibold leading-snug tracking-tight text-espresso transition-colors duration-300 group-hover:text-mocha dark:text-[#F5EADF] dark:group-hover:text-[#D0AD84] sm:text-lg">
          {service.serviceName}
        </h3>

        <div className="inline-flex w-fit max-w-full items-center gap-1 self-start rounded-full border border-[#E8DDD0] bg-[#FBF7F2] px-2.5 py-1 text-[10px] font-medium text-[#7E6A57] dark:border-[#5A4636] dark:bg-[#3A2C22] dark:text-[#D8C5B1] sm:max-w-[42%] sm:shrink-0">
          <Tag size={11} className="shrink-0 text-antique-gold" />
          <span className="truncate">{service.category}</span>
        </div>
      </div>

      <div className="mt-2.5 flex items-center gap-1.5 text-xs text-[#927D69] dark:text-[#BCA58E]">
        <MapPin
          size={13}
          className="shrink-0 text-antique-gold"
        />
        <span className="truncate">{service.location}</span>
      </div>
    </div>
  );
};

export default VendorServiceCardDetails;


