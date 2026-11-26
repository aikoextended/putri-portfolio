import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import { projectCategories } from "@/data/categories";

const techStack = [
  "TypeScript",
  "JavaScript",
  "HTML",
  "Go",
  "Python",
  "C",
  "C++",
  "C#",
  "PHP",
  "Kotlin",
  "Next.js",
  "Tailwind CSS",
  "Laravel",
  "MySQL",
];

const overview = [
  { value: "5+", label: "Work Experiences" },
  { value: "20+", label: "Technical Projects" },
  { value: "3+", label: "Organizations" },
];

const featuredSlugs = [
  "earthquake-simulation",
  "cook-buddy",
  "forecasting-temperature",
];

const featuredProjects = featuredSlugs.flatMap((slug) => {
  const project = projects.find((p) => p.slug === slug);
  if (!project) return [];
  const category =
    projectCategories.find((c) => c.slug === project.categorySlug)?.label ?? "";
  return [{ ...project, category }];
});

const coreSkills = [
  {
    title: "Problem Solving",
    description:
      "Breaking down complex problems into practical, structured, and implementable technology solutions.",
    border: "md:border-r",
  },
  {
    title: "Collaboration & Leadership",
    description:
      "Working collaboratively, sharing ideas, and leading teams toward common goals through effective communication.",
      border: "",
  },
  {
    title: "Software Development",
    description:
      "Building functional and user-friendly applications through programming, technology exploration, and continuous improvement.",
    border: "md:border-r",
  },
  {
    title: "Quality Assurance",
    description:
      "Ensuring software quality through systematic testing, identifying defects, and validating application functionality.",
    border: "",
  },
];


export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-center px-6 py-16">
        <p className="animate-fade-up font-sans text-xl font-medium text-foreground motion-reduce:animate-none md:text-2xl">
          Hi, I&apos;m Putri.
        </p>

        <h1 className="animate-fade-up mt-4 max-w-4xl font-heading text-4xl font-medium leading-[1.1] text-foreground [animation-delay:150ms] motion-reduce:animate-none sm:text-5xl lg:text-6xl">
          Building digital experiences through technology &amp; creativity.
        </h1>

        <p className="animate-fade-up mt-8 font-sans text-base font-normal text-muted [animation-delay:300ms] motion-reduce:animate-none md:text-lg">
          Informatics Engineering Graduate · Software Development · Quality Assurance Enthusiast
        </p>
      </section>

      {/* About Me */}
      <section className="mx-auto max-w-6xl px-6 pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="grid items-center gap-12 md:grid-cols-[1.3fr_0.7fr]">
          {/* Kiri: teks */}
          <div>
            <h2 className="font-heading text-3xl font-medium text-foreground md:text-4xl">
              About Me
            </h2>

            <p className="mt-6 w-full font-sans text-base font-normal leading-relaxed text-muted md:text-lg">
              Originally from Jombang, Indonesia, and currently based in Surabaya. An Informatics Engineering graduate from Institut Teknologi Sepuluh Nopember (ITS). I'm passionate about building digital experiences through technology and creativity, with interests in software development, quality assurance, artificial intelligence, and UI/UX design.

              Throughout my academic journey, I've gained experience through technology internships, academic assistant roles, research, organizational activities, and various software projects. These experiences have strengthened my technical, analytical, and collaborative skills. I'm always excited to explore new technologies, analyze problems, and create practical digital solutions while continuously learning and growing.
            </p>

            <h3 className="mt-10 font-sans text-lg font-medium text-foreground">
              Tech Stack
            </h3>

            <ul className="mt-4 flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-muted/30 bg-card px-3 py-1 font-sans text-sm text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="/CV_Putri Meyliya Rachmawati.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-foreground px-5 py-3 font-sans text-sm font-medium text-background transition-opacity hover:opacity-80"
              >
                Download Resume
              </a>
              <Link
                href="/contact"
                className="rounded-lg border border-muted/30 bg-card px-5 py-3 font-sans text-sm font-medium text-foreground transition-colors hover:border-muted"
              >
                Contact me
              </Link>
            </div>
          </div>

          {/* Kanan: foto */}
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-3xl md:mr-0 md:ml-auto">
            <Image
              src="/photo.jpeg"
              alt="Foto Putri"
              fill
              priority
              sizes="(min-width: 768px) 384px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* A Quick Overview */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <h2 className="font-heading text-3xl font-medium text-foreground md:text-4xl">
          A Quick Overview
        </h2>

        <p className="mt-6 font-sans text-base font-normal text-muted md:text-lg">
          A snapshot of my experience, projects, and involvement.
        </p>

        <div className="mt-12 grid divide-y divide-muted/30 md:-mx-6 md:grid-cols-3 md:divide-x md:divide-y-0">
          {overview.map((item) => (
            <div
              key={item.label}
              className="py-8 md:px-6"
            >
              <p className="font-heading text-3xl font-medium text-foreground md:text-4xl">
                {item.value}
              </p>
              <p className="mt-2 font-sans text-base font-normal text-muted md:text-lg">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

       {/* Featured Projects */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <h2 className="font-heading text-3xl font-medium text-foreground md:text-4xl">
          Featured Projects
        </h2>

        <p className="mt-6 max-w-none font-sans text-base font-normal text-muted md:text-lg">
          A selection of projects that showcase my skills, creativity, and
          problem-solving approach.
        </p>

        <div className="mt-12 grid divide-y divide-muted/30 md:-mx-6 md:grid-cols-3 md:divide-x md:divide-y-0">
          {featuredProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.categorySlug}/${project.slug}`}
              className="group flex h-full flex-col py-8 md:px-6"
            >
              {/* Gambar + overlay kategori */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-background/60">
                  <span className="font-sans text-xl font-medium text-foreground md:text-2xl">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Judul */}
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

              {/* Details */}
              <p className="mt-auto flex items-center gap-2 pt-10 font-sans text-sm font-normal text-muted transition-colors group-hover:text-foreground">
                Details
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </p>
            </Link>
          ))}
        </div>
        <div className="mt-10 flex justify-end">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 rounded-lg border border-muted/30 bg-card px-5 py-3 font-sans text-sm font-medium text-foreground transition-colors hover:border-muted"
          >
            View All Project
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </section>

      {/* Core Skills & Strengths */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <h2 className="font-heading text-3xl font-medium text-foreground md:text-4xl">
          Core Skills &amp; Strengths
        </h2>

        <p className="mt-6 max-w-none font-sans text-base font-normal text-muted md:text-lg">
          Combining technical knowledge, analytical thinking, and teamwork to
          create meaningful digital solutions.
        </p>

        <div className="mt-12 grid md:-mx-6 md:grid-cols-2 md:gap-y-9">
          {coreSkills.map((skill) => (
            <div
              key={skill.title}
              className={`border-muted/30 py-5 md:px-6 ${skill.border}`}
            >
              <h3 className="font-sans text-lg font-medium text-foreground md:text-xl">
                {skill.title}
              </h3>
              <p className="mt-6 max-w-2xl font-sans text-base font-normal text-muted md:text-lg">
                {skill.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
