

// import { Check, Heart, Store } from "lucide-react";

// export type AccountRole = "customer" | "vendor";

// interface Props {
//   role: AccountRole;
//   setRole: (role: AccountRole) => void;
// }

// const roles = [
//   {
//     value: "customer" as const,
//     title: "Customer",
//     description: "Plan your dream wedding",
//     icon: Heart,
//   },
//   {
//     value: "vendor" as const,
//     title: "Vendor",
//     description: "Offer your wedding services",
//     icon: Store,
//   },
// ];

// const AccountRoleSelector = ({ role, setRole }: Props) => {
//   return (
//     <div>
//       <label className="mb-3 block text-sm font-medium text-espresso dark:text-beige">
//         Choose Account Role <span className="text-[#A47D56]">*</span>
//       </label>

//       <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//         {roles.map((item) => {
//           const selected = role === item.value;
//           const Icon = item.icon;

//           return (
//             <button
//               key={item.value}
//               type="button"
//               onClick={() => setRole(item.value)}
//               aria-pressed={selected}
//               className={`group rounded-xl border p-4 text-left transition-all duration-300 hover:-translate-y-0.5 ${
//                 selected
//                   ? "border-antique-gold bg-antique-gold/10 ring-2 ring-antique-gold/15"
//                   : "border-beige bg-[#FFFCF7] hover:border-antique-gold/70 dark:border-mocha/60 dark:bg-[#2B211B] dark:hover:border-antique-gold"
//               }`}
//             >
//               <div className="flex items-center justify-between">
//                 <div
//                   className={`flex h-10 w-10 items-center justify-center rounded-lg ${
//                     selected
//                       ? "bg-antique-gold/20 text-[#A47D56]"
//                       : "bg-antique-gold/10 text-[#A47D56]"
//                   }`}
//                 >
//                   <Icon size={19} />
//                 </div>

//                 <span
//                   className={`flex h-5 w-5 items-center justify-center rounded-full border ${
//                     selected
//                       ? "border-[#A47D56] bg-[#A47D56] text-white"
//                       : "border-antique-gold/60"
//                   }`}
//                 >
//                   {selected && <Check size={12} />}
//                 </span>
//               </div>

//               <h3 className="mt-3 text-sm font-semibold text-espresso dark:text-ivory">
//                 {item.title}
//               </h3>

//               <p className="mt-1 text-xs text-[#806C5D] dark:text-antique-gold">
//                 {item.description}
//               </p>
//             </button>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default AccountRoleSelector;



import { Check, Heart, Store } from "lucide-react";

export type AccountRole = "customer" | "vendor";

interface Props {
  role: AccountRole;
  setRole: (role: AccountRole) => void;
}

const roles = [
  {
    value: "customer" as const,
    title: "Customer",
    description: "Plan your dream wedding",
    icon: Heart,
  },
  {
    value: "vendor" as const,
    title: "Vendor",
    description: "Offer your wedding services",
    icon: Store,
  },
];

const AccountRoleSelector = ({ role, setRole }: Props) => {
  return (
    <div>
      <label className="mb-2 sm:mb-2.5 block text-xs font-medium text-espresso dark:text-beige sm:text-sm ">
        Choose Account Role <span className="text-[#A47D56]">*</span>
      </label>

      <div className="flex md:flex-row flex-col jutify-center gap-3 sm:gap-5 lg:gap-2.5">

        {roles.map((item) => {
          const selected = role === item.value;
          const Icon = item.icon;

          return (
            <button
              key={item.value}
              type="button"
              onClick={() => setRole(item.value)}
              aria-pressed={selected}
              className={`relative rounded-xl border px-3 py-3 text-left transition-all duration-300 hover:-translate-y-0.5 sm:px-4 ${
                selected
                  ? "border-antique-gold bg-antique-gold/10 ring-2 ring-antique-gold/15"
                  : "border-beige bg-[#FFFCF7] hover:border-antique-gold/70 dark:border-mocha/60 dark:bg-[#2B211B] dark:hover:border-antique-gold"
              }`}
            >
              <div className="flex items-center gap-2.5">

                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                    selected
                      ? "bg-antique-gold/20 text-[#A47D56]"
                      : "bg-antique-gold/10 text-[#A47D56]"
                  }`}
                >
                  <Icon size={17} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-xs font-semibold text-espresso dark:text-ivory sm:text-sm">
                    {item.title}
                  </h3>

                  <p className="mt-0.5 text-[10px] leading-4 text-[#806C5D] dark:text-antique-gold sm:text-[11px]">
                    {item.description}
                  </p>
                </div>

                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                    selected
                      ? "border-[#A47D56] bg-[#A47D56] text-white"
                      : "border-antique-gold/60"
                  }`}
                >
                  {selected && <Check size={10} />}
                </span>

              </div>
            </button>
          );
        })}

      </div>
    </div>
  );
};

export default AccountRoleSelector;
