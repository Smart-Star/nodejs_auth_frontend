import { InfoField } from "./profile-info-field";
import { UserProfileType } from "@/types/user.types";

type Props = {
  user: UserProfileType;
};

export function Address({ user }: Props) {
  return (
    <section className='space-y-5'>
      <h3 className='text-lg font-semibold text-foreground'>Address</h3>

      <div className='grid grid-cols-1 gap-y-6 sm:grid-cols-3'>
        <InfoField label='Country' value={user.country} />
        <InfoField label='City / State' value={user.city_state} />
      </div>
    </section>
  );
}
