import {
  BriefcaseBusiness,
  CalendarDays,
  CreditCard,
  House,
  LayoutDashboard,
  type LucideIcon,
  Plus,
  Receipt,
  Search,
  UserRound,
  Users,
} from "lucide-react";

const icons = {
  House,
  LayoutDashboard,
  CalendarDays,
  Search,
  UserRound,
  BriefcaseBusiness,
  Plus,
  CreditCard,
  Users,
  Receipt,
} satisfies Record<string, LucideIcon>;

export type SidebarIconName = keyof typeof icons;

/** Maps the icon names stored in the navigation config to Lucide components. */
export const getSidebarIcon = (name: string): LucideIcon =>
  icons[name as SidebarIconName] ?? LayoutDashboard;
