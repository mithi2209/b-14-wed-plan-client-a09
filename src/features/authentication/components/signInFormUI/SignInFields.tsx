

import { Mail } from "lucide-react";

import {
  signInIconClass,
  signInInputClass,
  signInLabelClass,
} from "./fieldStyles";

interface SignInFieldsProps {
  email: string;
  setEmail: (value: string) => void;
}

const SignInFields = ({ email, setEmail }: SignInFieldsProps) => {
  return (
    <div>
      <label htmlFor="email" className={signInLabelClass}>
        Email Address <span className="text-antique-gold">*</span>
      </label>

      <div className="relative">
        <Mail
          size={18}
          className={`${signInIconClass} left-4`}
          aria-hidden="true"
        />

        <input
          id="email"
          name="email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          required
          className={`${signInInputClass} pl-11 pr-4`}
        />
      </div>
    </div>
  );
};

export default SignInFields;
