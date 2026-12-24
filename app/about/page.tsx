import type { Metadata } from 'next';
import { AboutPage } from '@/components/no-rules/AboutPage';

// /about. The words and the look are in components/no-rules/AboutPage. This
// file keeps the metadata and the Person schema that carries the APLS
// accreditation.

const CANONICAL = 'https://www.unbarrier.me/about';

export const metadata: Metadata = {
  title:
    'about nici foote — 26 years in classrooms, and one question underneath all of it | unbarrier.me',
  description:
    'i’m nici foote. inclusion specialist, apple professional learning specialist, and a dyslexic, adhd and dyscalculic educator. 26 years teaching, most of it in send, across uk state and international schools.',
  alternates: { canonical: CANONICAL },
  openGraph: {
    title:
      'about nici foote — 26 years in classrooms. one question underneath all of it: who is still being left out?',
    description:
      'inclusion specialist, apple professional learning specialist, and a dyslexic, adhd and dyscalculic educator.',
    url: CANONICAL,
    type: 'profile',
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

// Person schema, carrying the APLS credential — that accreditation is the main
// route to market and the reason most schools and trusts find Nici at all, so
// it is the one thing this block exists to state in machine-readable form.
const PERSON_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Nici Foote',
  url: CANONICAL,
  jobTitle: 'Inclusion specialist',
  description:
    'inclusion specialist, apple professional learning specialist, and a dyslexic, adhd and dyscalculic educator. 26 years teaching, most of it in send, across uk state and international schools.',
  hasCredential: {
    '@type': 'EducationalOccupationalCredential',
    name: 'Apple Professional Learning Specialist',
    credentialCategory: 'Professional accreditation',
    recognizedBy: { '@type': 'Organization', name: 'Apple' },
  },
  knowsAbout: [
    'special educational needs and disabilities',
    'assistive technology in schools',
    'accessibility in education',
    'digital inclusion',
  ],
  worksFor: {
    '@type': 'Organization',
    name: 'Unbarrier Education Ltd',
    url: 'https://www.unbarrier.me',
  },
};

export default function AboutRoute() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_SCHEMA) }}
      />
      <AboutPage />
    </>
  );
}
