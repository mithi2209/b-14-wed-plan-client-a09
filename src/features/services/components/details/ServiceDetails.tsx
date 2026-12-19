

"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";

import { authClient } from "@/lib/auth-client";
import Loading from "@/components/shared/Loading";

import ServiceGallery from "./ServiceGallery";
import ServiceOverview from "./ServiceOverview";
import ServiceBookingCard from "./ServiceBookingCard";

import useServiceDetails from "../../hooks/useServiceDetails";
import ServicesEmptyState from "../browse/ServicesEmptyState";

import ServiceDetailsBackground from "./ServiceDetailsBackground";
import ServiceDetailsNavigation from "./ServiceDetailsNavigation";
import ServiceVendorProfileCard from "./ServiceVendorProfileCard";
import ServiceDetailsIntroduction from "./ServiceDetailsIntroduction";

const ServiceDetails = () => {
  
  const { data: session, isPending } = authClient.useSession();

  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params.id;

  const reduceMotion = useReducedMotion();

  // Redirect unauthenticated users
  useEffect(() => {
    if (!isPending && !session) {
      router.replace("/sign-in");
    }
  }, [session, isPending, router]);

  // Fetch service details
  const { service, loading, error } = useServiceDetails(id);

  if (isPending || !session || loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <ServicesEmptyState
        eyebrow="Something went wrong"
        title="Unable to load service"
        description={error}
      />
    );
  }

  if (!service) {
    return (
      <ServicesEmptyState
        eyebrow="Service unavailable"
        title="Service not found"
        description="This service may have been removed or is no longer available."
      />
    );
  }

  const pageAnimation = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.65, ease: "easeOut" as const },
      };

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-ivory text-espresso dark:bg-dark-espresso dark:text-ivory">

      {/* Animated background */}
      <ServiceDetailsBackground />

      <div className="relative z-10 mx-auto container px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        
        {/* Page navigation */}
        <motion.div {...pageAnimation}>
          <ServiceDetailsNavigation
            backHref="/browse-services"
            backLabel="Back to Services"
          />
          {/* Page introduction */}
          <ServiceDetailsIntroduction />
        </motion.div>

        {/* Image gallery */}
        <motion.div {...pageAnimation} transition={{ duration: 0.7 }}>
          <ServiceGallery
            images={service.images}
            serviceName={service.serviceName}
          />
        </motion.div>

        {/* Main content */}
        <div className="mt-10 grid items-start gap-9 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-12 xl:gap-16">
          {/* Left content */}
          <motion.div
            {...pageAnimation}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="min-w-0 space-y-10 sm:space-y-12"
          >
            <ServiceOverview service={service} />

            <div className="h-px bg-[#E5D7C6] dark:bg-[#49372B]" />

            <ServiceVendorProfileCard vendor={service.vendor ?? null} />
          </motion.div>

          {/* Booking sidebar */}
          <motion.aside
            {...pageAnimation}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:sticky lg:top-24"
          >
            <ServiceBookingCard
              service={service}
              onBook={() => router.push(`/booking/${id}`)}
            />
          </motion.aside>
        </div>

        {/* Bottom decoration */}
        <div className="mt-16 border-t border-[#E5D7C6] pt-6 text-center dark:border-[#49372B]">
          <p className="font-heading text-lg text-soft-mocha">
            Your day, beautifully planned.
          </p>
        </div>
      </div>
    </main>
  );
};

export default ServiceDetails;
