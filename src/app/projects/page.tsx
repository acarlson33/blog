type Project = {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  repo?: string;
};

const projects: Project[] = [
  {
    title: "This site",
    description: "Personal site built with Next.js, Tailwind CSS, and MDX.",
    tags: ["Next.js", "Tailwind", "MDX"],
    link: "/",
    repo: "https://github.com/acarlson33/blog",
  },
  {
    title: "Rounding",
    description: "An npm package for rounding units.",
    tags: ["TypeScript"],
    repo: "https://github.com/acarlson33/rounding",
  },
  {
    title: "Firepit",
    description: "A chat app built with Next.js and Appwrite.",
    tags: ["Next.js", "Appwrite", "Tailwind", "TypeScript"],
    repo: "https://github.com/acarlson33/firepit",
  },
  {
    title: "Sonix-player",
    description:
      "My fork on sonix-os with added features and performance improvements.",
    tags: ["Hiby r1", "LVGL? help me please", "DAP/Mp3 player"],
    repo: "https://github.com/acarlson33/sonix-player",
  },
];

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <header className="mb-10">
        <h1 className="mb-2 text-4xl font-bold text-white">Projects</h1>
        <p className="text-slate-300">Selected work and experiments.</p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.title}
            className="rounded-lg border border-purple-900/60 bg-slate-950/40 p-5"
          >
            <h2 className="mb-2 text-xl font-semibold text-white">
              {project.title}
            </h2>
            <p className="mb-3 text-sm text-slate-300">{project.description}</p>
            <div className="mb-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded bg-purple-900/50 px-2 py-0.5 text-xs text-pink-200"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex gap-4 text-sm">
              {project.link && (
                <a
                  href={project.link}
                  className="text-pink-300 hover:text-pink-200"
                  target="_blank"
                  rel="noreferrer"
                >
                  Live
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  className="text-slate-300 hover:text-white"
                  target="_blank"
                  rel="noreferrer"
                >
                  Source
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
