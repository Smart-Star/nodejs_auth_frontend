"use client";

import { Address } from "./address";
import { ProfileHeader } from "./profile-header";
import { UserProfileType } from "@/types/user.types";
import { PersonalDetails } from "./personal-details";
import { Separator } from "@/components/ui/separator";

type Props = {
  user: UserProfileType;
};

export function ProfileOverview({ user }: Props) {
  return (
    <div className='space-y-8'>
      <ProfileHeader user={user} />
      <Separator />

      <PersonalDetails user={user} />
      <Separator />

      <Address user={user} />
    </div>
  );
}
