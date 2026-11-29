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
import { AnimatedItem, FormEntrance } from "./SignInAnimations";


const SignInForm = () => {


  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSignIn = async (e:  React.FormEvent<HTMLFormElement>) => {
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
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormEntrance>
      <div className="w-full space-y-6">
        <AnimatedItem direction="up">
          <SignInHeader />
        </AnimatedItem>

        <form onSubmit={handleSignIn} className="space-y-5">
            
          <AnimatedItem direction="left">
            <SignInFields email={email} setEmail={setEmail} />
          </AnimatedItem>

          <AnimatedItem direction="right">
            <PasswordField password={password} setPassword={setPassword} />
          </AnimatedItem>

          <AnimatedItem direction="left">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <RememberMe
                rememberMe={rememberMe}
                setRememberMe={setRememberMe}
              />

              <Link
                href="/forgot-password"
                className="text-sm font-semibold text-[#A47D56] transition-colors hover:text-espresso hover:underline dark:text-antique-gold dark:hover:text-ivory"
              >
                Forgot Password?
              </Link>
            </div>
          </AnimatedItem>

          <div className="space-y-5 pt-1">
            <AnimatedItem direction="up">
              <SignInSubmitButton loading={loading} />
            </AnimatedItem>

            <AnimatedItem direction="up">
              <AuthDivider />
            </AnimatedItem>

            <AnimatedItem direction="up">
              <GoogleSignInButton />
            </AnimatedItem>

            <AnimatedItem direction="up">
              <p className="text-center text-sm text-[#806C5D] dark:text-[#C5AD99]">
                Don&apos;t have an account?{" "}
                <Link
                  href="/sign-up"
                  className="font-semibold text-[#A47D56] underline-offset-4 transition-colors hover:text-espresso hover:underline dark:text-antique-gold dark:hover:text-ivory"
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
