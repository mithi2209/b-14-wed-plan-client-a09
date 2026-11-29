

import Link from "next/link";

import { ArrowLeft } from "lucide-react";

import { createPageMetadata } from "@/lib/pageMetadata";

import SignInForm from "@/features/authentication/components/signInFormUI/SignInForm";

import {
  AnimatedCard,
  FloatingDecoration,
} from "@/features/authentication/components/signInFormUI/SignInAnimations";

export const metadata = createPageMetadata({
  title: "Sign In",
  description:
    "Sign in to your WedPlan account to manage your wedding bookings, services, and profile.",
  path: "/sign-in",
  noIndex: true,
});

const SignInPage = () => {
  return (

    <main className="relative flex min-h-screen flex-col overflow-hidden bg-ivory px-4 transition-colors duration-300 dark:bg-dark-espresso sm:px-6">

      {/* Background Decorations */}

      <FloatingDecoration className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-antique-gold/15 blur-3xl" />
      <FloatingDecoration className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#A47D56]/15 blur-3xl" />

      <section className="relative z-10 flex flex-1 items-center justify-center py-10 sm:py-14">
        <div className="mx-auto w-full max-w-md sm:max-w-lg md:max-w-xl">
          {/* Back to Home */}
          <Link
            href="/"
            className="mb-5 inline-flex items-center gap-2 rounded-lg text-sm font-medium text-[#806C5D] transition-colors hover:text-[#A47D56] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-antique-gold/40 dark:text-[#C5AD99] dark:hover:text-antique-gold"
          >
            <ArrowLeft size={17} aria-hidden="true" />
            Back to Home
          </Link>

          {/* Sign In Card */}
          <AnimatedCard>
            <div className="rounded-3xl border border-beige/90 bg-white/80 p-6 shadow-[0_20px_70px_-30px_rgba(56,40,32,0.28)] ring-1 ring-antique-gold/10 backdrop-blur-xl transition-colors duration-300 dark:border-[#514033] dark:bg-[#30241C]/90 dark:ring-antique-gold/5 sm:p-8 md:p-10">
              <SignInForm />
            </div>
          </AnimatedCard>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-5 text-center text-xs text-[#A99585] dark:text-[#9B8675]">
        © {new Date().getFullYear()} WedPlan. Made for your forever.
      </footer>
      
    </main>
  );
};

export default SignInPage;
