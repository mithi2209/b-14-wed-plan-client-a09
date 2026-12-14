
"use client";

import Image from "next/image";

import type { IBrowseService } from "../../serviceTypes/serviceTypes";

interface BrowseServiceCardMetaProps {
  service: IBrowseService;
}

const BrowseServiceCardMeta = ({ service }: BrowseServiceCardMetaProps) => {
  const vendorName = service.vendor?.name || "Wedding Professional";

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-BD").format(price);

  return (
    <div className="flex items-center justify-between gap-3">
      {/* Vendor */}
      <div className="flex min-w-0 items-center gap-2.5">
        {service.vendor?.image ? (
          <Image
            src={service.vendor.image}
            alt={vendorName}
            width={36}
            height={36}
            className="
              size-9 shrink-0 rounded-full
              border border-antique-gold/30
              object-cover
            "
          />
        ) : (
          <div
            className="
              flex size-9 shrink-0 items-center justify-center
              rounded-full
              bg-linear-to-br from-antique-gold to-mocha
              text-sm font-semibold text-white
            "
          >
            {vendorName.charAt(0).toUpperCase()}
          </div>
        )}

        <div className="min-w-0">
          <p className="text-[9px] uppercase tracking-[0.13em] text-[#A18B77] dark:text-[#BCA58E]">
            Vendor
          </p>

          <p className="truncate text-xs font-semibold text-espresso dark:text-[#F1E6D8]">
            {vendorName}
          </p>
        </div>
      </div>

      {/* Price */}
      <div className="shrink-0 text-right">
        <p className="mb-1 text-[9px] font-medium uppercase tracking-[0.13em] text-[#A18B77] dark:text-[#BCA58E]">
          Starting from
        </p>

        <div className="flex items-baseline justify-end gap-1.5">
          <span className="text-[10px] font-bold tracking-wide text-antique-gold">
            BDT
          </span>

          <span className="whitespace-nowrap text-base font-bold tracking-tight text-espresso dark:text-[#F1E6D8]">
            {formatPrice(service.price)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default BrowseServiceCardMeta;
