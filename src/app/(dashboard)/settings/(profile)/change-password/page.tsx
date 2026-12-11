import { getSession } from "@/lib/session";
import { EditProfile } from "@/components/dashboard/settings/edit-profile";

export default async function ChangePasswordPge() {
  const user = await getSession();
  if (!user) return null;

  return (
    <div className=''>
      <p>Change me</p>
    </div>
  );
}
