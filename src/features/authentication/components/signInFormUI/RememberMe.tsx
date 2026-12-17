


interface RememberMeProps {
  rememberMe: boolean;
  setRememberMe: (value: boolean) => void;
}

const RememberMe = ({ rememberMe, setRememberMe }: RememberMeProps) => {
  return (
    <label className="flex cursor-pointer select-none items-center gap-2.5 text-sm text-[#806C5D] transition-colors hover:text-espresso dark:text-[#C5AD99] dark:hover:text-ivory">
      <input
        type="checkbox"
        checked={rememberMe}
        onChange={(event) => setRememberMe(event.target.checked)}
        className="h-4 w-4 cursor-pointer rounded accent-[#A47D56] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-gold/40"
      />
      Remember me
    </label>
  );
};

export default RememberMe;
