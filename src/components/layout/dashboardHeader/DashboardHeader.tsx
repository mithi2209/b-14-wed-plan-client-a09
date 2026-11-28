"use client";

import ThemeToggle from "@/components/shared/ThemeToggle";
import UserProfileDropdown from "@/features/authentication/userProfileDropDown/UserProfileDropdown";
import { authClient } from "@/lib/auth-client";
import type { DashboardRole, User } from "@/types/common";

import DashboardInfoRow from "./DashboardInfoRow";
import type { DashboardHeaderProps } from "./dashboardHeaderTypes";

const toDashboardRole = (role?: string | null): DashboardRole => {
  const normalizedRole = role?.trim().toLowerCase();

  if (normalizedRole === "vendor" || normalizedRole === "admin") {
    return `${normalizedRole[0].toUpperCase()}${normalizedRole.slice(
      1,
    )}` as DashboardRole;
  }

  return "Customer";
};

const DashboardHeader = ({
  title = "Dashboard",
  description,
  role,
  user,
  profileHref = "/profile",
  settingsHref = "/profile",
  accountStatus = "Account active",
  onSignOut,
}: DashboardHeaderProps) => {
  const { data: session } = authClient.useSession();
  const sessionUser = session?.user;

  // Fall back to the live session so the header works without explicit props.
  const resolvedUser: User = user ?? sessionUser ?? { name: "WedPlan User" };
  const resolvedRole = role ?? toDashboardRole(sessionUser?.role);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#B99A75]/20 bg-[#FAF6EF]/95 backdrop-blur-xl dark:border-[#B99A75]/15 dark:bg-[#211912]/95">
      <div className="w-full px-4 py-5 sm:px-6 lg:px-8">
        {/* Main header */}
        <div className="flex items-start justify-between gap-4">
          {/* Page information */}
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-soft-mocha sm:text-xs">
              <span>Your Workspace</span>
              <span className="text-antique-gold">/</span>

              <span>{resolvedRole}</span>

            </div>

            <h1 className="font-heading text-3xl leading-tight text-[#382820] dark:text-[#FAF6EF] sm:text-4xl">
              {title}
            </h1>

            {description && (
              <p className="mt-2 max-w-xl text-xs leading-relaxed text-[#705343] dark:text-[#C6B5A4] sm:text-sm">
                {description}
              </p>
            )}
          </div>

          {/* Header actions */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <ThemeToggle />

            <UserProfileDropdown
              user={resolvedUser}
              role={resolvedRole}
              profileHref={profileHref}
              settingsHref={settingsHref}
              onSignOut={onSignOut}
            />
          </div>
        </div>

        {/* Date and account information */}
        <DashboardInfoRow accountStatus={accountStatus} />
      </div>
    </header>
  );
};

export default DashboardHeader;
