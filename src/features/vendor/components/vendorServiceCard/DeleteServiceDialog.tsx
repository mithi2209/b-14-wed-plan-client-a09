
"use client";

import { useState } from "react";

import {AlertTriangle,Trash2,} from "lucide-react";

import { motion, useReducedMotion } from "framer-motion";

import {AlertDialog, AlertDialogAction,AlertDialogCancel,AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface DeleteServiceDialogProps {
  serviceName: string;
  onDelete: () => Promise<void>;
}

const DeleteServiceDialog = ({
    serviceName,
    onDelete,
    }: DeleteServiceDialogProps) => {

  const shouldReduceMotion = useReducedMotion();

  const [deleting, setDeleting] = useState(false);

    //handle confirm delete modal
    const handleConfirmDelete = async () => {
        try {
            setDeleting(true);
            await onDelete();
        } 
        finally {
            setDeleting(false);
        }
    };

  return (

    <AlertDialog>

      {/* Delete Button */}
      <AlertDialogTrigger>

        <motion.div
          whileHover={shouldReduceMotion ? undefined : { y: -2 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            className="inline-flex h-10 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-red-200 bg-red-50 px-2.5 text-xs font-semibold text-red-600 transition-all duration-300 hover:border-red-300 hover:bg-red-100 hover:shadow-md dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400 dark:hover:border-red-800 dark:hover:bg-red-950/60 lg:w-auto lg:px-3"
        >
          <Trash2 size={14} />
          <span>Delete Service</span>
        </motion.div>
      </AlertDialogTrigger>

      {/* Confirmation Popup */}
      <AlertDialogContent className="max-w-105 rounded-2xl border-beige bg-ivory p-6 dark:border-[#514033] dark:bg-[#30241C]">
        <AlertDialogHeader className="items-center text-center">
          <div className="mb-2 flex size-12 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-950/50 dark:text-red-400">
            <AlertTriangle size={23} />
          </div>

          <AlertDialogTitle className="text-lg font-bold text-espresso dark:text-[#F5EADF]">
            Delete this service?
          </AlertDialogTitle>

          <AlertDialogDescription className="text-sm leading-relaxed text-[#8B7765] dark:text-[#BCA58E]">
            Are you sure you want to delete{" "}
            <span className="font-semibold text-espresso dark:text-[#F5EADF]">
              {serviceName}
            </span>
            ? This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter className="mt-4 flex-row justify-center gap-2 sm:justify-center">
          <AlertDialogCancel className="mt-0 h-10 rounded-xl border-[#DCCBB7] bg-transparent px-5 text-xs font-semibold text-mocha hover:bg-beige/50 dark:border-[#66503D] dark:text-beige dark:hover:bg-[#49372B]">
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction
             disabled={deleting}
            onClick={(event) => {
              event.preventDefault();
              void handleConfirmDelete();
            }}
            className="h-10 rounded-xl bg-red-600 px-5 text-xs font-semibold text-white hover:bg-red-700"
          >
            <Trash2 size={14} className="mr-2" />
            {deleting ? "Deleting..." : "Delete Service"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteServiceDialog;
