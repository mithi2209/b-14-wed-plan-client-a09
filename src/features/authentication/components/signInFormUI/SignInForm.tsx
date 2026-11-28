

"use client";

import Link from "next/link";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

import { authClient } from "@/lib/auth-client";
import { useState, type FormEvent } from "react";

import RememberMe from "./RememberMe";
import SignInHeader from "./SignInHeader";
import SignInFields from "./SignInFields";
import PasswordField from "./PasswordField";

import SignInSubmitButton from "./SignInSubmitButton";
import GoogleSignInButton from "../GoogleSignInButton";

import { AnimatedItem, FormEntrance } from "./SignInAnimations";


const SignInForm = () => {

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSignIn = async (e: FormEvent<HTMLFormElement>) => {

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

      toast.success("Welcome back to WedPlan!");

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
    <FormEntrance>
      <div className="w-full max-w-2xl space-y-7">

        {/* Header */}
        <AnimatedItem direction="up">
          <SignInHeader />
        </AnimatedItem>

        <form onSubmit={handleSignIn} className="space-y-6">

          {/* Email */}
          <AnimatedItem direction="left">
            <SignInFields
              email={email}
              setEmail={setEmail}
            />
          </AnimatedItem>

          {/* Password */}
          <AnimatedItem direction="right">
            <PasswordField
              password={password}
              setPassword={setPassword}
            />
          </AnimatedItem>

          {/* Remember Me and Forgot Password */}
          <AnimatedItem direction="left">
            <div className="flex flex-wrap items-center justify-between gap-3">

              <RememberMe
                rememberMe={rememberMe}
                setRememberMe={setRememberMe}
              />

              <Link
                href="/forgot-password"
                className="text-sm font-semibold text-[#A47D56] transition-colors hover:text-espresso hover:underline dark:hover:text-ivory"
              >
                Forgot Password?
              </Link>

            </div>
          </AnimatedItem>

          {/* Submit and Google Sign In */}
          <div className="space-y-5 pt-2">

            <AnimatedItem direction="up">
              <SignInSubmitButton loading={loading} />
            </AnimatedItem>

            <AnimatedItem direction="up">
              <GoogleSignInButton />
            </AnimatedItem>

            {/* Sign Up Link */}
            <AnimatedItem direction="up">
              <p className="text-center text-sm text-[#806C5D] dark:text-[#C5AD99]">
                Don't have an account?{" "}
                <Link
                  href="/sign-up"
                  className="font-semibold text-[#A47D56] underline-offset-4 transition-colors hover:text-espresso hover:underline dark:hover:text-ivory"
                >
                  Sign Up
                </Link>
              </p>
            </AnimatedItem>

          </div>
        </form>
      </div>
    </FormEntrance>
  );
};

export default SignInForm;
