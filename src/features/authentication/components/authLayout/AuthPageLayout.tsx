import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import AuthVisualPanel from "./AuthVisualPanel";
import AuthFooter from "./AuthFooter";

interface AuthPageLayoutProps {
  children: React.ReactNode;
  maxWidth?: string;
}

const AuthPageLayout = ({
  children,
  maxWidth = "max-w-md",
}: AuthPageLayoutProps) => {

  return (
    // <main className="flex min-h-screen items-center justify-center bg-[#F1EAE0] px-4 py-6 transition-colors duration-300 dark:bg-[#17110D] sm:px-6 lg:py-8">
    
    <main className="flex min-h-screen items-center justify-center bg-[#F1EAE0] px-4 py-6 transition-colors duration-300 dark:bg-[#17110D] sm:px-8 sm:py-8 lg:px-8 lg:py-16">

      {/* <div className="grid w-full max-w-6xl grid-cols-1 items-stretch overflow-hidden rounded-[28px] border border-[#E3D6C6] bg-[#FFFCF7] shadow-[0_25px_80px_-30px_rgba(56,40,32,0.22)] transition-colors duration-300 dark:border-[#514033] dark:bg-[#261C15] dark:shadow-[0_25px_80px_-30px_rgba(0,0,0,0.55)] lg:min-h-170 lg:grid-cols-2 xl:min-h-180"> */}

      <div className=" w-full max-w-6xl grid grid-cols-1 items-stretch overflow-hidden rounded-[28px] border border-[#E3D6C6] bg-[#FFFCF7] shadow-[0_25px_80px_-30px_rgba(56,40,32,0.22)] transition-colors duration-300 dark:border-[#514033] dark:bg-[#261C15] dark:shadow-[0_25px_80px_-30px_rgba(0,0,0,0.55)] lg:grid-cols-2 ">
        
        {/* Left animated visual panel */}
        <AuthVisualPanel />

        {/* Right form panel */}
        {/* <section className="flex min-w-0 flex-col px-5 py-5 sm:px-8 sm:py-6 lg:px-10 lg:py-6 xl:px-12"> */}

        <section className="flex min-w-0 flex-col px-5 py-6 sm:px-8 sm:py-7 lg:px-0 lg:py-0 bg-[radial-gradient(ellipse_at_15%_15%,rgba(185,154,117,0.25),transparent_45%),radial-gradient(ellipse_at_85%_85%,rgba(168,140,117,0.20),transparent_45%)] dark:bg-[radial-gradient(ellipse_at_20%_20%,rgba(185,154,117,0.22),transparent_45%),radial-gradient(ellipse_at_85%_85%,rgba(112,83,67,0.35),transparent_45%)] ">

          {/* Mobile logo */}
          <div className="mb-4 lg:hidden">

            <Link href="/" className="inline-flex flex-col">
              <span className="font-heading text-3xl text-espresso dark:text-ivory">
                Wed<span className="text-[#B99A75]">Plan.</span>
              </span>

              <span className="mt-1 text-[9px] uppercase tracking-[0.25em] text-[#9C8776] dark:text-[#BCA58E]">
                Plan your perfect day
              </span>
            </Link>
          </div>

          {/* Back to home */}
          <div className="flex justify-end">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 rounded-full px-0 pt-0 text-sm font-medium text-[#806C5D] transition-colors hover:text-[#A98255] dark:text-[#C5AD99] dark:hover:text-[#D8BE98] lg:px-5 lg:pt-9"
            >
              <ArrowLeft
                size={16}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
              Back to Home
            </Link>
          </div>

          {/* Form content */}
          <div className="flex flex-1 items-center justify-center py-5 sm:py-6 ">
            <div className={`mx-auto w-full sm:max-w-xl lg:max-w-lg `}>
              {children}

            </div>
          </div>

          <AuthFooter />
        </section>
      </div>
    </main>
  );
};

export default AuthPageLayout;