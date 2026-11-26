import Link from "next/link";
import { experienceCategories } from "@/data/categories";
import { formatPeriod, getSortedExperiences } from "@/data/experience";

export default function ExperienceView({
  activeSlug,
}: {
  activeSlug?: string;
}) {
  const filters = [
    { slug: undefined, label: "All", href: "/experience" },
    ...experienceCategories.map((c) => ({
      slug: c.slug,
      label: c.label,
      href: `/experience/${c.slug}`,
    })),
  ];

const all = getSortedExperiences();
const list = activeSlug
    ? all.filter((e) => e.categorySlug === activeSlug)
    : all;

  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <h1 className="font-heading text-3xl font-medium text-foreground md:text-4xl">
        Experience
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

      {/* Timeline */}
      {list.length === 0 ? (
        <p className="mt-12 font-sans text-base text-muted md:text-lg">
          Belum ada pengalaman di kategori ini.
        </p>
      ) : (
        <ol className="mt-12">
          {list.map((exp, i) => {
            const isLast = i === list.length - 1;
            return (
                <li
                key={exp.id}
                className="relative grid gap-x-8 gap-y-2 pb-12 last:pb-0 md:grid-cols-[13rem_1fr]"
                >
                {/* Bullet + garis vertikal */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-2 h-3 w-3 rounded-full bg-foreground"
                />
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-2 left-[5px] top-5 w-px bg-muted/30"
                  />
                )}

                {/* Kiri: tanggal (di kanan bullet) */}
                <p className="pl-8 font-sans text-sm leading-7 text-muted md:text-base">
                  {formatPeriod(exp)}
                </p>

                {/* Kanan: detail */}
                <div className="pl-8 md:pl-0">
                  <h2 className="font-sans text-lg font-medium leading-7 text-foreground md:text-xl">
                    {exp.role}
                  </h2>
                  <p className="mt-1 font-sans text-sm text-muted">
                    {exp.company}, {exp.location}
                  </p>

                  <ul className="mt-4 max-w-3xl space-y-2 font-sans text-base font-normal text-muted md:text-lg">
                    {exp.description.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span aria-hidden="true">-</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}