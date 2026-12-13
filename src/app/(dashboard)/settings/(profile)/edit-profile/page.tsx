import { Suspense } from "react";
import { getUserProfileDataAction } from "@/actions/user.actions";
import { EditProfile } from "@/components/dashboard/settings/edit-profile";

async function EditProfileContent() {
  const userProfile = await getUserProfileDataAction();
  if (!userProfile.data) return null;

  return <EditProfile user={userProfile.data} />;
}

export default async function EditProfilePge() {
  return (
    <Suspense fallback={<div className='p-4 text-sm'>Loading profile...</div>}>
      <EditProfileContent />
    </Suspense>
  );
}
