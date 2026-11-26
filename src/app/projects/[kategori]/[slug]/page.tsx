import Link from "next/link";
import { notFound } from "next/navigation";
import MediaGallery from "@/components/MediaGallery";
import { projects } from "@/data/projects";
import { projectCategories } from "@/data/categories";

// Judul untuk breadcrumb: maksimal 2 kata, selebihnya "..."
function shorten(title: string, maxWords = 2) {
  const words = title.trim().split(/\s+/);
  return words.length > maxWords
    ? `${words.slice(0, maxWords).join(" ")}...`
    : title;
}

export function generateStaticParams() {
  return projects.map((p) => ({ kategori: p.categorySlug, slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ kategori: string; slug: string }>;
}) {
  const { kategori, slug } = await params;
  const project = projects.find(
    (p) => p.slug === slug && p.categorySlug === kategori
  );

  if (!project) notFound();
  const category = projectCategories.find((c) => c.slug === kategori);

  return (
    <section className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      {/* Breadcrumb */}
        <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-x-2 font-sans text-sm text-muted"
        >
        <Link href="/projects" className="transition-colors hover:text-foreground">
            Project
        </Link>
        <span>/</span>
        <Link
            href={`/projects/${kategori}`}
            className="transition-colors hover:text-foreground"
        >
            {category?.label ?? kategori}
        </Link>
        <span>/</span>
        <span className="text-foreground">{shorten(project.title)}</span>
        </nav>

      <div className="mx-auto max-w-4xl">
        {/* Judul */}
        <h1 className="mt-10 text-center font-heading text-3xl font-medium text-foreground md:text-4xl">
          {project.title}
        </h1>

        {/* Dokumentasi */}
        <div className="mt-10">
          <MediaGallery media={project.media} title={project.title} />
        </div>

        {/* Deskripsi */}
        <p className="mt-10 whitespace-pre-line font-sans text-base font-normal leading-relaxed text-muted md:text-lg">
          {project.description}
        </p>

        {/* Technologies & Tools */}
        <h2 className="mt-12 font-sans text-lg font-medium text-foreground">
          Technologies &amp; Tools
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-muted/30 bg-card px-3 py-1 font-sans text-sm text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>

        {/* Visit Project */}
        {project.github && (
          <>
            <h2 className="mt-12 font-sans text-lg font-medium text-foreground">
              Visit Project
            </h2>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 break-all font-sans text-base text-muted underline underline-offset-4 transition-colors hover:text-foreground"
            >
              {project.github.replace(/^https?:\/\//, "")}
              <span aria-hidden="true">↗</span>
            </a>
          </>
        )}
      </div>
    </section>
  );
}