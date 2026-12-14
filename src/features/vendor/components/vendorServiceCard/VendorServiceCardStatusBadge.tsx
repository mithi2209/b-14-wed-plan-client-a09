

interface VendorServiceCardStatusBadgeProps {
  label: string;
  className: string;
}

const VendorServiceCardStatusBadge = ({
    label,
    className,
    }: VendorServiceCardStatusBadgeProps) => {

  return (
    
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-bold capitalize tracking-wide shadow-sm backdrop-blur-md ${className}`}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
};

export default VendorServiceCardStatusBadge;
