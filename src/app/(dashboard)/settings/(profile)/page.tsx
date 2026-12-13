import { Suspense } from "react";
import { getUserProfileDataAction } from "@/actions/user.actions";
import { ProfileOverview } from "@/components/dashboard/settings/profile-overview";

async function ProfileOverviewContent() {
  const userProfile = await getUserProfileDataAction();
  if (!userProfile.data) return null;

  return <ProfileOverview user={userProfile.data} />;
}

export default function ProfileOverviewPge() {
  return (
    <Suspense fallback={<div className='p-4 text-sm'>Loading profile...</div>}>
      <ProfileOverviewContent />
    </Suspense>
  );
}
