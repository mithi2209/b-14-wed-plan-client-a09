
"use client";

import Link from "next/link";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";

import RememberMe from "./RememberMe";
import AuthDivider from "../AuthDivider";
import SignInFields from "./SignInFields";
import SignInHeader from "./SignInHeader";
import PasswordField from "./PasswordField";

import { authClient } from "@/lib/auth-client";

import SignInSubmitButton from "./SignInSubmitButton";
import GoogleSignInButton from "../GoogleSignInButton";



const SignInForm = () => {

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);

  // handle sign in
  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      toast.error("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const { error } = await authClient.signIn.email({
        email: email.trim(),
        password,
        rememberMe,
      });

      if (error) {
        throw new Error(error.message || "Sign in failed.");
      }

      toast.success(" Welcome back to WedPlan ! ");

      router.push("/dashboard");
      router.refresh();
    } 
    catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.";

      toast.error(message);
    } 
    finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full space-y-5 sm:space-y-6">
      <SignInHeader />

      <form onSubmit={handleSignIn} className="space-y-4 sm:space-y-5">
        <SignInFields email={email} setEmail={setEmail} />

        <PasswordField password={password} setPassword={setPassword} />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <RememberMe rememberMe={rememberMe} setRememberMe={setRememberMe} />

          <Link
            href="/forgot-password"
            className="text-sm font-semibold text-[#A47D56] transition-colors hover:text-espresso hover:underline dark:text-antique-gold dark:hover:text-ivory"
          >
            Forgot Password?
          </Link>
        </div>

        <div className="space-y-4 pt-1">
          <SignInSubmitButton loading={loading} />

          <AuthDivider />

          <GoogleSignInButton />

          <p className="text-center text-sm text-[#806C5D] dark:text-[#C5AD99]">
            Don&apos;t have an account?{" "}
            <Link
              href="/sign-up"
              className="font-semibold text-[#A47D56] underline-offset-4 transition-colors hover:text-espresso hover:underline dark:text-antique-gold dark:hover:text-ivory"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default SignInForm;
