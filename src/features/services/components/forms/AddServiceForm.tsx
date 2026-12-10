
"use client";

import { toast } from "sonner";
import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

import ServiceImageUpload from "./ServiceImageUpload";
import useServiceImage from "@/features/services/hooks/useServiceImage";
import ServiceDetailsFields from "./ServiceDetailsFields";
import getClientJwtToken from "@/lib/jwtTokens/clientJwt-token";

const AddServiceForm = () => {
  const {
    imageFile,
    previewUrl,
    imageInputRef,
    handleImageChange,
    removeImage,
  } = useServiceImage();

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!imageFile) {
      toast.error("Please upload a service image.");
      return;
    }

    // Next step: upload image to ImgBB and create service.
  };


  const testJwt = async () => {
  try {
    console.log("Testing JWT...");

    const token = await getClientJwtToken();

    console.log("Generated JWT:", token);
  } catch (error) {
    console.error("JWT test failed:", error);
  }
};

  return (

    <form onSubmit={handleSubmit} className="space-y-6">

      <div className="overflow-hidden rounded-3xl border border-beige bg-linear-to-tl from-white via-ivory to-[#F0E5D5] shadow-[0_12px_40px_rgba(56,40,32,0.05)] dark:border-[#514033] dark:from-[#30241C] dark:via-[#30241C] dark:to-[#49372B]">

        {/* Header */}
        <div className="border-b border-beige/80 px-5 py-5 sm:px-8 sm:py-6 dark:border-[#514033]">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-antique-gold/15 text-antique-gold">
              <ArrowUpRight size={21} />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-espresso dark:text-[#F5EADF]">
                Service Information
              </h2>

              <p className="mt-1 text-xs text-[#8D7967] dark:text-[#BCA58E]">
                Add the details couples need to know.
              </p>
            </div>
          </div>
        </div>

        {/* Two Components */}
        <div className="grid grid-cols-1 gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)] lg:gap-10">

          <ServiceDetailsFields />

          <ServiceImageUpload
            previewUrl={previewUrl}
            imageInputRef={imageInputRef}
            handleImageChange={handleImageChange}
            removeImage={removeImage}
          />
        </div>

        {/* Footer */}
        <div className="flex flex-col-reverse gap-4 border-t border-beige/80 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 dark:border-[#514033]">
          <p className="text-xs leading-5 text-[#8D7967] dark:text-[#BCA58E]">
            Fields marked with <span className="text-red-500">*</span> are required.
          </p>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-linear-to-r from-espresso to-mocha px-7 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 dark:from-antique-gold dark:to-[#D0AD84] dark:text-espresso"
          >
            {loading ? "Creating..." : "Create Service"}
            <ArrowUpRight size={17} />
          </button>

          <button
  type="button"
  onClick={testJwt}
  className="rounded-lg bg-blue-600 px-5 py-3 text-white"
>
  Test JWT
</button>
        </div>
      </div>
    </form>
  );
};

export default AddServiceForm;
