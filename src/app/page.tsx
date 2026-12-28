import Link from "next/link";

export default function HomePage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl flex-col items-start justify-center px-4 py-16">
      <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-pink-300">
        Software Developer
      </p>
      <h1 className="max-w-3xl text-5xl font-bold leading-tight text-white sm:text-6xl">
        Hello, I&apos;m <span className="text-pink-300">Autumn</span>.
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-slate-300">
        I build web apps and write about what I&apos;m learning.
      </p>
      <div className="mt-8 flex gap-3">
        <Link
          href="/blog"
          className="rounded-md bg-pink-500 px-4 py-2 font-medium text-slate-900 hover:bg-pink-400"
        >
          Read the blog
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
