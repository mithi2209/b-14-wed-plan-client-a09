
"use client";

import Image from "next/image";
import { Sparkles, Tag } from "lucide-react";

import type { IVendorService } from "@/types/service";

import VendorServiceCardStatusBadge from "./VendorServiceCardStatusBadge";
import { getVendorServiceStatus } from "../vendorUtils/vendorServiceCardUtils";

interface VendorServiceCardImageProps {
  service: IVendorService;
}

const VendorServiceCardImage = ({
  service,
}: VendorServiceCardImageProps) => {
  
  const imageSrc =
    service.images?.[0] || service.image || service.imageUrl;

  const { label, className } = getVendorServiceStatus(service);

  return (
    <div className="relative h-60 overflow-hidden bg-espresso">
      {imageSrc ? (
        <>
          {/* Background Image */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <Image
              src={imageSrc}
              alt=""
              fill
              aria-hidden="true"
              sizes="390px"
              className="scale-110 object-cover blur-[2px]"
            />
          </div>

          {/* Background Tint */}
          <div className="absolute inset-0 z-1 bg-black/10" />

          {/* Sharp Foreground Image */}
          <div className="absolute inset-0 z-10">
            <Image
              src={imageSrc}
              alt={service.serviceName}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 390px"
              className="object-contain"
            />
          </div>
        </>
      ) : (
        <div className="flex h-full items-center justify-center text-antique-gold">
          <Sparkles size={34} strokeWidth={1.2} />
        </div>
      )}

      {/* Image Overlay */}
      <div className="absolute inset-0 z-20 bg-linear-to-t from-dark-espresso/55 via-transparent to-dark-espresso/10" />

      {/* Status Badge */}
      <div className="absolute left-3 top-3 z-30">
        <VendorServiceCardStatusBadge
          label={label}
          className={className}
        />
      </div>

      {/* Category */}
      <div className="absolute bottom-3 left-3 z-30 flex items-center gap-1.5 text-xs font-medium text-white">
        <Tag size={12} />
        {service.category}
      </div>
    </div>
  );
};

export default VendorServiceCardImage;
