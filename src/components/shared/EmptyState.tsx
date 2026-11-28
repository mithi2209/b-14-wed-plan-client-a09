import { CalendarHeart, type LucideIcon, Sparkles } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type EmptyStateAction = {
  label: string;
  href: string;
  icon?: LucideIcon;
  variant?: "primary" | "secondary";
};

export type EmptyStateProps = {
  title?: string;
  description?: string;
  eyebrow?: string;
  icon?: LucideIcon;
  actions?: EmptyStateAction[];
  children?: ReactNode;
  compact?: boolean;
  className?: string;
};

const actionStyles = {
  primary:
    "bg-espresso text-ivory shadow-lg shadow-espresso/20 hover:bg-espresso/90 dark:bg-antique-gold dark:text-dark-espresso dark:shadow-antique-gold/20 dark:hover:bg-antique-gold/90",
  secondary:
    "border border-antique-gold/60 text-espresso hover:bg-antique-gold/10 dark:border-antique-gold/50 dark:text-ivory dark:hover:bg-antique-gold/10",
};

const EmptyState = ({
  title = "Nothing here yet",
  description = "Once there’s something to see, it’ll show up right here.",
  eyebrow = "A quiet corner",
  icon: Icon = CalendarHeart,
  actions,
  children,
  compact = false,
  className,
}: EmptyStateProps) => {
  return (
    <section
      data-slot="empty-state"
      aria-label={title}
      className={cn(
        "relative isolate flex w-full flex-col items-center justify-center overflow-hidden rounded-3xl border border-border/70 bg-card/70 px-6 py-14 text-center shadow-[0_20px_60px_-45px_rgba(56,40,32,0.45)] backdrop-blur-sm dark:bg-card/40",
        compact && "rounded-2xl px-5 py-8",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(185,154,117,0.14),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 size-64 -translate-x-1/2 rounded-full border border-dashed border-antique-gold/20"
      />

      <div
        aria-hidden="true"
        className={cn(
          "relative mb-6 flex size-28 items-center justify-center rounded-t-[48%] rounded-b-3xl border border-antique-gold/50 bg-linear-to-b from-secondary/80 via-card to-background shadow-md dark:border-antique-gold/40 dark:from-secondary/50 dark:via-card dark:to-background",
          compact && "mb-4 size-20",
        )}
      >
        <div className="absolute inset-2 rounded-t-[46%] rounded-b-[1.25rem] border border-dashed border-antique-gold/30" />
        <Icon
          className="relative size-10 text-espresso/80 dark:text-antique-gold"
          strokeWidth={1.4}
        />
        <Sparkles className="absolute -right-1 top-3 size-4 text-antique-gold motion-safe:animate-pulse" />
        <span className="absolute -left-1 bottom-5 size-1.5 rounded-full bg-antique-gold motion-safe:animate-pulse [animation-delay:500ms]" />
      </div>

      {eyebrow ? (
        <p className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-mocha dark:text-soft-mocha">
          <span aria-hidden="true" className="h-px w-5 bg-antique-gold" />
          {eyebrow}
          <span aria-hidden="true" className="h-px w-5 bg-antique-gold" />
        </p>
      ) : null}

      <h2
        className={cn(
          "font-heading text-balance text-2xl leading-tight tracking-tight text-espresso dark:text-ivory sm:text-3xl",
          compact && "text-xl sm:text-2xl",
        )}
      >
        {title}
      </h2>

      {description ? (
        <p className="mt-3 max-w-md text-sm leading-6 text-mocha/90 dark:text-beige/80">
          {description}
        </p>
      ) : null}

      {actions && actions.length > 0 ? (
        <div className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          {actions.map((action) => {
            const ActionIcon = action.icon;
            const variant = action.variant ?? "primary";

            return (
              <Link
                key={action.href + action.label}
                href={action.href}
                className={cn(
                  "group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto",
                  actionStyles[variant],
                )}
              >
                {ActionIcon ? (
                  <ActionIcon className="size-4 transition-transform group-hover:-translate-x-0.5" />
                ) : null}
                {action.label}
              </Link>
            );
          })}
        </div>
      ) : null}

      {children}
    </section>
  );
};

export { EmptyState };
export default EmptyState;
