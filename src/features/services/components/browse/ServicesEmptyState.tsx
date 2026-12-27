import { CalendarHeart } from "lucide-react";
import EmptyState from "@/components/shared/EmptyState";

import type { ServicesEmptyStateProps } from "../../serviceTypes/serviceTypes";

const ServicesEmptyState = ({
  eyebrow = "Coming soon",
  title = "No services available yet",
  description = "Our vendors are preparing something special. Please check back soon for beautiful wedding services.",
  icon = CalendarHeart,
  onRetry,
  retryLabel = "Try again",
}: ServicesEmptyStateProps) => {

  return (
    <EmptyState
      eyebrow={eyebrow}
      title={title}
      description={description}
      icon={icon}
      className="mx-4 lg:mx-auto  my-12 max-w-2xl sm:my-16 "
    >
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-7 inline-flex min-h-11 items-center justify-center rounded-full bg-espresso px-6 py-2.5 text-sm font-semibold text-ivory shadow-lg shadow-espresso/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-espresso/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:bg-antique-gold dark:text-dark-espresso dark:shadow-antique-gold/20 dark:hover:bg-antique-gold/90"
        >
          {retryLabel}
        </button>
      ) : null}
    </EmptyState>
  );
};

export default ServicesEmptyState;
