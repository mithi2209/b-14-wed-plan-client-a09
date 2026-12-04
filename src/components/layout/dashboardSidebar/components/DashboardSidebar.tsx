

"use client";

import { cn } from "@/lib/utils";

import SidebarContent from "./SidebarContent";

import type { UserRole } from "@/config/dashboardNavigation";

interface DashboardSidebarProps {
  role: UserRole;
  className?: string;
}

const DashboardSidebar = ({ role, className }: DashboardSidebarProps) => (
  <aside
    className={cn(
      "hidden w-64 shrink-0 border-r border-sidebar-border lg:block",
      className,
    )}
  >
    <div className="sticky top-0 h-screen">
      <SidebarContent role={role} />
    </div>
  </aside>
);

export default DashboardSidebar;
