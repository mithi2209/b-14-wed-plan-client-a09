import Link from "next/link";

import { cn } from "@/lib/utils";

import { getSidebarIcon } from "../utils/sidebarIcons";
import type { SidebarNavigationItem } from "../utils/sidebarNavUtils";

interface SidebarNavItemProps {
  item: SidebarNavigationItem;
  active: boolean;
  onNavigate?: () => void;
}

const SidebarNavItem = ({ item, active, onNavigate }: SidebarNavItemProps) => {
  const Icon = getSidebarIcon(item.icon);

  return (
    <li>
      <Link
        href={item.href}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        className={cn(
          "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
          "focus-visible:ring-sidebar-ring focus-visible:ring-2 focus-visible:outline-none",
          active
            ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
            : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        )}
      >
        <span
          className={cn(
            "grid size-8 shrink-0 place-items-center rounded-lg transition-colors",
            active
              ? "bg-sidebar-primary-foreground/15"
              : "bg-antique-gold/10 group-hover:bg-antique-gold/15",
          )}
        >
          <Icon
            aria-hidden="true"
            className={cn(
              "size-4.5",
              active ? "text-sidebar-primary-foreground" : "text-antique-gold",
            )}
          />
        </span>
        <span className="truncate">{item.label}</span>
      </Link>
    </li>
  );
};

export default SidebarNavItem;
