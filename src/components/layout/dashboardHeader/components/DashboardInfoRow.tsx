"use client";

import { CalendarDays, CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";

interface DashboardInfoRowProps {
  accountStatus: string;
}

const DashboardInfoRow = ({ accountStatus }: DashboardInfoRowProps) => {
  const [currentDate, setCurrentDate] = useState<string | null>(null);

  useEffect(() => {
    setCurrentDate(
      new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
      }).format(new Date()),
    );
  }, []);

  return (
    <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium text-muted-foreground sm:flex-nowrap">
      <span className="inline-flex shrink-0 items-center gap-1.5">
        <CalendarDays
          aria-hidden="true"
          className="size-3.5 shrink-0 text-antique-gold"
        />
        {currentDate ?? (
          <span
            aria-hidden="true"
            className="h-3 w-12 animate-pulse rounded bg-muted-foreground/20"
          />
        )}
      </span>

      <span
        aria-hidden="true"
        className="hidden h-4 w-px bg-antique-gold/30 sm:block"
      />

      <span className="inline-flex min-w-0 items-center gap-1.5 text-mocha dark:text-antique-gold">
        <CheckCircle2
          aria-hidden="true"
          className="size-3.5 shrink-0 text-antique-gold"
        />
        <span className="truncate sm:max-w-36">{accountStatus}</span>
      </span>
    </div>
  );
};

export default DashboardInfoRow;
