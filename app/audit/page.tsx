import type { Metadata } from 'next';
import { AuditPage } from '@/components/no-rules/AuditPage';

// /audit — unbarrier.audit, rebuilt in the "no rules" style (December 2026)
// from the Claude Design board "audit page · phone" (backed up in
// design/no-rules/audit.dc.html). Build spec: Notion › Homebase › Website ›
// "home page redesign · no rules · build spec + backup (dec 2026)".
//
// The September 2026 version of this page is in git history on feat/hello
// (commit 1240dae). The metadata and structured data below are carried over
// from it unchanged. Copy and data for the page: components/no-rules/offer-data.ts.
//
// This page brings its own nav and footer, like the home page.

const CANONICAL = 'https://www.unbarrier.me/audit';

export const metadata: Metadata = {
  title:
    'unbarrier.audit — a day in your school, and the receipts to take to your board | unbarrier.me',
  description:
    'we start with the learner, not the licence list. we watch a lesson, we ask seven questions of everyone in the chain, and we hand you a written picture of where the thing you bought stops reaching the child.',
  alternates: { canonical: CANONICAL },
  openGraph: {
    title:
      'unbarrier.audit — a day in your school, and the receipts to take to your board.',
    description:
      'we watch a lesson, we ask seven questions of everyone in the chain, and we hand you a written picture of where the thing you bought stops reaching the child.',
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
  name: 'unbarrier.audit — discovery day',
  serviceType: 'Accessibility and digital inclusion discovery day for schools',
  description:
    'a day in your setting finding out whether the technology, the access and the communication you have already bought are reaching the learners they were bought for. a written baseline inside two weeks: what reached the child, what didn’t, and the three things to change before you spend anything else.',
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
  offers: {
    '@type': 'Offer',
    name: 'discovery day',
    price: '500',
    priceCurrency: 'GBP',
    url: CANONICAL,
    availability: 'https://schema.org/InStock',
  },
};

export default function Page() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_SCHEMA) }}
      />
      <AuditPage />
    </main>
  );
}
