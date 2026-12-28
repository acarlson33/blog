import fs from "fs";
import path from "path";
import matter from "gray-matter";
import remarkGfm from "remark-gfm";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";

// Uh for the most part I couldn't tell you how any of this is stable or like..works? Good luck I guess.
// TODO: Figure out how this works

const options = {
  mdxOptions: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [],
  },
};

export async function generateStaticParams() {
  const files = fs
    .readdirSync(path.join("./src/app/blog"))
    .filter((filename) => filename.endsWith(".mdx"));

  return files.map((filename) => ({
    slug: filename.replace(".mdx", ""),
  }));
}

function getPost({ slug }: { slug: string }) {
  const markdownFile = fs.readFileSync(
    path.join("./src/app/blog", `${slug}.mdx`),
    "utf-8",
  );

  const { data: frontMatter, content } = matter(markdownFile);
  return { frontMatter, slug, content };
}

const mdxComponents = {
  h1: (props: React.ComponentProps<"h1">) => (
    <h1 {...props} className="mt-8 mb-4 text-3xl font-bold text-white" />
  ),
  h2: (props: React.ComponentProps<"h2">) => (
    <h2 {...props} className="mt-10 mb-3 text-2xl font-semibold text-white" />
  ),
  h3: (props: React.ComponentProps<"h3">) => (
    <h3 {...props} className="mt-8 mb-2 text-xl font-semibold text-white" />
  ),
  p: (props: React.ComponentProps<"p">) => (
    <p {...props} className="my-4 leading-7 text-slate-200" />
  ),
  ul: (props: React.ComponentProps<"ul">) => (
    <ul {...props} className="my-4 ml-6 list-disc space-y-2 text-slate-200" />
  ),
  ol: (props: React.ComponentProps<"ol">) => (
    <ol
      {...props}
      className="my-4 ml-6 list-decimal space-y-2 text-slate-200"
    />
  ),
  li: (props: React.ComponentProps<"li">) => (
    <li {...props} className="leading-7" />
  ),
  a: (props: React.ComponentProps<"a">) => (
    <a
      {...props}
      className="text-pink-300 underline underline-offset-2 hover:text-pink-200"
    />
  ),
  blockquote: (props: React.ComponentProps<"blockquote">) => (
    <blockquote
      {...props}
      className="my-6 border-l-2 border-pink-400 pl-4 text-slate-300"
    />
  ),
  hr: (props: React.ComponentProps<"hr">) => (
    <hr {...props} className="my-8 border-purple-900/60" />
  ),
  pre: (props: React.ComponentProps<"pre">) => (
    <pre
      {...props}
      className="my-6 overflow-x-auto rounded-md border border-purple-900/60 bg-slate-950 p-4 text-sm"
    />
  ),
  code: (props: React.ComponentProps<"code">) => (
    <code
      {...props}
      className="rounded bg-purple-900/40 px-1 py-0.5 text-pink-200"
    />
  ),
  table: (props: React.ComponentProps<"table">) => (
    <div className="my-6 overflow-x-auto">
      <table {...props} className="w-full border-collapse" />
    </div>
  ),
  th: (props: React.ComponentProps<"th">) => (
    <th
      {...props}
      className="border-b border-purple-900/60 px-3 py-2 text-left text-pink-200"
    />
  ),
  td: (props: React.ComponentProps<"td">) => (
    <td
      {...props}
      className="border-b border-purple-900/40 px-3 py-2 text-slate-200"
    />
  ),
  img: (props: React.ComponentProps<"img">) => (
    <img {...props} className="my-6 rounded-md border border-purple-900/60" />
  ),
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default async function Post({ params }: any) {
  const props = getPost(await params);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Link href="/blog" className="text-sm text-pink-300 hover:text-pink-200">
        ← Back to blog
      </Link>
      <header className="mt-6 mb-8">
        <h1 className="text-3xl font-bold text-white md:text-4xl">
          {props.frontMatter.title}
        </h1>
        <div className="mt-2 flex flex-wrap gap-3 text-sm text-slate-400">
          {props.frontMatter.author && <span>{props.frontMatter.author}</span>}
          {props.frontMatter.date && <span>{props.frontMatter.date}</span>}
        </div>
        {props.frontMatter.description && (
          <p className="mt-4 text-slate-300">{props.frontMatter.description}</p>
        )}
      </header>
      <article className="prose prose-invert prose-slate max-w-none prose-headings:text-white prose-a:text-pink-300 prose-strong:text-white prose-code:text-pink-200">
        <MDXRemote
          source={props.content}
          components={mdxComponents}
          options={options}
        />
      </article>
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function generateMetadata({ params }: any) {
  const blog = getPost(await params);
  return {
    title: blog.frontMatter.title,
    description: blog.frontMatter.description,
  };
}
