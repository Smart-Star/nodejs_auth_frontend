import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // return <div>{children}</div>;
  return (
    <Card className='p-10 flex flex-row h-full'>
      <div className='basis-1/6 border-r border bg-amber-100'></div>
      <div className='basis-5/6 bg-green-100'></div>
    </Card>
  );
}
