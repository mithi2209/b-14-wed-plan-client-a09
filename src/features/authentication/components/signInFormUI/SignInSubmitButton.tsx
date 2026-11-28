

import { LoaderCircle, LogIn } from "lucide-react";

interface SignInSubmitButtonProps {
  loading: boolean;
}

const SignInSubmitButton = ({ loading }: SignInSubmitButtonProps) => {
  return (

    <button

      type="submit"
      disabled={loading}
      className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-espresso px-5 text-sm font-semibold text-ivory shadow-[0_8px_20px_-10px_rgba(56,40,32,0.5)] transition-all duration-300 hover:-translate-y-px hover:bg-[#594132] hover:shadow-[0_12px_24px_-10px_rgba(56,40,32,0.55)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-antique-gold/30 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 dark:bg-antique-gold dark:text-[#211914] dark:shadow-[0_8px_20px_-10px_rgba(185,154,117,0.4)] dark:hover:bg-[#C8AA85]"
    >
      {loading ? (
        <>
          <LoaderCircle size={18} className="animate-spin" />
          Signing In...
        </>
      ) : (
        <>
          <LogIn size={18} />
          Sign In
        </>
      )}
    </button>
  );
};

export default SignInSubmitButton;
