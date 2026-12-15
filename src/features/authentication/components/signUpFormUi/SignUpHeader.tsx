

// import { HeartHandshake } from "lucide-react";

// const SignUpHeader = () => {

//   return (

//     <div className="mb-8 text-center">

//       <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-antique-gold/40 bg-antique-gold/10 text-[#A47D56] dark:text-antique-gold">

//         <HeartHandshake size={23} strokeWidth={1.5} aria-hidden="true" />
//       </div>

//       <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A47D56] dark:text-antique-gold">
//         Your journey begins here
//       </p>

//       <h1 className="font-heading text-3xl leading-tight text-espresso dark:text-ivory sm:text-4xl">
//         Create Account
//       </h1>

//       <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#806C5D] dark:text-[#C5AD99]">
//         Join WedPlan and start planning something beautiful.
//       </p>
//     </div>
//   );
// };

// export default SignUpHeader;



import { HeartHandshake } from "lucide-react";

const SignUpHeader = () => {

  return (

    <div className="mb-5 text-center md:mb-8 lg:mb-6 ">

      <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-antique-gold/40 bg-antique-gold/10 text-[#A47D56] dark:text-antique-gold">
        <HeartHandshake size={20} strokeWidth={1.6} />
      </div>

      <p className="mb-1.5 text-[9px] font-semibold uppercase tracking-[0.25em] text-[#A47D56] dark:text-antique-gold">
        Your journey begins here
      </p>

      <h1 className="font-heading text-2xl leading-tight text-espresso dark:text-ivory sm:text-3xl">
        Create Account
      </h1>

      <p className="mx-auto mt-1.5 max-w-sm text-xs leading-5 text-[#806C5D] dark:text-[#C5AD99] sm:text-sm">
        Join WedPlan and start planning something beautiful.
      </p>

    </div>
  );
};

export default SignUpHeader;

