



// "use client";

// import type { FormEvent } from "react";
// import Link from "next/link";
// import {
//   ArrowLeft,
//   ArrowUpRight,
//   Check,
//   CheckCircle2,
//   FilePenLine,
//   Sparkles,
// } from "lucide-react";

// import ServiceDetailsFields from "./ServiceDetailsFields";
// import ServiceImageUpload from "./ServiceImageUpload";

// import useServiceImage from "@/features/services/hooks/useServiceImage";
// import useUpdateService from "@/features/vendor/hooks/useUpdateService";

// import type { IVendorService } from "@/types/service";

// interface EditServiceFormProps {
//   service: IVendorService;
// }

// const EditServiceForm = ({ service }: EditServiceFormProps) => {
//   const {
//     imageFile,
//     previewUrl,
//     imageInputRef,
//     handleImageChange,
//     removeImage,
//   } = useServiceImage();

//   const { loading, handleUpdate } = useUpdateService(service);

//   const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     const formData = new FormData(e.currentTarget);

//     await handleUpdate(formData, imageFile);
//   };

//   return (
//     <main className="relative min-h-screen overflow-hidden bg-ivory px-4 py-8 sm:px-6 sm:py-10 lg:px-8 dark:bg-dark-espresso">

//       {/* Background decoration */}
//       <div className="pointer-events-none absolute -right-24 top-10 size-72 rounded-full bg-antique-gold/[0.07] blur-3xl" />

//       <div className="pointer-events-none absolute -bottom-24 -left-20 size-72 rounded-full bg-mocha/[0.06] blur-3xl" />

//       <div className="relative mx-auto w-full max-w-6xl">

//         {/* Navigation */}
//         <div className="mb-7">
//           <Link
//             href="/dashboard/vendor/my-services"
//             className="group inline-flex items-center gap-2 text-sm font-medium text-mocha transition-colors hover:text-espresso dark:text-[#C9AA87] dark:hover:text-[#F5EADF]"
//           >
//             <span className="flex size-8 items-center justify-center rounded-full border border-beige bg-white/70 transition-all group-hover:-translate-x-1 group-hover:border-antique-gold dark:border-[#514033] dark:bg-[#30241C]">
//               <ArrowLeft size={15} />
//             </span>
//             Back to My Services
//           </Link>
//         </div>

//         {/* Page heading */}
//         <div className="mb-8 max-w-2xl">
//           <div className="mb-3 flex items-center gap-2">
//             <span className="h-px w-7 bg-antique-gold" />
//             <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-mocha dark:text-[#C9AA87]">
//               Refine Your Collection
//             </span>
//             <Sparkles size={12} className="text-antique-gold" />
//           </div>

//           <h1 className="font-heading text-3xl tracking-tight text-espresso sm:text-4xl lg:text-[42px] dark:text-[#F5EADF]">
//             Edit Your Service
//           </h1>

//           <p className="mt-3 max-w-lg text-sm leading-6 text-[#8D7967] sm:text-base dark:text-[#BCA58E]">
//             Make thoughtful updates to your listing and keep your wedding
//             service details looking their best.
//           </p>
//         </div>

//         {/* Form */}
//         <form onSubmit={handleSubmit}>
//           <div className="overflow-hidden rounded-2xl border border-beige/90 bg-white/85 shadow-[0_12px_45px_rgba(56,40,32,0.045)] backdrop-blur-sm sm:rounded-3xl dark:border-[#514033] dark:bg-[#30241C]/90">

//             {/* Form header */}
//             <div className="flex flex-col gap-4 border-b border-beige/80 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-6 dark:border-[#514033]">
//               <div className="flex items-center gap-3.5">
//                 <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-antique-gold/20 bg-antique-gold/10 text-antique-gold">
//                   <FilePenLine size={20} strokeWidth={1.8} />
//                 </div>

//                 <div>
//                   <h2 className="text-base font-semibold text-espresso sm:text-lg dark:text-[#F5EADF]">
//                     Service Information
//                   </h2>
//                   <p className="mt-1 text-xs text-[#9A8572] dark:text-[#BCA58E]">
//                     Update the details of your listing.
//                   </p>
//                 </div>
//               </div>

//               <div className="flex w-fit items-center gap-1.5 rounded-full border border-green-700/10 bg-green-700/[0.06] px-3 py-1.5 text-[10px] font-semibold text-green-800 dark:border-green-400/10 dark:bg-green-400/[0.07] dark:text-green-300">
//                 <CheckCircle2 size={13} />
//                 Existing Listing
//               </div>
//             </div>

