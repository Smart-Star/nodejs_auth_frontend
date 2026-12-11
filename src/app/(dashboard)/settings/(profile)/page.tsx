import { getSession } from "@/lib/session";
import { ProfileOverview } from "@/components/dashboard/settings/profile-overview";

export default async function ProfileOverviewPge() {
  const user = await getSession();
  if (!user) return null;

  return (
    <div className=''>
      <ProfileOverview user={user!} />;
    </div>
  );
}
