

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface PasswordFieldProps {
  password: string;
  setPassword: (value: string) => void;
}


const PasswordField = ({ password, setPassword }: PasswordFieldProps) => {

  const [showPassword, setShowPassword] = useState(false);

  return (

    <div className="space-y-2">

      <label
        htmlFor="password"
        className="text-sm font-medium text-espresso dark:text-champagne"
      >
        Password
      </label>

      <div className="relative">
        <input
          id="password"
          type={showPassword ? "text" : "password"}
          name="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
          className="w-full rounded-lg border border-[#D8C7B5] bg-white/70 px-4 py-3 pr-12 text-sm text-espresso outline-none transition-all placeholder:text-[#A99585] focus:border-[#A47D56] focus:ring-2 focus:ring-[#A47D56]/15 dark:border-[#514033] dark:bg-[#30241C] dark:text-ivory dark:placeholder:text-[#A99585]"
        />

        <button
          type="button"
          onClick={() => setShowPassword((previous) => !previous)}
          aria-label={showPassword ? "Hide password" : "Show password"}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[#806C5D] transition-colors hover:text-[#A47D56] dark:text-[#C5AD99]"
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );
};

export default PasswordField;
