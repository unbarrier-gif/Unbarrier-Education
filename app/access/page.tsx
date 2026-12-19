import type { Metadata } from 'next';
import { AccessPage } from '@/components/no-rules/AccessPage';
import { SITE_FLAGS } from '@/lib/site-flags';

// /access — unbarrier.access, rebuilt in the "no rules" style (December 2026)
// from the Claude Design board "access page · phone" (backed up in
// design/no-rules/access.dc.html). Build spec: Notion › Homebase › Website ›
// "home page redesign · no rules · build spec + backup (dec 2026)".
//
// The September 2026 version of this page is in git history on feat/hello
// (commit 1240dae). The metadata and structured data below are carried over
// from it unchanged. Copy and data for the page: components/no-rules/offer-data.ts.
//
// This page brings its own nav and footer, like the home page.

const CANONICAL = 'https://www.unbarrier.me/access';

export const metadata: Metadata = {
  title:
    'unbarrier.access — you know what isn’t reaching learners. a partnership year is what happens next | unbarrier.me',
  description:
    'three terms alongside your staff: noticing what is really happening, designing the change with them, modelling it in classrooms, and making it hold after we have gone. one number for a defined outcome. quoted as a year, invoiced by term.',
  alternates: { canonical: CANONICAL },
  openGraph: {
    title:
      'unbarrier.access — you know what isn’t reaching learners. a partnership year is what happens next.',
    description:
      'three terms alongside your staff. one number for a defined outcome, quoted as a year and invoiced by term.',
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

const SERVICE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'unbarrier.access — partnership year',
  serviceType:
    'Accessibility and digital inclusion partnership for schools and trusts',
  description:
    'three terms alongside your staff: noticing what is really happening for learners, designing the change with your team, modelling it in classrooms, and making it hold after we have gone. one number for a defined outcome, quoted as a year and invoiced by term.',
  url: CANONICAL,
  provider: {
    '@type': 'Organization',
    name: 'Unbarrier Education Ltd',
    url: 'https://www.unbarrier.me',
  },
  areaServed: { '@type': 'Country', name: 'United Kingdom' },
  audience: {
    '@type': 'EducationalAudience',
    educationalRole: 'Schools and multi-academy trusts',
  },
  // Priced offers only when the page publishes its tiers (the figure rule).
  ...(SITE_FLAGS.pricing !== 'in conversation'
    ? {
        offers: [
          {
            '@type': 'Offer',
            name: 'advisory',
            price: '2250',
            priceCurrency: 'GBP',
            url: CANONICAL,
            availability: 'https://schema.org/InStock',
          },
          {
            '@type': 'Offer',
            name: 'partner · single school',
            price: '6000',
            priceCurrency: 'GBP',
            url: CANONICAL,
            availability: 'https://schema.org/InStock',
          },
        ],
      }
    : {}),
};

export default function Page() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_SCHEMA) }}
      />
      <AccessPage />
    </main>
  );
}
