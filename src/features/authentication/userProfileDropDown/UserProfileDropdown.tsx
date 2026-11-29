"use client";

import {
  ChevronDown,
  ChevronRight,
  LayoutDashboard,
  Loader2,
  LogOut,
  Settings2,
} from "lucide-react";
import Link from "next/link";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ProfileAvatar from "@/features/profile/components/ProfileAvatar";
import { cn } from "@/lib/utils";
import type { UserProfileDropdownProps as BaseUserProfileDropdownProps } from "@/types/common";

import { formatRoleLabel, getDashboardHref } from "./profileMenuUtils";
import { useSignOut } from "./useSignOut";

interface UserProfileDropdownProps extends BaseUserProfileDropdownProps {
  /** `chevron` is used by the medium-screen sidebar panel. */
  variant?: "pill" | "chevron";
  /** Closes a parent drawer when a menu item is chosen. */
  onNavigate?: () => void;
}

const UserProfileDropdown = ({
  user,
  role,
  dashboardHref,
  profileHref,
  settingsHref,
  onSignOut,
  compact = false,
  showAvatar = true,
  variant = "pill",
  onNavigate,
}: UserProfileDropdownProps) => {
  
  const { signOut: handleSignOut, isSigningOut } = useSignOut({
    onSignOut,
    onSuccess: onNavigate,
  });

  const displayName = user.name?.trim() || "WedPlan User";
  const roleLabel = formatRoleLabel(role ?? user.role);
  const resolvedDashboardHref =
    dashboardHref ?? getDashboardHref(role ?? user.role);
  const accountHref = settingsHref ?? profileHref ?? "/profile";

  return (
    <DropdownMenu>
      {variant === "chevron" ? (
        <DropdownMenuTrigger
          aria-label={`Open profile menu for ${displayName}`}
          className="grid size-7 shrink-0 place-items-center rounded-lg border border-antique-gold/30 bg-card/70 text-mocha outline-none transition-[background-color,border-color,transform] hover:border-antique-gold/60 hover:bg-antique-gold/10 focus-visible:ring-2 focus-visible:ring-antique-gold data-popup-open:rotate-180 dark:border-antique-gold/25 dark:bg-card/60 dark:text-antique-gold dark:hover:bg-antique-gold/15"
        >
          <ChevronDown className="size-4" />
        </DropdownMenuTrigger>
      ) : (
        <DropdownMenuTrigger
          aria-label={`Open profile menu for ${displayName}`}
          className={cn(
            "group flex w-full min-w-0 max-w-full items-center gap-2 rounded-full border border-antique-gold/35 bg-card/85 py-1 pr-1.5 pl-1 text-foreground shadow-[0_2px_10px_-4px_rgba(56,40,32,0.35)] outline-none transition-[background-color,border-color,box-shadow,transform] duration-200 hover:-translate-y-px hover:border-antique-gold/70 hover:bg-card hover:shadow-[0_8px_20px_-10px_rgba(56,40,32,0.45)] focus-visible:ring-2 focus-visible:ring-antique-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background data-popup-open:border-antique-gold/70 data-popup-open:bg-secondary/60 lg:w-auto dark:border-antique-gold/25 dark:bg-card/70 dark:shadow-[0_2px_10px_-4px_rgba(0,0,0,0.6)] dark:hover:border-antique-gold/60 dark:hover:bg-card/90 dark:data-popup-open:bg-secondary/70",
            compact &&
              "w-24 justify-center sm:w-full sm:justify-start lg:w-full",
          )}
        >
          {showAvatar && (
            <ProfileAvatar
              user={user}
              size="sm"
              className={cn(
                "shrink-0 ring-antique-gold/55 dark:ring-antique-gold/40",
                compact ? "size-10 text-xs sm:size-8 sm:text-[11px]" : "size-8",
              )}
            />
          )}

          <span
            className={cn(
              "min-w-0 flex-1 truncate text-left text-xs font-semibold tracking-tight sm:text-sm lg:max-w-36 lg:flex-none",
              compact && "hidden sm:block lg:max-w-28 lg:flex-1",
            )}
          >
            {displayName}
          </span>

          <span
            aria-hidden="true"
            className={cn(
              "grid size-6 shrink-0 place-items-center rounded-full bg-secondary/70 text-mocha transition-[background-color,transform] duration-200 group-hover:bg-antique-gold/20 group-data-popup-open:rotate-180 dark:bg-secondary/80 dark:text-antique-gold dark:group-hover:bg-antique-gold/20",
              compact ? "ml-0 sm:ml-auto" : "ml-auto",
            )}
          >
            <ChevronDown className="size-3.5" />
          </span>
        </DropdownMenuTrigger>
      )}

      <DropdownMenuContent
        align="end"
        side={variant === "chevron" ? "top" : "bottom"}
        sideOffset={10}
        className="w-72 max-w-[calc(100vw-2rem)] rounded-2xl border border-antique-gold/25 bg-popover/95 p-1.5 text-popover-foreground shadow-[0_24px_60px_-24px_rgba(56,40,32,0.45)] ring-antique-gold/15 backdrop-blur-xl sm:w-80 dark:border-antique-gold/20 dark:bg-popover/95 dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)]"
      >
        {/* Identity card */}
        <div className="relative flex w-full items-center gap-3 overflow-hidden rounded-xl bg-linear-to-br from-antique-gold/15 via-secondary/60 to-transparent px-2.5 py-3 dark:from-antique-gold/12 dark:via-secondary/50">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -right-8 size-24 rounded-full bg-antique-gold/20 blur-2xl dark:bg-antique-gold/15"
          />

          <ProfileAvatar
            user={user}
            size="md"
            className="relative size-10 ring-antique-gold/60 dark:ring-antique-gold/50"
          />

          <div className="relative min-w-0 flex-1">
            <p className="truncate text-sm font-semibold tracking-tight text-foreground">
              {displayName}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {user.email || "WedPlan member"}
            </p>

            {roleLabel && (
              <span className="mt-1.5 inline-flex items-center gap-1 rounded-full border border-antique-gold/40 bg-card/70 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-mocha dark:border-antique-gold/30 dark:bg-card/60 dark:text-antique-gold">
                <span
                  aria-hidden="true"
                  className="size-1 rounded-full bg-antique-gold"
                />
                {roleLabel} account
              </span>
            )}
          </div>
        </div>

        <DropdownMenuSeparator className="mx-2 my-2 bg-border/80" />

        <DropdownMenuGroup>
          <DropdownMenuLabel className="px-2.5 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground/80">
            Account
          </DropdownMenuLabel>

          <DropdownMenuItem
            render={<Link href={resolvedDashboardHref} />}
            onClick={onNavigate}
            className="gap-3 rounded-lg px-2.5 py-2.5 text-sm font-medium transition-colors hover:bg-secondary/70 focus:bg-secondary/80 focus:text-foreground dark:hover:bg-secondary/60 dark:focus:bg-secondary/70"
          >
            <span
              aria-hidden="true"
              className="grid size-8 shrink-0 place-items-center rounded-lg bg-antique-gold/12 text-mocha transition-colors group-hover/dropdown-menu-item:bg-antique-gold/20 dark:bg-antique-gold/15 dark:text-antique-gold"
            >
              <LayoutDashboard className="size-4" />
            </span>

            <span className="flex min-w-0 flex-1 flex-col">
              <span>Dashboard</span>
              <span className="truncate text-[11px] font-normal text-muted-foreground">
                Back to your workspace
              </span>
            </span>

            <ChevronRight className="size-3.5 shrink-0 text-muted-foreground/60 opacity-0 transition-opacity group-hover/dropdown-menu-item:opacity-100" />
          </DropdownMenuItem>

          <DropdownMenuItem
            render={<Link href={accountHref} />}
            onClick={onNavigate}
            className="gap-3 rounded-lg px-2.5 py-2.5 text-sm font-medium transition-colors hover:bg-secondary/70 focus:bg-secondary/80 focus:text-foreground dark:hover:bg-secondary/60 dark:focus:bg-secondary/70"
          >
            <span
              aria-hidden="true"
              className="grid size-8 shrink-0 place-items-center rounded-lg bg-antique-gold/12 text-mocha transition-colors group-hover/dropdown-menu-item:bg-antique-gold/20 dark:bg-antique-gold/15 dark:text-antique-gold"
            >
              <Settings2 className="size-4" />
            </span>

            <span className="flex min-w-0 flex-1 flex-col">
              <span>Profile settings</span>
              <span className="truncate text-[11px] font-normal text-muted-foreground">
                Edit your personal details
              </span>
            </span>

            <ChevronRight className="size-3.5 shrink-0 text-muted-foreground/60 opacity-0 transition-opacity group-hover/dropdown-menu-item:opacity-100" />
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="mx-2 my-2 bg-border/80" />

        <DropdownMenuItem
          variant="destructive"
          onClick={handleSignOut}
          disabled={isSigningOut}
          className="gap-3 rounded-lg px-2.5 py-2.5 text-sm font-medium transition-colors hover:bg-destructive/8 focus:bg-destructive/10 dark:hover:bg-destructive/15 dark:focus:bg-destructive/20"
        >
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-lg bg-destructive/10 dark:bg-destructive/15"
          >
            {isSigningOut ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <LogOut className="size-4" />
            )}
          </span>

          <span className="flex min-w-0 flex-1 flex-col">
            <span>{isSigningOut ? "Logging out..." : "Logout"}</span>
            <span className="truncate text-[11px] font-normal text-muted-foreground">
              Sign out of WedPlan
            </span>
          </span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserProfileDropdown;
