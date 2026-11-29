import type { UserRole } from "@/config/dashboardNavigation";
import type { DashboardRole } from "@/types/common";

export type { DashboardRole, DashboardUser, User } from "@/types/common";

export interface DashboardHeaderProps {
  title?: string;
  description?: string;
  role?: DashboardRole | UserRole;
  accountStatus?: string;
  onMenuClick?: () => void;
}

export interface UseDashboardHeaderResult {
  resolvedRole: DashboardRole;
  resolvedTitle: string;
  resolvedDescription: string;
}
