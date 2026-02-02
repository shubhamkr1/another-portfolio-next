import Link from "next/link";

const workEntries = [
  {
    title: "Software Engineer",
    duration: "2023 - Now",
    description:
      "Building web applications and exploring new technologies. Focus on clean code and user experience.",
  },
  {
    title: "Developer",
    duration: "2021 - 2023",
    description:
      "Shipped features and improved systems. Collaborated with design and product teams.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-white font-mono text-black dark:bg-zinc-950 dark:text-zinc-100">
      <main className="mx-auto w-full max-w-2xl px-6 py-16 sm:px-8 sm:py-24">
        {/* Navigation */}
        <nav className="mb-16 flex gap-8 text-sm">
          <Link
            href="/"
            className="border-b border-black pb-0.5 font-medium dark:border-zinc-100"
          >
            about
          </Link>
          <Link
            href="/projects"
            className="font-medium text-black hover:underline dark:text-zinc-100"
          >
            projects
          </Link>
          <Link
            href="/blog"
            className="font-medium text-black hover:underline dark:text-zinc-100"
          >
            blog
          </Link>
        </nav>

        {/* Bio */}
        <section className="mb-16">
          <h1 className="mb-6 text-2xl font-bold tracking-tight sm:text-3xl">
            Hi, I&apos;m Shubham
          </h1>
          <p className="leading-relaxed text-black dark:text-zinc-300">
            I&apos;m passionate about technology and love to build things. I work
            on personal{" "}
            <Link
              href="/projects"
              className="font-medium text-[#b45309] underline underline-offset-2 hover:text-[#92400e] dark:text-amber-600 dark:hover:text-amber-500"
            >
              projects
            </Link>{" "}
            and believe in continuous learning. I&apos;m on{" "}
            <Link
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#b45309] underline underline-offset-2 hover:text-[#92400e] dark:text-amber-600 dark:hover:text-amber-500"
            >
              Github
            </Link>{" "}
            and{" "}
            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#b45309] underline underline-offset-2 hover:text-[#92400e] dark:text-amber-600 dark:hover:text-amber-500"
            >
              LinkedIn
            </Link>
            .
          </p>
        </section>

        {/* Work - heading with line */}
        <section>
          <div className="mb-8 flex items-center gap-4">
            <h2 className="text-lg font-semibold tracking-tight">Work</h2>
            <span className="h-px flex-1 bg-black dark:bg-zinc-600" />
          </div>

          {/* Timeline */}
          <div className="relative pl-6">
            {/* Vertical line */}
            <div
              className="absolute left-0 top-0 bottom-0 w-px bg-black dark:bg-zinc-600"
              aria-hidden
            />
            <div className="space-y-6">
              {workEntries.map((entry, i) => (
                <div key={i} className="relative flex">
                  {/* Horizontal branch */}
                  <div
                    className="absolute left-0 top-5 w-4 border-b border-black dark:border-zinc-600"
                    aria-hidden
                  />
                  <div className="ml-4 flex-1 border border-black p-4 dark:border-zinc-600">
                    <p className="font-semibold">{entry.title}</p>
                    <p className="mb-3 mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                      {entry.duration}
                    </p>
                    <p className="text-sm leading-relaxed text-black dark:text-zinc-300">
                      {entry.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
