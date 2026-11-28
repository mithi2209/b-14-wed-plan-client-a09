


import { LoaderCircle, LogIn } from "lucide-react";

interface SignInSubmitButtonProps {
  loading: boolean;
}

const SignInSubmitButton = ({
    loading,
    }: SignInSubmitButtonProps) => {

  return (
    
    <button
      type="submit"
      disabled={loading}
      className="flex w-full items-center justify-center gap-2 rounded-lg bg-espresso px-5 py-3 text-sm font-semibold text-ivory shadow-sm transition-all duration-300 hover:bg-[#594132] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60 dark:bg-champagne dark:text-[#211914] dark:hover:bg-[#C8AA85]"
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
