"use client";

import Link from "next/link";
import { NowPlaying } from "now-playing-widget/react";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-6 text-4xl font-bold text-white">About</h1>
      <div className="space-y-4 text-slate-300 leading-relaxed">
        <p>
          I&apos;m <span className="text-pink-300">Autumn</span>, a software
          engineer who likes building web apps and learning new things.
        </p>
        <p>
          I&apos;m currently working with Next.js and TypeScript. This site is
          where I share projects and notes.
        </p>
      </div>
      <div className="mt-8">
        <p className="mb-2">What I&apos;m listening to:</p>
        {
          // New listenbrainz thing. Eventually want to add:
          //TODO: turn it into pill when nothing is playing.
        }
        <NowPlaying
          username="acarlson33"
          variant="card"
          position="inline"
          interval={10000}
        />
      </div>
      <div className="mt-8 flex gap-3">
        <Link
          href="/blog"
          className="rounded-md bg-pink-500 px-4 py-2 font-medium text-slate-900 hover:bg-pink-400"
        >
          Blog
        </Link>
        <Link
          href="/projects"
          className="rounded-md border border-purple-700 px-4 py-2 font-medium text-slate-100 hover:bg-purple-900/40"
        >
          Projects
        </Link>
      </div>
    </div>
  );
}
