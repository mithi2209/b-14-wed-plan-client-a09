

// const AuthDivider = () => {

//   return (
    
//     <div className="flex items-center gap-3">
//       <span className="h-px flex-1 bg-[#E8DCCB] dark:bg-[#514033]" />
//       <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#A88C75] dark:text-[#9B8675]">
//         or continue with
//       </span>
//       <span className="h-px flex-1 bg-[#E8DCCB] dark:bg-[#514033]" />
//     </div>
//   );
// };

// export default AuthDivider;



const AuthDivider = () => {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px flex-1 bg-[#E8DCCB] dark:bg-[#514033]" />

      <span className="whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.18em] text-[#A88C75] dark:text-[#9B8675]">
        or continue with
      </span>

      <span className="h-px flex-1 bg-[#E8DCCB] dark:bg-[#514033]" />
    </div>
  );
};

export default AuthDivider;
