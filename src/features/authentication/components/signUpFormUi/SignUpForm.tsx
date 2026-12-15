

// "use client";

// import Link from "next/link";
// import { toast } from "sonner";

// import { useRouter } from "next/navigation";
// import { authClient } from "@/lib/auth-client";
// import { validatePassword } from "../../validition";

// import AuthDivider from "../AuthDivider";
// import SignUpHeader from "./SignUpHeader";
// import SignUpFields from "./SignUpFields";
// import PasswordField from "./PasswordField";
// import ProfileImageField from "./ProfileImageField";
// import SignUpSubmitButton from "./SignUpSubmitButton";
// import GoogleSignInButton from "../GoogleSignInButton";

// import { uploadProfileImage } from "@/lib/uploadImage/uploadImage";
// import React, { useEffect, useState, type FormEvent } from "react";
// import AccountRoleSelector, { type AccountRole } from "./AccountRoleSelector";

// const SignUpForm = () => {

//   const router = useRouter();

//   // Form states
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState<AccountRole>("customer");

//   // Profile image states
//   const [imageUrl, setImageUrl] = useState("");
//   const [imageFile, setImageFile] = useState<File | null>(null);
//   const [previewUrl, setPreviewUrl] = useState("");

//   // Loading state
//   const [loading, setLoading] = useState(false);

//   // Cleanup preview URL
//   useEffect(() => {
//     return () => {
//       if (previewUrl.startsWith("blob:")) {
//         URL.revokeObjectURL(previewUrl);
//       }
//     };
//   }, [previewUrl]);

//   // Handle sign up
//   const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     if (!name.trim() || !email.trim() || !password) {
//       toast.error("Please fill in all required fields.");
//       return;
//     }

//     if (!validatePassword(password)) {
//       toast.error("Please meet all password requirements.");
//       return;
//     }

//     try {
//       setLoading(true);

//       // Upload profile image if a file is selected
//       const profileImage = imageFile
//         ? await uploadProfileImage(imageFile)
//         : imageUrl.trim() || undefined;

//       const { error } = await authClient.signUp.email({
//         name: name.trim(),
//         email: email.trim(),
//         password,
//         image: profileImage,
//         role,
//       });

//       if (error) {
//         throw new Error(error.message || "SignUp failed.");
//       }

//       toast.success(
//         "Your WedPlan account has been created! Please Login Now...",
//       );

//       router.push("/sign-in");
//       router.refresh();
//     } 
//     catch (error) {
//       const message =
//         error instanceof Error
//           ? error.message
//           : "Something went wrong. Please try again.";

//       toast.error(message);
//     } 
//     finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="w-full">
//       <SignUpHeader />

//       <form onSubmit={handleSignUp} className="space-y-4 sm:space-y-5">
//         {/* Name and Email */}
//         <SignUpFields
//           name={name}
//           email={email}
//           setName={setName}
//           setEmail={setEmail}
//         />

//         {/* Password */}
//         <PasswordField password={password} setPassword={setPassword} />

//         {/* Profile Image */}
//         <ProfileImageField
//           imageUrl={imageUrl}
//           setImageUrl={setImageUrl}
//           imageFile={imageFile}
//           setImageFile={setImageFile}
//           previewUrl={previewUrl}
//           setPreviewUrl={setPreviewUrl}
//         />

//         {/* Role */}
//         <AccountRoleSelector role={role} setRole={setRole} />

//         {/* Submit */}
//         <div className="space-y-4 pt-1">
//           <SignUpSubmitButton loading={loading} />

//           {/* Divider */}
//           <AuthDivider />

//           {/* Google Sign In */}
//           <GoogleSignInButton />

//           {/* Login link */}
//           <p className="text-center text-sm text-[#806C5D] dark:text-[#C5AD99]">
//             Already have an account?{" "}
//             <Link
//               href="/sign-in"
//               className="font-semibold text-[#A47D56] underline-offset-4 transition-colors hover:text-espresso hover:underline dark:hover:text-ivory"
//             >
//               Sign In
//             </Link>
//           </p>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default SignUpForm;


// ---------------------------------------------------



"use client";

import Link from "next/link";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

import { authClient } from "@/lib/auth-client";
import { uploadProfileImage } from "@/lib/uploadImage/uploadImage";
import { validatePassword } from "../../validition";

import AuthDivider from "../AuthDivider";
import SignUpHeader from "./SignUpHeader";
import SignUpFields from "./SignUpFields";
import PasswordField from "./PasswordField";
import ProfileImageField from "./ProfileImageField";
import SignUpSubmitButton from "./SignUpSubmitButton";
import GoogleSignInButton from "../GoogleSignInButton";
import AccountRoleSelector, { type AccountRole } from "./AccountRoleSelector";

const SignUpForm = () => {

  const router = useRouter();

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<AccountRole>("customer");

  // Profile image states
  const [imageUrl, setImageUrl] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");

  // Loading state
  const [loading, setLoading] = useState(false);

  // Cleanup preview URL
  useEffect(() => {
    return () => {
      if (previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  // Handle sign up
  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !password) {
      toast.error("Please fill in all required fields.");
      return;
    }

    if (!validatePassword(password)) {
      toast.error("Please meet all password requirements.");
      return;
    }

    try {
      setLoading(true);

      const profileImage = imageFile
        ? await uploadProfileImage(imageFile)
        : imageUrl.trim() || undefined;

      const { error } = await authClient.signUp.email({
        name: name.trim(),
        email: email.trim(),
        password,
        image: profileImage,
        role,
      });

      if (error) {
        throw new Error(error.message || "SignUp failed.");
      }

      toast.success(
        "Your WedPlan account has been created! Please Login Now...",
      );

      router.push("/sign-in");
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

    <div className="w-full ">


      <SignUpHeader />

      <form onSubmit={handleSignUp} className="space-y-3.5 lg:space-y-4 sm:space-y-4.5">

        {/* Name and Email */}
        <SignUpFields
          name={name}
          email={email}
          setName={setName}
          setEmail={setEmail}
        />

        {/* Password */}
        <PasswordField
          password={password}
          setPassword={setPassword}
        />

        {/* Profile Image */}
        <ProfileImageField
          imageUrl={imageUrl}
          setImageUrl={setImageUrl}
          imageFile={imageFile}
          setImageFile={setImageFile}
          previewUrl={previewUrl}
          setPreviewUrl={setPreviewUrl}
        />

        {/* Account Role */}
        <AccountRoleSelector
          role={role}
          setRole={setRole}
        />

        {/* Submit and Social Login */}
        <div className="space-y-3 pt-1 sm:pt-2">
          <SignUpSubmitButton loading={loading} />

          <AuthDivider />

          <GoogleSignInButton />

          <p className="pt-0.5 text-center text-xs text-[#806C5D] dark:text-[#C5AD99] sm:text-sm">
            Already have an account?{" "}
            <Link
              href="/sign-in"
              className="font-semibold text-[#A47D56] underline-offset-4 transition-colors hover:text-espresso hover:underline dark:hover:text-ivory"
            >
              Sign In
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default SignUpForm;

