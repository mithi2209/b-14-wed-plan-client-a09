


"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, LoaderCircle, Save } from "lucide-react";

interface EditServiceFormFooterProps {
  loading: boolean;
}

const EditServiceFormFooter = ({
    loading,
    }: EditServiceFormFooterProps) => {


  return (

    <div className="flex flex-col-reverse gap-3 border-t border-beige/70 bg-ivory/50 px-5 py-5 sm:flex-row sm:items-center sm:justify-end sm:px-8 dark:border-[#514033] dark:bg-dark-espresso/40">
        
      <Link
        href="/dashboard/vendor/my-services"
        className="inline-flex min-h-11 items-center justify-center rounded-xl border border-beige px-6 text-sm font-medium text-mocha transition-colors hover:bg-beige/40 dark:border-[#514033] dark:text-beige dark:hover:bg-[#49372B]/50"
      >
        Cancel
      </Link>

      <motion.button
        type="submit"
        disabled={loading}
        whileHover={loading ? undefined : { y: -2, scale: 1.015 }}
        whileTap={loading ? undefined : { scale: 0.97 }}
        transition={{ duration: 0.2 }}
        className="group inline-flex min-h-11 items-center justify-center gap-2.5 rounded-xl bg-linear-to-r from-espresso to-mocha px-6 text-sm font-semibold text-white shadow-md shadow-espresso/15 transition-shadow hover:shadow-lg hover:shadow-espresso/20 disabled:cursor-not-allowed disabled:opacity-70 dark:from-antique-gold dark:to-[#9D7956] dark:text-dark-espresso"
      >
        {loading ? (
          <>
            <LoaderCircle className="size-4 animate-spin" />
            Saving Changes...
          </>
        ) : (
          <>
            <Save className="size-4 transition-transform duration-300 group-hover:rotate-[-8deg]" />
            Save Changes
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </>
        )}
      </motion.button>
    </div>
  );
};

export default EditServiceFormFooter;
