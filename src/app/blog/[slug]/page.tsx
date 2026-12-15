import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageHero } from "@/components/sections/page-hero";
import { EnquiryBand } from "@/components/sections/enquiry-band";
import { formatDate, getAllPosts, getPost } from "@/lib/blog";
import { site } from "@/lib/content";

/** Only posts that exist at build time get a page; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: `${post.title} | ${site.name}`,
      description: post.description,
      url: `${site.url}/blog/${post.slug}`,
      publishedTime: post.date,
      ...(post.cover ? { images: [post.cover] } : {}),
    },
  };
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <>
      <PageHero
        eyebrow={`${formatDate(post.date)} · ${post.author}`}
        title={post.title}
        lead={post.description}
      />

      <article
        className="blog-prose container-px mx-auto max-w-3xl pb-20"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />

      <EnquiryBand />
    </>
  );
}
