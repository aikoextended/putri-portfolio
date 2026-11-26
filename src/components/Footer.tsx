import Link from "next/link";
import { projectCategories, experienceCategories } from "@/data/categories";
import { contactLinks } from "@/data/contact";

const linkClass = "transition-colors hover:text-foreground";

export default function Footer() {
  return (
    <footer className="border-t border-muted/30 bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          {/* Kiri: nama + lokasi */}
          <div>
            <Link
              href="/"
              className="font-sans text-lg font-medium text-foreground"
            >
              Putri.
            </Link>
            <p className="mt-2 font-sans text-sm text-muted">
              Surabaya, Indonesia
            </p>
          </div>

          {/* Kanan: quick links */}
          <div className="flex gap-16 md:gap-24">
            <div>
              <h3 className="font-sans text-base font-medium text-foreground">
                Project
              </h3>
              <ul className="mt-4 space-y-3 font-sans text-sm text-muted">
                {projectCategories.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/projects/${item.slug}`}
                      className={linkClass}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-base font-medium text-foreground">
                Experience
              </h3>
              <ul className="mt-4 space-y-3 font-sans text-sm text-muted">
                {experienceCategories.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/experience/${item.slug}`}
                      className={linkClass}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-base font-medium text-foreground">
                Contact
              </h3>
              <ul className="mt-4 space-y-3 font-sans text-sm text-muted">
                {contactLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className={linkClass}
                      {...(item.external && {
                        target: "_blank",
                        rel: "noopener noreferrer",
                      })}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bawah: copyright */}
        <p className="mt-6 pt-6 font-sans text-sm text-muted">
          © {new Date().getFullYear()} Putri Meyliya Rachmawati
        </p>
      </div>
    </footer>
  );
}