import { getSession } from "@/lib/session";
import { tabs_trigger } from "@/components/constants/settings.constants";
import { EditProfile } from "@/components/dashboard/settings/edit-profile";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProfileOverview } from "@/components/dashboard/settings/profile-overview";

export default async function SettingsPge() {
  const user = await getSession();
  if (!user) return null;

  return (
    <div className='size-full flex flex-1 flex-col gap-6'>
      <Tabs defaultValue='overview' className='relative w-'>
        <TabsList variant='line' className='gap-8 mb-6 px-0'>
          <span className='absolute top-[35px] inset-x-0 border-b-2 border-border/70' />
          {tabs_trigger.map((nav) => (
            <TabsTrigger
              key={nav.value}
              value={nav.value}
              className='w-36 text-foreground/80 data-active:font-semibold data-active:text-primary hover:data-active:text-primary/90 dark:data-active:text-primary  dark:hover:data-active:text-primary/90 after:bg-primary hover:after:bg-primary/90'>
              {nav.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value='overview'>
          <ProfileOverview user={user!} />
        </TabsContent>

        <TabsContent value='edit-profile'>
          <EditProfile user={user!} />
        </TabsContent>

        <TabsContent value='change-password'>
          {/* <EditProfile user={user!} /> */}
        </TabsContent>
      </Tabs>
    </div>
  );
}
