
import Link from "next/link";

import type { UserRole } from "@/config/dashboardNavigation";

interface SidebarBrandProps {
  role: UserRole;
}

const SidebarBrand = ({ role }: SidebarBrandProps) => (
  
  <div className="flex items-center border-b border-sidebar-border/80 px-5 py-5">

    <Link
      href={`/dashboard/${role}`}
      aria-label="WedPlan dashboard home"
      className="flex items-center gap-3 rounded-xl px-1 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring transition-opacity hover:opacity-90"
    >
      <span
        aria-hidden="true"
        className="relative flex size-10 shrink-0 items-center justify-center rounded-xl border border-antique-gold/30 bg-antique-gold/10"
      >
        <span className="relative flex size-7">
          <span className="absolute top-0.5 left-0 size-5 rounded-full border-2 border-antique-gold" />
          <span className="absolute top-0.5 left-2.5 size-5 rounded-full border-2 border-mocha dark:border-soft-mocha" />
        </span>
      </span>

      <span className="flex flex-col leading-tight">
        <span className="font-heading text-xl tracking-tight text-sidebar-foreground">
          Wed<span className="text-antique-gold">Plan</span>
        </span>
        <span className="text-[10px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
          Dashboard
        </span>
      </span>
    </Link>
  </div>
);

export default SidebarBrand;
