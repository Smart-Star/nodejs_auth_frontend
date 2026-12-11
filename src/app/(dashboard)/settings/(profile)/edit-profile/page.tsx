import { getSession } from "@/lib/session";
import { EditProfile } from "@/components/dashboard/settings/edit-profile";

export default async function EditProfilePge() {
  const user = await getSession();
  if (!user) return null;

  return (
    <div className=''>
      <EditProfile user={user!} />;
    </div>
  );
}
