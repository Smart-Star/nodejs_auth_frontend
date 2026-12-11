"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type SettingsNavigationProps = {
  isAdmin: boolean;
};

const navigationItems = [
  { label: "General", href: "/settings" },
  { label: "Users", href: "/settings/users", adminOnly: true },
  { label: "Changelog", href: "/settings/changelog", adminOnly: true },
];

export function SettingsNavigation({ isAdmin }: SettingsNavigationProps) {
  const pathname = usePathname();

  return (
    <nav aria-label='Settings'>
      <ul className='flex flex-col gap-1 pr-4'>
        {navigationItems
          .filter((item) => !item.adminOnly || isAdmin)
          .map((item) => {
            const isActive =
              item.href === "/settings"
                ? pathname === item.href
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`block rounded-md px-3 py-2 text-sm transition-colors ${
                    isActive
                      ? "bg-primary/10 font-medium text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}>
                  {item.label}
                </Link>
              </li>
            );
          })}
      </ul>
    </nav>
  );
}
