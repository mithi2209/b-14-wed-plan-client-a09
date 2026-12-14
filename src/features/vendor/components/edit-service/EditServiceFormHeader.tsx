

import { CheckCircle2, FilePenLine } from "lucide-react";

const EditServiceFormHeader = () => {

  return (

    <div className="flex flex-col gap-4 border-b border-beige/80 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-6 dark:border-[#514033]">

      <div className="flex items-center gap-3.5">
        
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-antique-gold/20 bg-antique-gold/10 text-antique-gold">
          <FilePenLine size={20} strokeWidth={1.8} />
        </div>

        <div>
          <h2 className="text-base font-semibold text-espresso sm:text-lg dark:text-[#F5EADF]">
            Service Information
          </h2>
          <p className="mt-1 text-xs text-[#9A8572] dark:text-[#BCA58E]">
            Update the details of your listing.
          </p>
        </div>
      </div>

      <div className="flex w-fit items-center gap-1.5 rounded-full border border-green-700/10 bg-green-700/6 px-3 py-1.5 text-[10px] font-semibold text-green-800 dark:border-green-400/10 dark:bg-green-400/[0.07] dark:text-green-300">

        <CheckCircle2 size={13} />
        
        Existing Listing
      </div>
    </div>
  );
};

export default EditServiceFormHeader;
