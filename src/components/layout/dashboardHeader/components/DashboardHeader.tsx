
"use client";

import { Button } from "@/components/ui/button";

import DashboardInfoRow from "./DashboardInfoRow";
import { useDashboardHeader } from "../hooks/useDashboardHeader";

import { ChevronRight, HeartHandshake, Menu } from "lucide-react";
import type { DashboardHeaderProps } from "../types/dashboardHeaderTypes";


const DashboardHeader = ({
    title,
    description,
    role,
    accountStatus = "Account active",
    onMenuClick,
  }: DashboardHeaderProps) => {

  const { resolvedRole, resolvedTitle, resolvedDescription } =
    useDashboardHeader({ title, description, role });

  return (
    <header className="sticky top-0 z-40 w-full bg-ivory/90 backdrop-blur-2xl dark:bg-dark-espresso/90">

      <div className="relative isolate mx-auto w-full  overflow-hidden border border-antique-gold/25 bg-card px-3 py-3 sm:px-5 sm:py-5 lg:px-6 lg:py-6 dark:border-antique-gold/20">
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-1 bg-antique-gold"
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-3 top-0 h-px bg-linear-to-r from-transparent via-antique-gold/60 to-transparent sm:inset-x-6"
        />

        <div className="relative flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5 xl:gap-8">
          <div className="flex min-w-0 flex-1 items-start gap-2.5 sm:items-center sm:gap-4 xl:gap-5">
            <span
              aria-hidden="true"
              className="relative mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl border border-antique-gold/35 bg-linear-to-br from-antique-gold/25 via-secondary/60 to-transparent shadow-[0_10px_24px_-14px_rgba(56,40,32,0.65)] sm:mt-0 sm:size-10 md:size-11 md:rounded-2xl dark:border-antique-gold/25 dark:from-antique-gold/20 dark:via-secondary/40"
            >
              <span className="absolute inset-1 rounded-lg border border-dashed border-antique-gold/45 sm:inset-1.5 sm:rounded-xl" />
              <HeartHandshake
                className="size-4 text-antique-gold sm:size-5"
                strokeWidth={1.5}
              />
              <span className="absolute -right-1 -bottom-1 size-1.5 rounded-full bg-antique-gold ring-2 ring-card sm:size-2" />
            </span>

            <div className="min-w-0 flex-1">
              <nav
                aria-label="Breadcrumb"
                className="flex min-w-0 items-center gap-1.5"
              >
                <span className="hidden text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground sm:inline">
                  Workspace
                </span>

                <ChevronRight
                  aria-hidden="true"
                  className="hidden size-3 shrink-0 text-antique-gold/80 sm:block"
                />

                <span className="inline-flex min-w-0 max-w-full items-center gap-1.5 rounded-full border border-antique-gold/30 bg-antique-gold/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-mocha dark:border-antique-gold/25 dark:bg-antique-gold/10 dark:text-antique-gold">
                  <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 rounded-full bg-antique-gold shadow-[0_0_8px_rgba(185,154,117,0.75)]"
                  />
                  <span className="truncate">{resolvedRole}</span>
                </span>
              </nav>

              <h1 className="mt-1.5 truncate font-heading text-[clamp(1.25rem,5.5vw,2rem)] leading-[1.2] tracking-tight text-foreground sm:mt-2 sm:text-[clamp(1.6rem,3vw,2.3rem)]">
                {resolvedTitle}
              </h1>

              <p className="mt-1 max-w-2xl line-clamp-2 text-[11px] leading-relaxed text-muted-foreground sm:mt-1 sm:line-clamp-1 sm:text-xs">
                {resolvedDescription}
              </p>

              <div className="mt-2 sm:hidden">
                <DashboardInfoRow accountStatus={accountStatus} />
              </div>
            </div>

            {onMenuClick && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={onMenuClick}
                aria-label="Open dashboard navigation"
                className="size-9 shrink-0 self-start rounded-xl border border-antique-gold/30 bg-card/70 text-mocha shadow-sm transition-all hover:-translate-y-px hover:border-antique-gold/60 hover:bg-antique-gold/10 hover:text-mocha dark:border-antique-gold/25 dark:bg-card/60 dark:text-antique-gold dark:hover:bg-antique-gold/15 sm:hidden"
              >
                <Menu className="size-4.5" />
              </Button>
            )}
          </div>

          <div className="hidden w-full min-w-0 shrink-0 items-center justify-end gap-3 sm:flex sm:w-auto xl:gap-4">
            <DashboardInfoRow accountStatus={accountStatus} />
            {onMenuClick && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={onMenuClick}
                aria-label="Open dashboard navigation"
                className="size-9 shrink-0 rounded-xl border border-antique-gold/30 bg-card/70 text-mocha shadow-sm transition-all hover:-translate-y-px hover:border-antique-gold/60 hover:bg-antique-gold/10 hover:text-mocha dark:border-antique-gold/25 dark:bg-card/60 dark:text-antique-gold dark:hover:bg-antique-gold/15 lg:hidden"
              >
                <Menu className="size-4.5" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
