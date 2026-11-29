"use client";

import { Loader2, LogOut } from "lucide-react";

import { useSignOut } from "@/features/authentication/userProfileDropDown/useSignOut";

interface SidebarLogoutProps {
  /** Closes the drawer after signing out. */
  onNavigate?: () => void;
}

const SidebarLogout = ({ onNavigate }: SidebarLogoutProps) => {
  const { signOut, isSigningOut } = useSignOut({ onSuccess: onNavigate });

  return (
    <button
      type="button"
      onClick={signOut}
      disabled={isSigningOut}
      aria-label={isSigningOut ? "Logging out" : "Logout"}
      title={isSigningOut ? "Logging out..." : "Logout"}
      className="inline-flex h-9 min-w-0 flex-1 items-center justify-center gap-2 rounded-lg border border-sidebar-border/80 bg-card/70 px-3 text-xs font-medium text-sidebar-foreground shadow-none transition-colors hover:border-destructive/40 hover:bg-destructive/10 hover:text-destructive focus-visible:ring-sidebar-ring focus-visible:ring-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60 dark:bg-card/50"
    >
      {isSigningOut ? (
        <Loader2 className="size-4 shrink-0 animate-spin" />
      ) : (
        <LogOut className="size-4 shrink-0" />
      )}
      <span className="truncate">
        {isSigningOut ? "Logging out..." : "Logout"}
      </span>
    </button>
  );
};

export default SidebarLogout;
