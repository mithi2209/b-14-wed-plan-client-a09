

import { CheckCircle2, Clock3, XCircle, Ban } from "lucide-react";

interface BookingStatusProps {
  status: string;
}

const BookingStatus = ({ status }: BookingStatusProps) => {
  const styles = {
    pending: {
      label: "Pending",
      icon: Clock3,
      className:
        "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-400/10 dark:text-amber-300 dark:border-amber-400/20",
    },
    accepted: {
      label: "Accepted",
      icon: CheckCircle2,
      className:
        "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-400/10 dark:text-emerald-300 dark:border-emerald-400/20",
    },
    rejected: {
      label: "Rejected",
      icon: XCircle,
      className:
        "bg-red-50 text-red-700 border-red-200 dark:bg-red-400/10 dark:text-red-300 dark:border-red-400/20",
    },

    cancelled: {
      label: "Cancelled",
      icon: Ban,
      className:
        "bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-400/10 dark:text-gray-300 dark:border-gray-400/20",
    },
  };

  const current = styles[status as keyof typeof styles] ?? styles.pending;

  const Icon = current.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${current.className}`}
    >
      <Icon size={14} />
      {current.label}
    </span>
  );
};

export default BookingStatus;
