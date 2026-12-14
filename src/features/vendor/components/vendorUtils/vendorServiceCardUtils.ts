
import type { IVendorService } from "@/types/service";

export const getVendorServiceStatus = (service: IVendorService) => {
  
  const isApproved = service.status === "approved";

  const label = isApproved
    ? service.isActive
      ? "Active"
      : "Inactive"
    : service.status;

  const className = isApproved
    ? service.isActive
      ? "border-white/30 bg-[#253C2D]/80 text-white"
      : "border-white/30 bg-[#382820]/80 text-white"
    : service.status === "pending"
      ? "border-amber-200/50 bg-amber-100/90 text-amber-800"
      : "border-red-200/50 bg-red-100/90 text-red-800";

  return { label, className };
};
