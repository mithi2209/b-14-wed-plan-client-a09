import { Mail, ShieldCheck, UserRound } from "lucide-react";

import type { User } from "@/types/common";

import ProfileAvatar from "./ProfileAvatar";

interface ProfileDetailsProps {
  user: User;
}

const ProfileDetails = ({ user }: ProfileDetailsProps) => {
  return (

    <section className="rounded-2xl border border-border/70 bg-card p-4 shadow-sm sm:p-6">

      <div className="mb-5 text-left">
        <h2 className="text-lg font-semibold text-espresso dark:text-ivory">
          Profile overview
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Your current account details (read-only summary).
        </p>
      </div>

      <div className="flex flex-row items-start gap-3 text-left sm:items-center sm:gap-5">
        <ProfileAvatar user={user} size="lg" className="size-16 shrink-0 sm:size-20 lg:size-24" />

        <div className="min-w-0 flex-1 space-y-2 sm:space-y-3">
          <div className="min-w-0">
            <h3 className="wrap-break-word text-base font-semibold leading-snug text-espresso dark:text-ivory sm:text-lg lg:text-xl">
              {user.name || "WedPlan User"}
            </h3>
            <p className="mt-0.5 text-sm text-muted-foreground capitalize">
              {user.role || "Customer"}
            </p>
          </div>

          <div className="flex flex-row flex-wrap items-start gap-1.5 text-sm text-muted-foreground sm:gap-2">
            <Mail className="mt-0.5 size-4 shrink-0" />
            <span className="min-w-0 flex-1 wrap-break-word">
              {user.email || "No email available"}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-3 border-t border-border/70 pt-5 sm:grid-cols-2">
        <div className="flex items-start gap-3 rounded-xl bg-secondary/40 p-3 sm:items-center">
          <UserRound className="mt-0.5 size-5 shrink-0 text-[#A47D56] dark:text-antique-gold sm:mt-0" />
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">Account name</p>
            <p className="wrap-break-word text-sm font-medium text-foreground">
              {user.name || "Not provided"}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 rounded-xl bg-secondary/40 p-3 sm:items-center">
          <ShieldCheck className="mt-0.5 size-5 shrink-0 text-[#A47D56] dark:text-antique-gold sm:mt-0" />
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">Account role</p>
            <p className="wrap-break-word text-sm font-medium capitalize text-foreground">
              {user.role || "Customer"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileDetails;
