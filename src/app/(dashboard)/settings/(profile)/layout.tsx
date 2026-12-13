import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { SettingsNav } from "@/components/dashboard/settings/settings-nav";

export default async function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Card className='p-10 gap-0 flex flex-row h-full'>
      <div className='basis-[15%]'>
        <SettingsNav />
      </div>

      <Separator orientation='vertical' className='ml-6 mr-14' />

      <div className='basis-[85%]'>{children}</div>
    </Card>
  );
}
