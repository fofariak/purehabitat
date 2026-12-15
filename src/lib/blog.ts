import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";
import { marked } from "marked";

/**
 * Blog posts are plain Markdown files in `content/blog/`. The file name
 * (minus `.md`) is the URL slug. See `content/blog/README.md` for the
 * authoring guide.
 */
const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  cover?: string;
  html: string;
};

function slugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".md") && f !== "README.md" && !f.startsWith("_"))
    .map((f) => f.replace(/\.md$/, ""));
}

function readPost(slug: string): (BlogPost & { draft: boolean }) | null {
  const file = path.join(BLOG_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;

  const { data, content } = matter(fs.readFileSync(file, "utf8"));

  for (const key of ["title", "description", "date"] as const) {
    if (!data[key]) {
      throw new Error(`content/blog/${slug}.md is missing "${key}" in its front matter.`);
    }
  }

  // YAML turns an unquoted 2026-12-15 into a Date — normalise back to a string.
  const date =
    data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date);

  return {
    slug,
    title: String(data.title),
    description: String(data.description),
    date,
    author: data.author ? String(data.author) : "PureHabitat",
    cover: data.cover ? String(data.cover) : undefined,
    draft: data.draft === true,
    html: marked.parse(content, { async: false }),
  };
}

/** Published posts, newest first. Drafts are hidden. */
export function getAllPosts(): BlogPost[] {
  return slugs()
    .map(readPost)
    .filter((p): p is NonNullable<typeof p> => p !== null && !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string): BlogPost | null {
  const post = readPost(slug);
  return post && !post.draft ? post : null;
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
