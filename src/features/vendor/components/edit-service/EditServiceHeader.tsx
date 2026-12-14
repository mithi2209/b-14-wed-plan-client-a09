


import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";

const EditServiceHeader = () => {

  return (

    <div className="mb-8">
        
      <Link
        href="/dashboard/vendor/my-services"
        className="group mb-7 inline-flex items-center gap-2 text-sm font-medium text-mocha transition-colors hover:text-espresso dark:text-[#C9AA87] dark:hover:text-[#F5EADF]"
      >
        <span className="flex size-8 items-center justify-center rounded-full border border-beige bg-white/70 transition-all group-hover:-translate-x-1 group-hover:border-antique-gold dark:border-[#514033] dark:bg-[#30241C]">
          <ArrowLeft size={15} />
        </span>
        Back to My Services
      </Link>

      <div className="max-w-2xl">
        <div className="mb-3 flex items-center gap-2">
          <span className="h-px w-7 bg-antique-gold" />
          <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-mocha dark:text-[#C9AA87]">
            Refine Your Collection
          </span>
          <Sparkles size={12} className="text-antique-gold" />
        </div>

        <h1 className="font-heading text-3xl tracking-tight text-espresso sm:text-4xl lg:text-[42px] dark:text-[#F5EADF]">
          Edit Your Service
        </h1>

        <p className="mt-3 max-w-lg text-sm leading-6 text-[#8D7967] sm:text-base dark:text-[#BCA58E]">
          Make thoughtful updates to your listing and keep your wedding service
          details looking their best.
        </p>
      </div>
    </div>
  );
};

export default EditServiceHeader;
