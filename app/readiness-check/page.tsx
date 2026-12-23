import type { Metadata } from 'next';
import { CheckPage } from '@/components/no-rules/CheckPage';

// /readiness-check — the free first step, rebuilt in the "no rules" style
// (23 Dec 2026) to match /audit and /access. The September version (Nav,
// Footer, ReadinessCheck component) is in git history on feat/hello.
//
// What changed: the look; strengths-first scale and band words (In place ·
// In progress · Next step, the /audit report's words); the email step rebuilt
// as three separate unticked choices (see ./actions.ts); unbarrier.voice no
// longer in this page's footer. What did not: the nine questions, the
// scoring, the anonymous store.
//
// This page brings its own nav and footer, like the home page.

const CANONICAL = '/readiness-check';

export const metadata: Metadata = {
  title: 'the free readiness check · unbarrier',
  description:
    'nine questions, five minutes, free. one person’s read on one day: what’s already working in your setting, and your next step.',
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: 'the free readiness check · unbarrier',
    description: 'nine questions, five minutes, free. what’s already working, and your next step.',
    url: CANONICAL,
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

export default function ReadinessCheckPage() {
  return (
    <main>
      <CheckPage />
    </main>
  );
}
