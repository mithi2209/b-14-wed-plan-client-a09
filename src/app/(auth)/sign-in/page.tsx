

import { createPageMetadata } from "@/lib/pageMetadata";

import SignInForm from "@/features/authentication/components/signInFormUI/SignInForm";

import AuthPageLayout from "@/features/authentication/components/authLayout/AuthPageLayout";

 

export const metadata = createPageMetadata({
  title: "Sign In",
  description:
    "Sign in to your WedPlan account to manage your wedding bookings, services, and profile.",
  path: "/sign-in",
  noIndex: true,
});

const SignInPage = () =>{  

  return (

    <AuthPageLayout>

      <SignInForm />
   
    </AuthPageLayout>

  );
};

export default SignInPage;
