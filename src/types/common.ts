// Shared application types.
// All user-related type declarations live here so components don't repeat them.

/** Roles used by the dashboard navigation config (lower-case). */
export type UserRole = "customer" | "vendor" | "admin";

/** Roles as they are displayed in the dashboard header. */
export type DashboardRole = "Customer" | "Vendor" | "Admin";

/** Minimal user shape shared by the session, navbar and profile components. */
export interface User {
  id?: string | null;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role?: string | null;
}

/** Backwards-compatible alias used by the dashboard header. */
export type DashboardUser = User;

export interface UserProfileDropdownProps {
  user: User;
  role?: string | null;
  dashboardHref?: string;
  profileHref?: string;
  settingsHref?: string;
  onSignOut?: () => void | Promise<void>;
  /** Hide the name on small screens (useful in compact header bars). */
  compact?: boolean;
  /** Hide the trigger avatar (used by the dashboard header). */
  showAvatar?: boolean;
}
