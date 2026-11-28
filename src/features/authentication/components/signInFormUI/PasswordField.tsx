

import { useState } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";

import {
  signInIconClass,
  signInInputClass,
  signInLabelClass,
} from "./fieldStyles";

interface PasswordFieldProps {
  password: string;
  setPassword: (value: string) => void;
}

const PasswordField = ({ password, setPassword }: PasswordFieldProps) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div>
      <label htmlFor="password" className={signInLabelClass}>
        Password <span className="text-antique-gold">*</span>
      </label>

      <div className="relative">
        <LockKeyhole
          size={18}
          className={`${signInIconClass} left-4`}
          aria-hidden="true"
        />

        <input
          id="password"
          name="password"
          type={showPassword ? "text" : "password"}
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
          className={`${signInInputClass} pl-11 pr-12`}
        />

        <button
          type="button"
          onClick={() => setShowPassword((previous) => !previous)}
          aria-label={showPassword ? "Hide password" : "Show password"}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#806C5D] transition-colors hover:bg-antique-gold/10 hover:text-[#A47D56] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-gold/40 dark:text-[#C5AD99] dark:hover:bg-antique-gold/10 dark:hover:text-antique-gold"
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );
};

export default PasswordField;
