"use client";

import { usePathname } from "next/navigation";

import {
  dashboardNavigation,
  type UserRole,
} from "@/config/dashboardNavigation";
import type { DashboardRole } from "@/types/common";

import type {
  DashboardHeaderProps,
  UseDashboardHeaderResult,
} from "../types/dashboardHeaderTypes";

const ROLE_KEYS: readonly UserRole[] = ["customer", "vendor", "admin"];

type HeaderInput = Pick<DashboardHeaderProps, "title" | "description" | "role">;

const toDashboardRole = (role?: string | null): DashboardRole => {
  const normalizedRole = role?.trim().toLowerCase();

  if (normalizedRole === "vendor" || normalizedRole === "admin") {
    return `${normalizedRole[0].toUpperCase()}${normalizedRole.slice(
      1,
    )}` as DashboardRole;
  }

  return "Customer";
};

const toTitleCase = (value: string) =>
  value.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

/** Resolves the role, active navigation item and copy used by the header. */
export const useDashboardHeader = ({
  title,
  description,
  role,
}: HeaderInput): UseDashboardHeaderResult => {
  const pathname = usePathname();

  const resolvedRole = toDashboardRole(role);
  const roleKey =
    ROLE_KEYS.find((key) => key === resolvedRole.toLowerCase()) ?? "customer";
  const navigation = dashboardNavigation[roleKey];
  const activeItem =
    navigation.find((item) => item.href === pathname) ??
    navigation.find((item) => pathname?.startsWith(`${item.href}/`));

  const pathFallback = pathname?.startsWith("/dashboard/")
    ? toTitleCase(pathname.split("/").pop() ?? "")
    : undefined;

  const resolvedTitle =
    title ??
    (activeItem?.label === "Overview"
      ? `${resolvedRole} Overview`
      : (activeItem?.label ?? pathFallback ?? "Dashboard"));

  return {
    resolvedRole,
    resolvedTitle,
    resolvedDescription:
      description ?? "Your wedding planning, beautifully organized.",
  };
};
