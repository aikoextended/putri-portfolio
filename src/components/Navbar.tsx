"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import NavDropdown from "./NavDropdown";
import { projectCategories, experienceCategories } from "@/data/categories";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  const linkClass = (active: boolean) =>
    `transition-colors hover:text-foreground ${
      active ? "font-medium text-foreground" : "text-muted"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-muted/30 bg-surface">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          onClick={close}
          className="font-sans text-lg font-medium text-foreground"
        >
          Putri.
        </Link>

        <button
          className="text-2xl text-foreground md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Buka menu"
          aria-expanded={open}
        >
          {open ? "✕" : "☰"}
        </button>

        <ul
          className={`${
            open ? "flex" : "hidden"
          } absolute left-0 top-full z-20 w-full flex-col gap-4 border-b border-muted/30 bg-surface px-6 py-4 text-sm md:static md:flex md:w-auto md:flex-row md:items-center md:gap-6 md:border-0 md:p-0`}
        >
          <li>
            <Link href="/" onClick={close} className={linkClass(pathname === "/")}>
              About Me
            </Link>
          </li>

          <NavDropdown
            label="Project"
            basePath="/projects"
            items={projectCategories}
            onNavigate={close}
          />
          <NavDropdown
            label="Experience"
            basePath="/experience"
            items={experienceCategories}
            onNavigate={close}
          />

          <li>
            <Link
              href="/contact"
              onClick={close}
              className={linkClass(pathname === "/contact")}
            >
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}