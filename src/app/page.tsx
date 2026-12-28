import Image from "next/image";
import Link from "next/link";

async function getGithubAvatar() {
  const res = await fetch("https://api.github.com/users/acarlson33", {
    next: { revalidate: 3600 },
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { avatar_url?: string };
  return data.avatar_url ?? null;
}

export default async function HomePage() {
  const avatar = await getGithubAvatar();

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl flex-col items-start justify-center px-4 py-16">
      <div className="flex w-full items-center justify-between gap-8">
        <div>
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-pink-300">
            Software Developer
          </p>
          <h1 className="max-w-3xl text-5xl font-bold leading-tight text-white sm:text-6xl">
            Hi, I&apos;m <span className="text-pink-300">Autumn</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            I build web apps and write about what I&apos;m learning.
          </p>
          <div className="mt-8 flex gap-3">
            <Link
              href="/blog"
              className="rounded-md bg-pink-500 px-4 py-2 font-medium text-slate-900 hover:bg-pink-400"
            >
              Read my blog
            </Link>
            <Link
              href="/about"
              className="rounded-md border border-purple-700 px-4 py-2 font-medium text-slate-100 hover:bg-purple-900/40"
            >
              About me
            </Link>
          </div>
        </div>
        {avatar && (
          <Image
            src={avatar}
            alt="Autumn's GitHub avatar"
            width={500}
            height={500}
            className="hidden h-64 w-64 shrink-0 rounded-full object-cover ring-2 ring-purple-700/60 sm:block"
          />
        )}
      </div>
    </div>
  );
}
