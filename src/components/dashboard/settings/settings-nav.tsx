"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { settings_nav_links } from "@/components/constants/settings.constants";

export function SettingsNav() {
  const pathname = usePathname();

  return (
    <nav className='flex flex-col justify-between space-y-1 pr-8'>
      {settings_nav_links.map((item) => {
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "w-full rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
              isActive
                ? "bg-sidebar-accent/30"
                : // ? "bg-sidebar-accent/30 text-sky-800 dark:text-sky-400"
                  "text-foreground/75 hover:text-accent-foreground",
            )}>
            {item.label}
          </Link>
        );
      })}

      <div className='pt-10'>
        <Button className='bg-transparent hover:bg-transparent text-destructive transition-colors hover:text-red-600'>
          Delete Account
        </Button>
      </div>
    </nav>
  );
}
