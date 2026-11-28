// Shared field styling so the email and password inputs stay perfectly matched
// in both light and dark mode.

export const signInLabelClass =
  "mb-2 block text-sm font-medium text-espresso dark:text-[#E8DCCB]";

export const signInInputClass =
  "auth-input h-12 w-full rounded-xl border border-[#E8DCCB] bg-[#FFFCF7] py-3 text-sm text-espresso shadow-[inset_0_1px_2px_rgba(56,40,32,0.04)] outline-none transition-all duration-300 placeholder:text-[#A88C75]/80 hover:border-[#C9B398] focus:border-[#B99A75] focus:ring-4 focus:ring-[#B99A75]/15 dark:border-[#705343]/70 dark:bg-[#2B211B] dark:text-ivory dark:placeholder:text-[#B99A75]/70 dark:hover:border-[#8B6A52] dark:focus:border-[#B99A75] dark:focus:ring-[#B99A75]/20";

export const signInIconClass =
  "pointer-events-none absolute top-1/2 -translate-y-1/2 text-[#A47D56] dark:text-antique-gold";
