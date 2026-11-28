import type { DashboardRole, User } from "@/types/common";

export type { DashboardRole, DashboardUser, User } from "@/types/common";

export interface DashboardHeaderProps {
  title?: string;
  description?: string;
  role?: DashboardRole;
  user?: User;

  profileHref?: string;
  settingsHref?: string;
  accountStatus?: string;

  onSignOut?: () => void | Promise<void>;
}
