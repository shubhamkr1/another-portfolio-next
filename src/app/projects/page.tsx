import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Link from "next/link";

export const metadata = {
  title: "Projects",
  description: "Professional projects and experience",
};

const projectsContent = `
## Projects

**Forms and Workflow Builder (FAW) modernization at Wissen Infotech** (Apr 2025–present)

Created .NET Web API for legacy system, removed security vulnerabilities using GitHub Copilot and Cursor AI, integrated React.js with .NET MVC, and established CI/CD pipelines.

**Cloud-hosted full-stack applications at Arkenea Inc** (Mar 2024–Feb 2025)

Led design/implementation using .NET Core, EF Code-First, Azure services; improved deployment reliability via automated pipelines and standardized database migrations.

**Microservices enhancements and security remediation at LAUSD** (Jan 2023–Sep 2023)

Implemented microservices for performance/scalability (30% improvement), fixed CWE vulnerabilities, built Azure DevOps CI/CD pipelines (YAML), modernized .NET 4.5 to 4.8 apps.

**Domain-driven microservices architecture extension at Author Solutions** (Jun 2018–Sep 2022)

Developed full-stack features with React.js frontend and .NET APIs backend; integrated PCI-compliant payment gateways and tax services.

**MS Dynamics CRM integrations at Infosys** (Jun 2014–Apr 2016)

Customized plugins/workflows in C#/.NET, built RESTful APIs reducing manual processing by 90%.
`;

const markdownComponents = {
  h2: ({ children }: { children?: React.ReactNode }) => (
    <h2 className="mb-6 mt-10 text-xl font-semibold tracking-tight text-zinc-900 first:mt-0 dark:text-zinc-100">
      {children}
    </h2>
  ),
  p: ({ children }: { children?: React.ReactNode }) => (
    <p className="mb-6 leading-relaxed text-zinc-600 dark:text-zinc-400">
      {children}
    </p>
  ),
  strong: ({ children }: { children?: React.ReactNode }) => (
    <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
      {children}
    </strong>
  ),
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen w-full bg-white dark:bg-zinc-950">
      <main className="mx-auto w-full max-w-2xl px-6 py-16 sm:px-8 sm:py-24">
        <nav className="mb-10">
          <Link
            href="/"
            className="text-sm font-medium text-zinc-600 underline underline-offset-2 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            ← Back to home
          </Link>
        </nav>
        <article className="max-w-none text-center sm:text-left">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
            {projectsContent.trim()}
          </ReactMarkdown>
        </article>
      </main>
    </div>
  );
}