//             {/* Form fields */}
//             <div className="grid grid-cols-1 gap-8 p-5 sm:p-7 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] lg:gap-10 lg:p-8">
//               <div className="min-w-0">
//                 <ServiceDetailsFields initialValues={service} />
//               </div>

//               <div className="min-w-0">
//                 <ServiceImageUpload
//                   previewUrl={previewUrl}
//                   existingImageUrl={service.images[0]}
//                   imageInputRef={imageInputRef}
//                   handleImageChange={handleImageChange}
//                   removeImage={removeImage}
//                 />
//               </div>
//             </div>

//             {/* Footer */}
//             <div className="flex flex-col-reverse gap-3 border-t border-beige/80 bg-[#FAF6EF]/65 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 dark:border-[#514033] dark:bg-[#211912]/40">
//               <p className="flex items-start gap-2 text-xs leading-5 text-[#9A8572] dark:text-[#BCA58E]">
//                 <Check size={14} className="mt-0.5 shrink-0 text-antique-gold" />
//                 Your changes will be saved to this service listing.
//               </p>

//               <div className="flex flex-col-reverse gap-2 sm:flex-row">
//                 <Link
//                   href="/dashboard/vendor/my-services"
//                   className="inline-flex h-11 items-center justify-center rounded-xl border border-beige px-5 text-sm font-semibold text-mocha transition-all hover:border-antique-gold hover:bg-antique-gold/[0.06] dark:border-[#514033] dark:text-[#D6C0A8] dark:hover:border-antique-gold/60"
//                 >
//                   Cancel
//                 </Link>

//                 <button
//                   type="submit"
//                   disabled={loading}
//                   className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-espresso to-mocha px-6 text-sm font-semibold text-white shadow-[0_5px_16px_rgba(56,40,32,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(56,40,32,0.22)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 dark:from-antique-gold dark:to-[#D0AD84] dark:text-espresso"
//                 >
//                   {loading ? "Saving Changes..." : "Save Changes"}
//                   {!loading && <ArrowUpRight size={16} />}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </form>

//         <p className="mt-5 text-center text-[10px] tracking-wide text-[#A18D7B] dark:text-[#806D5B]">
//           WEDPLAN <span className="mx-1 text-antique-gold">✦</span>
//           Making every celebration memorable.
//         </p>
//       </div>
//     </main>
//   );
// };

// export default EditServiceForm;



"use client";

import type { FormEvent } from "react";

import EditServiceHeader from "../edit-service/EditServiceHeader";
import EditServiceContent from "../edit-service/EditServiceContent";
import EditServiceFormHeader from "../edit-service/EditServiceFormHeader";
import EditServiceFormFooter from "../edit-service/EditServiceFormFooter";

import useServiceImage from "@/features/services/hooks/useServiceImage";
import useUpdateService from "@/features/vendor/hooks/useUpdateService";

import type { IVendorService } from "@/types/service";

interface EditServiceFormProps {
  service: IVendorService;
}

const EditServiceForm = ({ service }: EditServiceFormProps) => {

  const {imageFile,previewUrl,imageInputRef,
    handleImageChange,
    removeImage,
  } = useServiceImage();

  const { loading, handleUpdate } = useUpdateService(service);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    await handleUpdate(formData, imageFile);
  };

  return (

    <main className="relative min-h-screen overflow-hidden bg-ivory px-4 py-8 sm:px-6 sm:py-10 lg:px-8 dark:bg-dark-espresso">

      <div className="relative mx-auto w-full max-w-7xl">
        <EditServiceHeader />

        <form onSubmit={handleSubmit}>
          <div className="overflow-hidden rounded-2xl border border-beige/90 bg-white/85 shadow-[0_12px_45px_rgba(56,40,32,0.045)] backdrop-blur-sm sm:rounded-3xl dark:border-[#514033] dark:bg-[#30241C]/90">
            <EditServiceFormHeader />

            <EditServiceContent
              service={service}
              imageUploadProps={{
                previewUrl,
                imageInputRef,
                handleImageChange,
                removeImage,
              }}
            />

            <EditServiceFormFooter loading={loading} />
          </div>
        </form>

        <p className="mt-5 text-center text-[10px] tracking-wide text-[#A18D7B] dark:text-[#806D5B]">
          WEDPLAN <span className="mx-1 text-antique-gold">✦</span>
          Making every celebration memorable.
        </p>
      </div>
    </main>
  );
};

export default EditServiceForm;
