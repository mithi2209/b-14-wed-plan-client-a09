"use client";

import type { UserRole } from "@/config/dashboardNavigation";
import { authClient } from "@/lib/auth-client";

const ROLES: readonly UserRole[] = ["customer", "vendor", "admin"];

/** Resolves the dashboard role from an optional override or the live session. */
export function useDashboardRole(roleOverride?: string | null): UserRole {
  const { data: session } = authClient.useSession();

  const rawRole = (roleOverride ?? session?.user?.role ?? "")
    .trim()
    .toLowerCase();

  return ROLES.find((role) => role === rawRole) ?? "customer";
}
