"use client";

import { cn } from "cn";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { User } from "@/types/common";

export type ProfileAvatarSize = "sm" | "md" | "lg";

interface ProfileAvatarProps {
  user: Pick<User, "name" | "image">;
  size?: ProfileAvatarSize;
  className?: string;
}

const sizeStyles: Record<ProfileAvatarSize, string> = {
  sm: "size-8 text-[11px]",
  md: "size-10 text-sm",
  lg: "size-20 text-xl",
};

const getInitials = (name?: string | null) => {
  const initials = (name ?? "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return initials || "U";
};

/** Shared avatar used in the navbar dropdown trigger and profile pages. */
const ProfileAvatar = ({
  user,
  size = "md",
  className,
}: ProfileAvatarProps) => {
  const displayName = user.name?.trim() || "WedPlan User";

  return (
    <Avatar
      className={cn(
        "shrink-0 ring-2 ring-antique-gold/45 dark:ring-antique-gold/35",
        sizeStyles[size],
        className,
      )}
    >
      <AvatarImage
        src={user.image || undefined}
        alt={`${displayName}'s profile image`}
      />
      <AvatarFallback className="bg-secondary font-semibold text-espresso dark:text-ivory">
        {getInitials(user.name)}
      </AvatarFallback>
    </Avatar>
  );
};

export default ProfileAvatar;
