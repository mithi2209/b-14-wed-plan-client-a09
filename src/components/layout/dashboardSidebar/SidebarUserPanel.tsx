"use client";

import UserProfileDropdown from "@/features/authentication/userProfileDropDown/UserProfileDropdown";
import ProfileAvatar from "@/features/profile/components/ProfileAvatar";
import type { User } from "@/types/common";

interface SidebarUserPanelProps {
  user: User;
  role?: string | null;
  displayName: string;
  roleLabel: string | null;
  /** Drawer screens show the chevron-triggered profile dropdown. */
  showUserMenu?: boolean;
  /** Closes the drawer after a menu selection. */
  onNavigate?: () => void;
}

const SidebarUserPanel = ({
  user,
  role,
  displayName,
  roleLabel,
  showUserMenu = false,
  onNavigate,
}: SidebarUserPanelProps) => (
  <div className="flex items-center gap-3">
    <ProfileAvatar
      user={user}
      size="sm"
      className="ring-2 ring-antique-gold/50 dark:ring-antique-gold/40"
    />

    <div className="min-w-0 flex-1">
      <p className="truncate text-sm font-semibold text-sidebar-foreground">
        {displayName}
      </p>
      {roleLabel ? (
        <p className="truncate text-[11px] font-medium text-muted-foreground">
          {roleLabel}
        </p>
      ) : (
        <p className="truncate text-[11px] text-muted-foreground">
          {user.email || "Signed in"}
        </p>
      )}
    </div>

    {showUserMenu && (
      <UserProfileDropdown
        user={user}
        role={role}
        variant="chevron"
        onNavigate={onNavigate}
      />
    )}
  </div>
);

export default SidebarUserPanel;
