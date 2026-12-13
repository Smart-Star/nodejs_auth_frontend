import { cn } from "@/lib/utils";

type Props = {
  label: string;
  value: string;
  className?: string;
};

export function InfoField({ label, value, className }: Props) {
  return (
    <div className={cn(className)}>
      <p className='text-sm font-semibold text-foreground/85'>{label}</p>
      <p className='mt-1 text-base text-muted-foreground'>{value || "—"}</p>
    </div>
  );
}
