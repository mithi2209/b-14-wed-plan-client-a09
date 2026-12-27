"use client";

import { usePathname } from "next/navigation";

import {
  dashboardNavigation,
  type UserRole,
} from "@/config/dashboardNavigation";

import { isLinkActive } from "../utils/sidebarNavUtils";
import SidebarNavItem from "./SidebarNavItem";

interface SidebarNavProps {
  role: UserRole;
  onNavigate?: () => void;
}

const SidebarNav = ({ role, onNavigate }: SidebarNavProps) => {
  const pathname = usePathname();
  const items = dashboardNavigation[role];

  return (
    <section
      aria-label={`${role} dashboard`}
      className="min-h-0 flex-1 overflow-y-auto px-3 py-4 sm:px-4 sm:py-5"
    >
      <p className="px-3 pb-2 text-[10px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
        Menu
      </p>

      <ul className="flex flex-col gap-1.5">
        {items.map((item) => (
          <SidebarNavItem
            key={item.href}
            item={item}
            active={isLinkActive(pathname, item.href, role)}
            onNavigate={onNavigate}
          />
        ))}
      </ul>
    </section>
  );
};

export default SidebarNav;
