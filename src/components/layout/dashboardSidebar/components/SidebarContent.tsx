"use client";

import type { UserRole } from "@/config/dashboardNavigation";
import { cn } from "@/lib/utils";

import SidebarBrand from "./SidebarBrand";
import SidebarFooter from "./SidebarFooter";
import SidebarNav from "./SidebarNav";

interface SidebarContentProps {
  role: UserRole;
  onNavigate?: () => void;
  showUserMenu?: boolean;
}

const SidebarContent = ({
  role,
  onNavigate,
  showUserMenu = false,
}: SidebarContentProps) => (
  <div
    className={cn(
      "relative flex h-full w-full flex-col overflow-hidden",
      "bg-sidebar text-sidebar-foreground",
      "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-40 before:bg-linear-to-b before:from-antique-gold/10 before:to-transparent dark:before:from-antique-gold/5",
    )}
  >
    <div className="relative z-10 flex h-full flex-col">
      <SidebarBrand role={role} />
      <SidebarNav role={role} onNavigate={onNavigate} />
      <SidebarFooter showUserMenu={showUserMenu} onNavigate={onNavigate} />
    </div>
  </div>
);

export default SidebarContent;
