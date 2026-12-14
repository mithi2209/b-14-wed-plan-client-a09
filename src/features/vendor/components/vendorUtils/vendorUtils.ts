

import type { ServiceStatus } from "@/types/service";

export const formatPrice = (price: number) => {
  return new Intl.NumberFormat("en-BD").format(price);
};



export const getStatusStyle = (status: ServiceStatus) => {
  switch (status) {
    case "approved":
      return "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20";

    case "pending":
      return "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20";

    case "rejected":
      return "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20";

    default:
      return "bg-stone-100 text-stone-600 border-stone-200 dark:bg-stone-500/10 dark:text-stone-300 dark:border-stone-500/20";
  }
};