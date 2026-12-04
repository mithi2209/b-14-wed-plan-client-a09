"use client";

import { useEffect, useState } from "react";
import { CalendarHeart, SearchX, Sparkles } from "lucide-react";

import { getServices } from "@/lib/actions/service-actions";
import type { Service } from "../serviceTypes/serviceTypes";
import ServiceCard from "./ServiceCard";

const BrowseServices = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getServices();
        setServices(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load services. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  return (
    <section className="relative overflow-hidden bg-background">
      {/* Soft decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-antique-gold/10 blur-3xl" />
        <div className="absolute top-40 -left-16 h-56 w-56 rounded-full bg-beige/70 blur-3xl dark:bg-mocha/20" />
        <div className="absolute top-24 -right-16 h-56 w-56 rounded-full bg-antique-gold/10 blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4 py-14 sm:py-16 lg:py-20">
        {/* Page header */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-antique-gold/30 bg-card/70 px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-mocha uppercase backdrop-blur-sm dark:text-antique-gold/90">
            <Sparkles className="size-3.5 text-antique-gold" aria-hidden="true" />
            Curated for your day
          </p>

          <h1 className="mt-5 font-heading text-4xl leading-tight text-foreground sm:text-5xl">
            Browse Wedding Services
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
            Discover trusted vendors and thoughtfully crafted services to bring
            every detail of your celebration to life.
          </p>

          <div className="mx-auto mt-6 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-px w-12 bg-antique-gold/40" />
            <span className="size-1.5 rotate-45 rounded-[2px] bg-antique-gold/70" />
            <span className="h-px w-12 bg-antique-gold/40" />
          </div>
        </div>

        {/* Loading state */}
        {loading && (
          <div aria-busy="true" aria-live="polite">
            <p className="sr-only">Loading services...</p>
            <div className="mb-6 flex items-center justify-between gap-4">
              <div className="h-4 w-32 animate-pulse rounded-full bg-muted" />
              <div className="h-4 w-20 animate-pulse rounded-full bg-muted" />
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-7">
              {Array.from({ length: 8 }).map((_, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-[1.25rem] border border-border/60 bg-card shadow-sm"
                >
                  <div className="aspect-[4/3.8] animate-pulse bg-muted" />
                  <div className="space-y-4 p-5 sm:p-6">
                    <div className="h-3 w-24 animate-pulse rounded-full bg-muted" />
                    <div className="space-y-2">
                      <div className="h-5 w-4/5 animate-pulse rounded-full bg-muted" />
                      <div className="h-5 w-2/3 animate-pulse rounded-full bg-muted" />
                    </div>
                    <div className="flex items-end justify-between gap-4 border-t border-border/60 pt-4">
                      <div className="space-y-2">
                        <div className="h-2.5 w-20 animate-pulse rounded-full bg-muted" />
                        <div className="h-6 w-28 animate-pulse rounded-full bg-muted" />
                      </div>
                      <div className="size-11 animate-pulse rounded-full bg-muted" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Error state */}
        {!loading && error && (
          <div className="mx-auto max-w-lg rounded-2xl border border-destructive/20 bg-card px-6 py-12 text-center shadow-sm">
            <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
              <SearchX className="size-5" aria-hidden="true" />
            </div>
            <h2 className="font-heading text-2xl text-foreground">
              Something went wrong
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {error}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Try again
            </button>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && services.length === 0 && (
          <div className="mx-auto max-w-lg rounded-2xl border border-border/70 bg-card px-6 py-14 text-center shadow-sm">
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-beige text-mocha dark:bg-mocha/30 dark:text-antique-gold">
              <CalendarHeart className="size-6" aria-hidden="true" />
            </div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-antique-gold uppercase">
              Coming soon
            </p>
            <h2 className="mt-3 font-heading text-3xl text-foreground">
              No services available yet
            </h2>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-muted-foreground">
              Our vendors are preparing something special. Please check back
              soon for beautiful wedding services.
            </p>
          </div>
        )}

        {/* Services grid */}
        {!loading && !error && services.length > 0 && (
          <>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.18em] text-mocha uppercase dark:text-antique-gold/90">
                  The collection
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Handpicked services for every moment of your wedding.
                </p>
              </div>
              <p className="rounded-full border border-border/70 bg-card/70 px-3.5 py-1.5 text-xs font-medium tracking-wide text-muted-foreground shadow-sm">
                {services.length}{" "}
                {services.length === 1 ? "service" : "services"}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-7">
              {services.map((service, index) => (
                <div
                  key={service._id}
                  className="service-card-reveal h-full"
                  style={{ animationDelay: `${Math.min(index, 8) * 80}ms` }}
                >
                  <ServiceCard service={service} />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default BrowseServices;
