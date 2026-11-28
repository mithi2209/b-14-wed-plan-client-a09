

interface RememberMeProps {
  rememberMe: boolean;
  setRememberMe: (value: boolean) => void;
}

const RememberMe = ({ rememberMe, setRememberMe }: RememberMeProps) => {

  return (
    
    <label className="flex cursor-pointer items-center gap-2 text-sm text-[#806C5D] dark:text-[#C5AD99]">
      <input
        type="checkbox"
        checked={rememberMe}
        onChange={(event) => setRememberMe(event.target.checked)}
        className="h-4 w-4 cursor-pointer accent-[#A47D56]"
      />
      Remember me
    </label>
  );
};

export default RememberMe;
