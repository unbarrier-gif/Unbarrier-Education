import type { Metadata } from 'next';
import { NoRulesHome } from '@/components/no-rules/NoRulesHome';

// The home page — the "no rules" redesign, December 2026.
// Signed off by Nici in Claude Design on 18 Dec 2026. The design boards are
// backed up in design/no-rules/; the build spec and the open decisions are in
// Notion (Homebase › Website › "home page redesign · no rules").
//
// The previous home page (the 13 Sep 2026 rebuild: hero, credential band,
// i-am chooser, ndte strip, seven questions, free resources) is in git
// history on feat/hello, commit 1240dae, if anything from it is wanted back.
//
// This page brings its own nav and footer, so it does not render <Nav /> or
// <Footer />. Every other route is unchanged.

const TITLE = 'Unbarrier · Designed for difference. Did it reach the child?';
const DESCRIPTION =
  'The devices are in. The training happened. We check whether any of it reached the learner who needed it most.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.unbarrier.me/',
    type: 'website',
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'unbarrier — designed for difference. did it reach the child?',
      },
    ],
  },
};

// Cap edge-cache TTL on the homepage at 60s (see the note this replaced in
// git history: Vercel's rewrite caching can otherwise hold a stale page).
export const revalidate = 60;

export default function HomePage() {
  return (
    <main>
      <NoRulesHome />
    </main>
  );
}
