import { formatLongDate } from "@/lib/utils";
import { InfoField } from "./profile-info-field";
import { UserProfileType } from "@/types/user.types";

type Props = {
  user: UserProfileType;
};

export function PersonalDetails({ user }: Props) {
  return (
    <section className='space-y-5'>
      <h3 className='text-lg font-semibold text-foreground'>
        Personal Details
      </h3>

      <div className='grid grid-cols-1 gap-y-6 sm:grid-cols-3'>
        <InfoField label='First Name' value={user.first_name} />
        <InfoField label='Last Name' value={user.last_name} />
        <InfoField label='Email Address' value={user.email} />
        <InfoField label='Phone Number' value={user.phone} />
        <InfoField label='Job Title' value={user.job_title} />
        <InfoField label='Gender' value={user.gender} />
        <InfoField
          label='Registration Date'
          value={`${formatLongDate(user.created_at)}`}
        />
        <InfoField
          label='About Me'
          value={user.about}
          className='col-span-2 max-w-xl'
        />
      </div>
    </section>
  );
}
