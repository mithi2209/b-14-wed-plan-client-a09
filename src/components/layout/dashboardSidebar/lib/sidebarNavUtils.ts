import type {
  dashboardNavigation,
  UserRole,
} from "@/config/dashboardNavigation";

export type SidebarNavigationItem =
  (typeof dashboardNavigation)[UserRole][number];

export const isLinkActive = (pathname: string, href: string, role: UserRole) =>
  pathname === href ||
  (href === `/dashboard/${role}` && pathname === "/dashboard");
