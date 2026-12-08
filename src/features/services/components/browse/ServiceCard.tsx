
import Image from "next/image";
import type { IService } from "../../serviceTypes/serviceTypes";
import { Card } from "@/components/ui/card";

interface ServiceCardProps {
  service: IService;
}

const ServiceCard = ({ service }: ServiceCardProps) => {

  return (
    
      <Card className="flex h-full flex-col overflow-hidden rounded-xl border border-beige bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-[#514033] dark:bg-[#30241C]"
      >
        {/* className="group flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg" */}

      {/* Service Image */}

     <div className="relative aspect-video w-full overflow-hidden">
        <Image
          src={service.image}
          alt={service.serviceName}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>

      {/* Service Information */}
       <div className="flex flex-1 flex-col p-4">

        <p className="mb-2 text-sm font-medium text-amber-700">
          {service.category}
        </p>

        <h2 className="mb-3 text-lg font-semibold text-gray-900">
          {service.serviceName}
        </h2>

        <p className="mb-3 text-sm text-gray-500">
          📍 {service.location}
        </p>

         <div className="mt-auto pt-4">
          <p className="mb-4 text-lg font-bold text-gray-900">
            BDT{service.price.toLocaleString("en-US")}
            <span className="ml-1 text-sm font-normal text-gray-500">
              {service.priceType}
            </span>
          </p>

          <button
            type="button"
            className="w-full rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-700"
          >
            View Details
          </button>
        </div>

      </div>
    </Card>
  );
};

export default ServiceCard;