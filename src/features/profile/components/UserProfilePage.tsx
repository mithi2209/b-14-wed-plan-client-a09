"use client";

import ProfileDetails from "@/features/profile/components/ProfileDetails";
import ProfileForm from "@/features/profile/components/ProfileForm";
import ProfileHeader from "@/features/profile/components/ProfileHeader";
import { authClient } from "@/lib/auth-client";

const UserProfilePage = () => {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center px-4">
        <p className="text-sm text-muted-foreground">Loading your profile...</p>
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center px-4">
        <p className="text-sm text-muted-foreground">
          Please sign in to view your profile.
        </p>
      </div>
    );
  }

  const user = session.user;

  return (
    <main className="mx-auto w-full max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:py-12">
      <ProfileHeader />

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
        <div className="lg:col-span-5">
          <ProfileDetails user={user} />
        </div>

        <section className="rounded-2xl border border-border/70 bg-card p-5 shadow-sm sm:p-6 lg:col-span-7">
          <div className="mb-6 border-b border-border/70 pb-5">
            <h2 className="text-lg font-semibold text-espresso dark:text-ivory">
              Edit profile
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Update your name and profile photo. Changes apply to your WedPlan
              account.
            </p>
          </div>
          <div className="mx-auto w-full max-w-xl">
            <ProfileForm user={user} />
          </div>
        </section>
      </div>
    </main>
  );
};

export default UserProfilePage;
