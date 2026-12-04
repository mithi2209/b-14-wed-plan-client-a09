
"use client";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { UserRole } from "@/config/dashboardNavigation";

import SidebarContent from "./SidebarContent";

interface DashboardMobileNavProps {
  role: UserRole;
  open: boolean;
  onOpenChange: (open: boolean) => void;

  /** The drawer slides in from the right on every screen below lg. */
  side?: "left" | "right";
  /** Drawer screens get a chevron-triggered profile menu in the footer. */
  showUserMenu?: boolean;
}

const DashboardMobileNav = ({
  role,
  open,
  onOpenChange,
  side = "right",
  showUserMenu = false,
}: DashboardMobileNavProps) => (

  <Sheet open={open} onOpenChange={onOpenChange}>
    
    <SheetContent
      side={side}
      className="w-72 border-sidebar-border bg-sidebar p-0 text-sidebar-foreground sm:w-80"
    >
      <SheetHeader className="sr-only">
        <SheetTitle>Dashboard navigation</SheetTitle>
        <SheetDescription>Browse your workspace pages.</SheetDescription>
      </SheetHeader>

      <SidebarContent
        role={role}
        onNavigate={() => onOpenChange(false)}
        showUserMenu={showUserMenu}
      />
    </SheetContent>
  </Sheet>
);

export default DashboardMobileNav;
