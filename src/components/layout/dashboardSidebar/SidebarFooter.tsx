"use client";

import { formatRoleLabel } from "@/features/authentication/userProfileDropDown/profileMenuUtils";
import { authClient } from "@/lib/auth-client";
import type { User } from "@/types/common";

import SidebarAppearance from "./SidebarAppearance";
import SidebarLogout from "./SidebarLogout";
import SidebarUserPanel from "./SidebarUserPanel";

interface SidebarFooterProps {
  /** Drawer screens use a chevron-triggered profile menu. */
  showUserMenu?: boolean;
  /** Closes the drawer after a selection from the profile menu. */
  onNavigate?: () => void;
}

const SidebarFooter = ({
  showUserMenu = false,
  onNavigate,
}: SidebarFooterProps) => {
  const { data: session } = authClient.useSession();
  const user: User = session?.user ?? { name: "WedPlan User" };

  const displayName = user.name?.trim() || "WedPlan User";
  const roleLabel = formatRoleLabel(user.role);

  return (
    <div className="border-t border-sidebar-border/80 px-4 py-4 sm:px-5">
      <div className="rounded-xl border border-sidebar-border/80 bg-sidebar-accent/30 p-3 shadow-sm dark:bg-sidebar-accent/20">
        <SidebarUserPanel
          user={user}
          role={user.role}
          displayName={displayName}
          roleLabel={roleLabel}
          showUserMenu={showUserMenu}
          onNavigate={onNavigate}
        />

        <div className="mt-3 flex items-center gap-2 border-t border-sidebar-border/70 pt-3">
          <SidebarAppearance />
          <SidebarLogout onNavigate={onNavigate} />
        </div>
      </div>
    </div>
  );
};

export default SidebarFooter;
