

import { HeartHandshake } from "lucide-react";

const SignInHeader = () => {

  return (
    
    <div className="mb-7 text-center">
      <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-antique-gold/40 bg-antique-gold/10 text-[#A47D56] dark:text-antique-gold">
        <HeartHandshake size={23} strokeWidth={1.5} aria-hidden="true" />
      </div>

      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A47D56] dark:text-antique-gold">
        Your journey begins here
      </p>

      <h1 className="font-heading text-3xl leading-tight text-espresso dark:text-ivory sm:text-4xl">
        Welcome Back
      </h1>

      <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#806C5D] dark:text-[#C5AD99]">
        Your perfect day is worth planning. Sign in to continue your journey
        with WedPlan.
      </p>
    </div>
  );
};

export default SignInHeader;
