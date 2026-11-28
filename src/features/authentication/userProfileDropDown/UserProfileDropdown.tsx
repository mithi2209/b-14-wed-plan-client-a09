

"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ChevronDown, LayoutDashboard, LogOut, Settings2 } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { authClient } from "@/lib/auth-client";

import type { UserProfileDropdownProps } from "@/types/common";

import ProfileAvatar from "@/features/profile/components/ProfileAvatar";


// role based dashboard 
const getDashboardHref = (role?: string | null) => {

  const normalizedRole = role?.trim().toLowerCase();

  if (normalizedRole === "vendor" || normalizedRole === "admin") {
    return `/dashboard/${normalizedRole}`;
  }

  return "/dashboard/customer";
};

const UserProfileDropdown = ({
    user,
    role,
    dashboardHref,
    profileHref,
    settingsHref,
    onSignOut,
  }: UserProfileDropdownProps) => {

  const router = useRouter();

  const [isSigningOut, setIsSigningOut] = useState(false);

  const displayName = user.name?.trim() || "WedPlan User";

  const resolvedDashboardHref =
    dashboardHref ?? getDashboardHref(role ?? user.role);

  const accountHref = settingsHref ?? profileHref ?? "/profile";

  // handle sign out
  const handleSignOut = async () => {
    try {
      setIsSigningOut(true);

      if (onSignOut) {
        await onSignOut();
      } 
      else {
        const { error } = await authClient.signOut();

        if (error) {
          throw new Error(error.message || "Failed to log out.");
        }

        router.push("/");
      }

      toast.success("Logged out successfully.");
    } 
    catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to log out. Please try again.",
      );
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <DropdownMenu>

      <DropdownMenuTrigger
        aria-label={`Open profile menu for ${displayName}`}
        className="group flex w-full max-w-full items-center gap-2 rounded-full border border-antique-gold/30 bg-card/80 py-1 pr-2 pl-1 text-foreground shadow-sm outline-none transition-colors hover:border-antique-gold/60 hover:bg-secondary/70 focus-visible:ring-2 focus-visible:ring-ring data-popup-open:border-antique-gold/60 data-popup-open:bg-secondary/70 lg:w-auto"
      >
        <ProfileAvatar user={user} size="sm" className="size-8 shrink-0" />

        <span className="min-w-0 flex-1 truncate text-left text-sm font-medium md:max-w-40 lg:max-w-36 lg:flex-none">
          {displayName}
        </span>

        <ChevronDown className="ml-auto size-3.5 shrink-0 text-muted-foreground transition-transform duration-200 group-data-popup-open:rotate-180" />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-64 max-w-[calc(100vw-2rem)] rounded-xl p-1.5"
      >
        {/* User name and profile image */}
        <div className="flex items-center gap-3 px-2 py-2">

          <ProfileAvatar user={user} size="md" className="size-10" />

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">
              {displayName}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {user.email || "WedPlan member"}
            </p>
          </div>
        </div>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          render={<Link href={resolvedDashboardHref} />}
          className="gap-2.5 py-2"
        >
          <LayoutDashboard className="text-[#A47D56] dark:text-antique-gold" />
          <span>Dashboard</span>
        </DropdownMenuItem>

        <DropdownMenuItem
          render={<Link href={accountHref} />}
          className="gap-2.5 py-2"
        >
          <Settings2 className="text-[#A47D56] dark:text-antique-gold" />
          <span>Profile Settings</span>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          variant="destructive"
          onClick={handleSignOut}
          disabled={isSigningOut}
          className="gap-2.5 py-2"
        >
          <LogOut />
          <span>{isSigningOut ? "Logging out..." : "Logout"}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserProfileDropdown;
