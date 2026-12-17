

import { createPageMetadata } from "@/lib/pageMetadata";

import SignUpForm from "@/features/authentication/components/signUpFormUi/SignUpForm";

import AuthPageLayout from "@/features/authentication/components/authLayout/AuthPageLayout";

export const metadata = createPageMetadata({
  title: "Create Account",
  description:
    "Join WedPlan to discover wedding vendors, save your favorite services, and plan your big day.",
  path: "/sign-up",
  noIndex: true,
});

const SignUpPage = () => {

  return (

    <AuthPageLayout>

      <SignUpForm />
      
    </AuthPageLayout>
  );
};

export default SignUpPage;
