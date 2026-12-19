
"use client";

import { toast } from "sonner";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { authClient } from "@/lib/auth-client";

interface UseSignOutOptions {
  /** Custom sign-out handler. When omitted, the shared auth client is used. */
  onSignOut?: () => void | Promise<void>;
  /** Runs after a successful sign-out (for example, closing a drawer). */
  onSuccess?: () => void;
}

/** Shared sign-out flow used by the profile menu and the dashboard sidebar. */
export function useSignOut({ onSignOut, onSuccess }: UseSignOutOptions = {}) {
  
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const signOut = async () => {
    try {
      setIsSigningOut(true);

      if (onSignOut) {
        await onSignOut();
      } 
      else {
        const { error } = await authClient.signOut();

        if (error) {
          throw new Error(error.message || "Failed to log out.");
        }

      }
      
      toast.info("Logged out successfully.");
      router.push("/");
      onSuccess?.();
    } 
    catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to log out. Please try again.",
      );
    } 
    finally {
      setIsSigningOut(false);
    }
  };

  return { signOut, isSigningOut };
}
