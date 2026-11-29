"use client";

import { useCallback, useEffect, useState } from "react";

import { useDashboardRole } from "@/hooks/use-dashboard-role";

export const useDashboardShell = () => {
  const role = useDashboardRole();
  const [navOpen, setNavOpen] = useState(false);

  // The drawer is only needed below lg; close it if the viewport grows.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");

    const closeWhenDesktop = () => {
      if (desktop.matches) {
        setNavOpen(false);
      }
    };

    desktop.addEventListener("change", closeWhenDesktop);
    closeWhenDesktop();

    return () => desktop.removeEventListener("change", closeWhenDesktop);
  }, []);

  const openNav = useCallback(() => setNavOpen(true), []);

  return { role, navOpen, setNavOpen, openNav };
};
