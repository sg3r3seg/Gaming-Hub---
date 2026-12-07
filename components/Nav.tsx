"use client";

import { Home, Settings, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Dict } from "@/lib/i18n";

// Add a link here only when its page actually works.
export function Nav({ t, username }: { t: Dict; username: string }) {
  const path = usePathname();
  const items = [
    { href: "/", label: t.home, Icon: Home },
    { href: `/u/${username}`, label: t.profile, Icon: User },
    { href: "/settings", label: t.settings, Icon: Settings },
  ];
  return (
    <nav className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:inset-y-0 md:start-0 md:end-auto md:w-60 md:border-t-0 md:border-e md:p-4">
      <p className="brand hidden px-3 pb-6 text-2xl md:block">GAMING HUB</p>
      <ul className="flex justify-around md:flex-col md:gap-1">
        {items.map(({ href, label, Icon }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={path === href ? "page" : undefined}
              className="flex flex-col items-center gap-1 rounded-xl px-4 py-3 text-xs text-muted transition hover:text-text aria-[current=page]:text-neon md:flex-row md:gap-3 md:text-base md:aria-[current=page]:bg-raised"
            >
              <Icon size={22} aria-hidden />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
