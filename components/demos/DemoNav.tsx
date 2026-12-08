"use client";

import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";

/** Site menu for the demo businesses: a row on desktop, <details> on phones. */
export function DemoNav({
  label,
  base,
  items,
  panelClass,
}: {
  label: string;
  base: string;
  items: { href: string; label: string }[];
  panelClass: string;
}) {
  const pathname = usePathname();
  // Plain <a>: a full load closes the <details> menu, which client-side navigation would leave open.
  const links = items.map((item) => {
    const href = base + item.href;
    const current = pathname === href ? "page" : pathname.startsWith(`${href}/`) ? "true" : undefined;
    return (
      <a
        key={item.href}
        href={href}
        aria-current={current}
        className="py-3 underline-offset-8 hover:underline aria-[current]:underline aria-[current]:decoration-2"
      >
        {item.label}
      </a>
    );
  });
  return (
    <>
      <nav aria-label={label} className="hidden gap-7 lg:flex">
        {links}
      </nav>
      <details className="lg:hidden">
        <summary className="flex size-11 cursor-pointer list-none items-center justify-center [&::-webkit-details-marker]:hidden">
          <Menu className="size-6" aria-hidden="true" />
          <span className="sr-only">Menu</span>
        </summary>
        <nav aria-label={label} className={`absolute inset-x-0 z-20 flex flex-col px-6 py-2 shadow-lg ${panelClass}`}>
          {links}
        </nav>
      </details>
    </>
  );
}
