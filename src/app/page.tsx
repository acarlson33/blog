import Link from "next/link";

export default function HomePage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-3xl flex-col justify-center px-4 py-16">
      <h1 className="mb-4 text-4xl font-bold text-white md:text-6xl">
        Hey, I&apos;m <span className="text-pink-400">Autumn</span>
      </h1>
      <p className="mb-10 max-w-xl text-lg text-slate-300">
        Developer building web apps and writing about what I learn.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/blog"
          className="rounded-md bg-pink-500 px-4 py-2 font-medium text-slate-900 hover:bg-pink-400"
        >
          Read the blog
        </Link>
        <Link
          href="/projects"
          className="rounded-md border border-purple-700 px-4 py-2 font-medium text-slate-100 hover:bg-purple-900/40"
        >
          Projects
        </Link>
        <Link
          href="/about"
          className="rounded-md border border-purple-700 px-4 py-2 font-medium text-slate-100 hover:bg-purple-900/40"
        >
          About
        </Link>
      </div>
    </div>
  );
}
