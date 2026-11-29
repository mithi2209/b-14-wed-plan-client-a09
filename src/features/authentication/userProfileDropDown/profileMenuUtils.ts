
/** Shared helpers for the profile dropdown and its sidebar variant. */

export const formatRoleLabel = (role?: string | null) => {
  const normalizedRole = role?.trim();

  if (!normalizedRole) return null;

  return `${normalizedRole.charAt(0).toUpperCase()}${normalizedRole.slice(1)}`;
};

export const getDashboardHref = (role?: string | null) => {
  const normalizedRole = role?.trim().toLowerCase();

  if (normalizedRole === "vendor" || normalizedRole === "admin") {
    return `/dashboard/${normalizedRole}`;
  }

  return "/dashboard/customer";
};
