import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PageHero } from "@/components/sections/page-hero";
import { EnquiryBand } from "@/components/sections/enquiry-band";
import { formatDate, getAllPosts } from "@/lib/blog";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on indoor air quality, ventilation and clean-air living from PureHabitat.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: `Blog | ${site.name}`,
    url: `${site.url}/blog`,
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Notes on clean indoor air."
        lead="Practical writing on indoor air quality, ventilation and what actually works in Indian homes, offices and studios."
      />

      <section className="container-px mx-auto max-w-6xl pb-20">
        {posts.length === 0 ? (
          <p className="text-muted-foreground">No posts yet — check back soon.</p>
        ) : (
          <ul className="grid gap-6 md:grid-cols-2">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col rounded-3xl border border-border bg-card p-7 transition-colors hover:border-brand-teal/50"
                >
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                    {formatDate(post.date)} · {post.author}
                  </p>
                  <h2 className="mt-3 font-display text-xl font-semibold tracking-tight text-balance">
                    {post.title}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {post.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand-teal">
                    Read more
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <EnquiryBand />
    </>
  );
}
