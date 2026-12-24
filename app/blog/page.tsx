import type { Metadata } from 'next';
import { BLOG_HEADING, BLOG_LEDE } from '@/components/blog/BlogHero';
import { BlogPage } from '@/components/no-rules/BlogPage';
import { getAllPublishedPosts } from '@/lib/notion';

// /blog, the index. The look is components/no-rules/BlogPage (24 Dec 2026).
//
// Posts come from Notion (Status = Published AND "Show on unbarrier"),
// newest first. Re-fetch in the background every 60s so edits in Notion
// show up on the live site within a minute.
export const revalidate = 60;

export const metadata: Metadata = {
  title: `unbarrier.blog — ${BLOG_HEADING} | unbarrier.me`,
  description: BLOG_LEDE,
  alternates: { canonical: '/blog' },
  openGraph: {
    title: `unbarrier.blog — ${BLOG_HEADING}`,
    description: BLOG_LEDE,
    url: 'https://unbarrier.me/blog',
    type: 'website',
    images: [
      {
        // A segment that exports its own `openGraph` does not inherit the
        // file-based card — openGraph is replaced per segment, not merged.
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'unbarrier — designed for difference. did it reach the child?',
      },
    ],
  },
};

export default async function BlogIndexPage() {
  const posts = await getAllPublishedPosts();
  return <BlogPage posts={posts} />;
}
