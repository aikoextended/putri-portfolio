"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { slug: string; label: string };

export default function NavDropdown({
  label,
  basePath,
  items,
  onNavigate,
}: {
  label: string;
  basePath: string;
  items: Item[];
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const sectionActive = pathname.startsWith(basePath);

  const itemClass = (active: boolean) =>
    `block transition-colors hover:text-foreground ${
      active ? "font-medium text-foreground" : "text-muted"
    }`;

  return (
    <li className="group relative">
      {/* Desktop */}
      <button
        className={`hidden items-center gap-1 transition-colors hover:text-foreground group-hover:text-foreground md:flex ${
          sectionActive ? "font-medium text-foreground" : "text-muted"
        }`}
      >
        {label}
        <span className="text-xs">▾</span>
      </button>

      <div className="invisible absolute left-0 top-full z-10 hidden pt-2 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 md:block">
        <ul className="min-w-48 rounded-lg border border-muted/30 bg-surface p-2 shadow-lg">
          {items.map((item) => {
            const href = `${basePath}/${item.slug}`;
            return (
              <li key={item.slug}>
                <Link
                  href={href}
                  className={`${itemClass(
                    pathname === href
                  )} rounded-md px-3 py-2 hover:bg-card`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Mobile */}
      <div className="md:hidden">
        <p className={sectionActive ? "font-medium text-foreground" : "text-muted"}>
          {label}
        </p>
        <ul className="ml-1 mt-2 space-y-2 border-l border-muted/30 pl-3">
          {items.map((item) => {
            const href = `${basePath}/${item.slug}`;
            return (
              <li key={item.slug}>
                <Link
                  href={href}
                  onClick={onNavigate}
                  className={itemClass(pathname === href)}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </li>
  );
}
