"use client";

import { DashboardHeader } from "@/components/layout/dashboardHeader";
import {
  DashboardMobileNav,
  DashboardSidebar,
} from "@/components/layout/dashboardSidebar";

import { useDashboardShell } from "./useDashboardShell";

interface DashboardShellProps {
  children: React.ReactNode;
}

const DashboardShell = ({ children }: DashboardShellProps) => {
  const { role, navOpen, setNavOpen, openNav } = useDashboardShell();

  return (
    <div className="min-h-screen bg-ivory dark:bg-dark-espresso lg:flex">
      <DashboardSidebar role={role} />

      <DashboardMobileNav
        role={role}
        open={navOpen}
        onOpenChange={setNavOpen}
        side="right"
        showUserMenu
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardHeader role={role} onMenuClick={openNav} />

        <main className="flex-1 px-4 pt-6 pb-4 sm:px-6 sm:pt-8 sm:pb-6 lg:px-8 lg:pt-10 lg:pb-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardShell;
