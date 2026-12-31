type Project = {
  title: string;
  tag: string;
  summary: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
};

const CONTACT = {
  email: "ayuznep@gmail.com",
  github: "https://github.com/ayuznepal-dev",
  linkedin: "https://www.linkedin.com/in/ayush-nepal-3487343b4/",
  booking: "https://bookflow-beta-fawn.vercel.app/book/demo",
};

const PROJECTS: Project[] = [
  {
    title: "SachoPick",
    tag: "Live Production App",
    summary:
      "A warm, editorial movie discovery and ticketing platform built for fast mobile browsing and honest local verdicts.",
    highlights: [
      "Hardened Supabase backend with Row-Level Security (RLS) policies",
      "Strict input validation and secure media handling to block API loopholes",
      "Reusable semantic CSS design system for instant brand consistency",
    ],
    stack: ["Next.js", "Supabase", "Tailwind CSS v4", "TypeScript"],
    liveUrl: "https://sachopick.vercel.app",
  },
  {
    title: "BookFlow",
    tag: "Live Production App",
    summary:
      "A full-stack client booking and operations SaaS platform with real-time availability, KPI tracking, and status workflows.",
    highlights: [
      "Client booking portal (/book/demo) synced with Supabase Postgres and double-booking protection",
      "Operations dashboard (/dashboard) for managing Pending, Confirmed, and Cancelled workflows",
      "Responsive interface built with Next.js App Router, TypeScript, and Tailwind CSS v4",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS v4", "Supabase"],
    liveUrl: "https://bookflow-beta-fawn.vercel.app",
    repoUrl: "https://github.com/ayuznepal-dev/bookflow",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* Minimal Pill Navbar */}
      <header className="sticky top-0 z-50 border-b border-line bg-canvas/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#" className="text-lg font-bold tracking-tight">
            Ayuz<span className="text-accent">.</span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-ink-muted md:flex">
            <a href="#work" className="transition-colors hover:text-ink">
              Work
            </a>
            <a href="#about" className="transition-colors hover:text-ink">
              About
            </a>
            <a href="#contact" className="transition-colors hover:text-ink">
              Contact
            </a>
          </nav>

          <a
            href="#contact"
            className="rounded-pill bg-surface-dark px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90"
          >
            Start a Project
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-5xl px-6 py-16 md:py-24">
        {/* Signature Dark Espresso Hero Card */}
        <section className="rounded-card bg-surface-dark p-8 text-white shadow-sm md:p-14">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-pill border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-medium text-white/90">
                <span className="h-2 w-2 rounded-full bg-accent" />
                Available for freelance &amp; remote roles
              </div>

              <h1 className="mt-6 max-w-2xl text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
                I design &amp; build fast, secure web apps that turn visitors
                into customers.
              </h1>

              <p className="mt-5 max-w-xl text-base text-white/70 md:text-lg">
                Full-stack developer specializing in conversion-focused
                interfaces, clean architecture, and production-ready security
                with Next.js &amp; Supabase.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="rounded-pill bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
                >
                  View Selected Work
                </a>
                <a
                  href={CONTACT.booking}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-pill bg-white px-6 py-3 text-sm font-medium text-ink transition-opacity hover:opacity-90"
                >
                  Book a Quick Call
                </a>
              </div>
            </div>

            {/* Right-side proof block */}
            <div className="grid grid-cols-2 gap-3 lg:col-span-4 lg:grid-cols-1">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-2xl font-semibold tracking-tight text-white">
                  {PROJECTS.length} Live Apps
                </p>
                <p className="mt-1 text-xs text-white/60">
                  Shipped end-to-end on Vercel &amp; Supabase
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-2xl font-semibold tracking-tight text-white">
                  &lt; 24h
                </p>
                <p className="mt-1 text-xs text-white/60">
                  Typical reply time for new inquiries
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects Section */}
        <section id="work" className="scroll-mt-24 pt-20">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                Selected Work
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
                Built for speed, taste &amp; security.
              </h2>
            </div>
            <p className="text-sm text-ink-muted">
              {PROJECTS.length} featured projects
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                key={project.title}
                className="flex flex-col justify-between rounded-card border border-line bg-surface p-7 transition-shadow duration-300 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xl font-semibold tracking-tight text-ink">
                      {project.title}
                    </h3>
                    <span className="shrink-0 rounded-pill bg-surface-muted px-3 py-1 text-xs font-medium text-ink-muted">
                      {project.tag}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {project.summary}
                  </p>

                  <ul className="mt-5 space-y-2 text-sm text-ink">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-line pt-5">
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-pill border border-line px-2.5 py-1 text-xs text-ink-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center gap-4 text-sm font-medium">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent transition-colors hover:text-accent-hover"
                      >
                        Live Demo →
                      </a>
                    ) : (
                      <span className="text-ink-muted">In progress</span>
                    )}

                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink-muted transition-colors hover:text-ink"
                      >
                        GitHub →
                      </a>
                    ) : (
                      <span className="text-xs font-normal text-ink-muted/80">
                        Private repo
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Short About Section */}
        <section id="about" className="scroll-mt-24 pt-20">
          <div className="grid gap-8 rounded-card border border-line bg-surface p-8 md:grid-cols-12 md:p-12">
            <div className="md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                About
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                Design taste meets production security.
              </h2>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-ink-muted md:col-span-8 md:text-base">
              <p>
                I help founders and service businesses replace slow, generic
                websites with fast, editorial web apps that feel custom-built
                and earn trust immediately.
              </p>
              <p>
                Instead of cutting corners, I build with reusable design systems
                and hardened backends—Next.js, Tailwind CSS v4, and Supabase
                with strict Row-Level Security—so your site launches fast and
                stays reliable as you grow.
              </p>
            </div>
          </div>
        </section>

        {/* One-Click Contact Section */}
        <section id="contact" className="scroll-mt-24 pt-20">
          <div className="rounded-card bg-surface-dark p-8 text-white md:p-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              Contact
            </p>
            <h2 className="mt-3 max-w-xl text-2xl font-semibold tracking-tight md:text-4xl">
              Have a project in mind? Let&apos;s build something that actually
              converts.
            </h2>
            <p className="mt-4 max-w-lg text-sm text-white/70 md:text-base">
              Send a quick note about what you&apos;re building and your
              timeline. I reply within 24 hours.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${CONTACT.email}`}
                className="rounded-pill bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
              >
                Email Me →
              </a>
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT.email)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-pill border border-white/20 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                Open in Gmail
              </a>
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-pill border border-white/20 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                LinkedIn
              </a>
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-pill border border-white/20 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                GitHub
              </a>
            </div>

            <p className="mt-4 text-xs text-white/60">
              Prefer to copy?{" "}
              <span className="select-all text-white/90">{CONTACT.email}</span>
            </p>
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-line py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 text-xs text-ink-muted sm:flex-row">
          <p>© 2026 Ayuz. All rights reserved.</p>
          <p>Built with Next.js &amp; Tailwind CSS v4.</p>
        </div>
      </footer>
    </div>
  );
}