
import { MapPin } from "lucide-react";

import type { IVendorService } from "@/types/service";

interface VendorServiceCardDetailsProps {
  service: IVendorService;
}

const VendorServiceCardDetails = ({
  service,
}: VendorServiceCardDetailsProps) => {
    
  return (
    <div className="min-w-0">
      <h3 className="line-clamp-1 text-lg font-semibold tracking-tight text-espresso transition-colors duration-300 group-hover:text-mocha dark:text-[#F5EADF] dark:group-hover:text-[#D0AD84]">
        {service.serviceName}
      </h3>

      <div className="mt-2 flex items-center gap-1.5 text-xs text-[#927D69] dark:text-[#BCA58E]">
        <MapPin
          size={13}
          className="shrink-0 text-antique-gold"
        />
        <span className="line-clamp-1">{service.location}</span>
      </div>
    </div>
  );
};

export default VendorServiceCardDetails;
