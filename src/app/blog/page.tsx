import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Link from "next/link";

function getBlogPosts() {
  const files = fs
    .readdirSync(path.join("./src/app/blog"))
    .filter((filename) => filename.endsWith(".mdx"));

  const posts = files.map((filename) => {
    const markdownFile = fs.readFileSync(
      path.join("./src/app/blog", filename),
      "utf-8"
    );
    const { data: frontMatter } = matter(markdownFile);
    return { frontMatter, slug: filename.replace(".mdx", "") };
  });

  return posts.sort((a, b) => {
    const dateA = new Date(a.frontMatter.date);
    const dateB = new Date(b.frontMatter.date);
    return dateB.getTime() - dateA.getTime();
  });
}

export default function BlogPage() {
  const posts = getBlogPosts();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <header className="mb-10">
        <h1 className="mb-2 text-4xl font-bold text-white">Blog</h1>
        <p className="text-slate-300">Notes on development and projects.</p>
      </header>
      <div className="space-y-4">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="block rounded-lg border border-purple-900/60 p-5 hover:border-pink-500/50"
          >
            <article>
              {post.frontMatter.date && (
                <time className="text-sm text-pink-300">
                  {post.frontMatter.date}
                </time>
              )}
              <h2 className="mt-1 text-xl font-semibold text-white">
                {post.frontMatter.title}
              </h2>
              {post.frontMatter.description && (
                <p className="mt-2 text-slate-300">
                  {post.frontMatter.description}
                </p>
              )}
            </article>
          </Link>
        ))}
      </div>
    </div>
  );
}
