

import { createPageMetadata } from "@/lib/pageMetadata";

import AddServiceForm from "@/features/vendor/components/forms/AddServiceForm";


export const metadata = createPageMetadata({
  title: "Add a Service",
  description:
    "Create a new wedding service listing for couples to discover on WedPlan.",
  path: "/dashboard/vendor/add-service",
  noIndex: true,
});


const AddNewService = () => {

  return (

      <main className=" relative min-h-screen overflow-hidden bg-ivory px-1.5 py-8 sm:px-6 sm:py-10 lg:px-8 dark:bg-dark-espresso">

      <section className="relative mx-auto w-full max-w-7xl">

        {/* Page Header */}
        <div className="mb-9   ">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-antique-gold/30 bg-antique-gold/10 px-3.5 py-1.5">
            <span className="size-1.5 rounded-full bg-antique-gold" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mocha dark:text-[#D7B994]">
              Vendor Workspace
            </span>
          </div>

          <h1 className="font-heading text-3xl text-espresso dark:text-[#F5EADF] sm:text-4xl lg:text-5xl">
            Add a New Service
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#806B5A] dark:text-[#BCA58E] sm:text-base">
            Showcase your wedding services and help couples find the
            perfect match for their special day.
          </p>
        </div>

        {/* Add Service Form */}
        <AddServiceForm />

      </section>
    </main>
  );
};

export default AddNewService;
