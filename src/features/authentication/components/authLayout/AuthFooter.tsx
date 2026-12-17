

import { Heart } from "lucide-react";


const AuthFooter = () => {

  return (
    
    <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-[#A98255]/20 px-5 py-4 sm:px-6 xl:px-8">
      <span className="text-[10px] tracking-wider text-[#92765E] dark:text-soft-mocha">
        © {new Date().getFullYear()} WedPlan
      </span>

      <span className="flex items-center gap-2 text-[10px] tracking-wider text-[#92765E] dark:text-[#BCA58E]">
        <Heart
          size={12}
          className="fill-[#A98255] text-[#A98255] dark:fill-antique-gold dark:text-antique-gold"
        />
        Made for your forever
      </span>
    </div>
  );
};

export default AuthFooter;