import Link from "next/link";

export const metadata = {
  title: "Blog",
  description: "Blog posts",
};

export default function BlogPage() {
  return (
    <div className="min-h-screen w-full bg-white font-mono text-black dark:bg-zinc-950 dark:text-zinc-100">
      <main className="mx-auto w-full max-w-2xl px-6 py-16 sm:px-8 sm:py-24">
        <nav className="mb-16 flex gap-8 text-sm">
          <Link
            href="/"
            className="font-medium text-black hover:underline dark:text-zinc-100"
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
            className="border-b border-black pb-0.5 font-medium dark:border-zinc-100"
          >
            blog
          </Link>
        </nav>
        <h1 className="mb-6 text-2xl font-bold tracking-tight sm:text-3xl">
          Blog
        </h1>
        <p className="leading-relaxed text-black dark:text-zinc-300">
          Coming soon.
        </p>
      </main>
    </div>
  );
}
