import Image from "next/image";
import Link from "next/link";
import { projectCategories } from "@/data/categories";
import { projects } from "@/data/projects";

export default function ProjectsView({ activeSlug }: { activeSlug?: string }) {
  const filters = [
    { slug: undefined, label: "All", href: "/projects" },
    ...projectCategories.map((c) => ({
      slug: c.slug,
      label: c.label,
      href: `/projects/${c.slug}`,
    })),
  ];

  const list = activeSlug
    ? projects.filter((p) => p.categorySlug === activeSlug)
    : projects;

  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <h1 className="font-heading text-3xl font-medium text-foreground md:text-4xl">
        Project
      </h1>

      {/* Filter kategori */}
      <nav aria-label="Filter kategori" className="mt-8 flex flex-wrap gap-2">
        {filters.map((f) => {
          const active = f.slug === activeSlug;
          return (
            <Link
              key={f.label}
              href={f.href}
              scroll={false}
              className={`rounded-full border px-4 py-2 font-sans text-sm transition-colors ${
                active
                  ? "border-foreground bg-foreground font-medium text-background"
                  : "border-muted/30 text-muted hover:border-muted hover:text-foreground"
              }`}
            >
              {f.label}
            </Link>
          );
        })}
      </nav>

        {/* Daftar project */}
        {list.length === 0 ? (
        <p className="mt-12 font-sans text-base text-muted md:text-lg">
            Belum ada project di kategori ini.
        </p>
        ) : (
        <div className="mt-12 grid md:-mx-6 md:grid-cols-3 md:gap-y-9">
            {list.map((project, i) => (
            <Link
                key={project.slug}
                href={`/projects/${project.categorySlug}/${project.slug}`}
                className={`group flex h-full flex-col border-muted/30 py-5 md:px-6 ${
                  (i % 3 !== 2 && i !== list.length - 1) ||
                  (list.length % 3 === 0 && i % 3 !== 2)
                    ? "md:border-r"
                    : ""
                }`}
                >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                />
                </div>

                <h3 className="mt-6 font-sans text-base font-medium text-foreground md:text-lg">
                {project.title}
                </h3>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-muted/30 bg-card px-2.5 py-0.5 font-sans text-xs text-muted"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <p className="mt-auto flex items-center gap-2 pt-10 font-sans text-sm font-normal text-muted transition-colors group-hover:text-foreground">
                Details
                <span className="transition-transform group-hover:translate-x-1">
                    →
                </span>
                </p>
            </Link>
            ))}
        </div>
        )}
    </section>
  );
}