import { contactLinks } from "@/data/contact";

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <h1 className="font-heading text-3xl font-medium text-foreground md:text-4xl">
        Let&apos;s Work Together
      </h1>

      <p className="mt-6 font-sans text-base font-normal leading-relaxed text-muted md:text-lg">
        I&apos;m always open to exploring new opportunities, collaborating on
        meaningful projects, and connecting with people who share an interest
        in technology and innovation. Whether you have a project in mind or
        just want to say hello, feel free to reach out!
      </p>

      {/* Cards */}
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {contactLinks.map((item) => (
          <a
            key={item.label}
            href={item.href}
            {...(item.external && {
              target: "_blank",
              rel: "noopener noreferrer",
            })}
            className="group flex min-h-44 flex-col justify-between rounded-2xl border border-muted/30 bg-card p-6 transition-colors hover:border-muted"
          >
            <h2 className="font-sans text-lg font-medium text-foreground">
              {item.label}
            </h2>

            <p className="flex items-center justify-between gap-3 font-sans text-sm text-muted transition-colors group-hover:text-foreground md:text-base">
              <span className="min-w-0 break-all">{item.display}</span>
              <span
                aria-hidden="true"
                className="shrink-0 transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </p>
          </a>
        ))}
      </div>

      {/* Download Resume */}
      <a
        href="/CV_Putri Meyliya Rachmawati.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-block rounded-lg bg-foreground px-5 py-3 font-sans text-sm font-medium text-background transition-opacity hover:opacity-80"
      >
        Download Resume
      </a>
    </section>
  );
}