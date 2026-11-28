


"use client";

import { useEffect, useState } from "react";
import { CalendarDays, CheckCircle2 } from "lucide-react";

interface DashboardInfoRowProps {
  accountStatus: string;
}

const DashboardInfoRow = ({
  accountStatus,
}: DashboardInfoRowProps) => {
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    const formattedDate = new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }).format(new Date());

    setCurrentDate(formattedDate);
  }, []);

  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#B99A75]/20 pt-4">

      {/* Current date */}
      <div className="flex items-center gap-2 text-xs text-[#705343] dark:text-[#C6B5A4]">
        <CalendarDays
          size={15}
          className="text-[#A88C75]"
        />

        <span>{currentDate || " "}</span>
      </div>

      {/* Account status */}
      <div className="flex items-center gap-2 text-xs text-[#705343] dark:text-[#C6B5A4]">
        <CheckCircle2
          size={15}
          className="text-[#A88C75]"
        />

        <span>{accountStatus}</span>
      </div>
    </div>
  );
};

export default DashboardInfoRow;
