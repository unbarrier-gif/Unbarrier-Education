import type { Metadata } from 'next';
import { NoticePage } from '@/components/no-rules/NoticePage';

// /notice, the sign-up route for notice, the newsletter. The gmail signature,
// the soft opt-in email, Terri's Albion series and three printed QR codes all
// point at https://www.unbarrier.me/notice, so this stays a route and never a
// redirect. The words live here; the look is components/no-rules/NoticePage.
// The consent box and its wording live in the shared subscribe block and
// lib/consent.ts: do not reword them here.

const CANONICAL = 'https://www.unbarrier.me/notice';

// ── 1 · hero ────────────────────────────────────────────────────────────

const HEADLINE = 'Two minutes. Sunday morning.';

const LEDE =
  'Something I noticed in a classroom, the number underneath it, and one line you can use in Monday’s SLT meeting.';

// ── 2 · the sign-up card ────────────────────────────────────────────────

const CARD_SUB =
  'For headteachers, SENCOs, trust inclusion leads, and anyone writing an inclusion strategy this term.';

const EMAIL_PLACEHOLDER = 'you@school.org.uk';

const BUTTON = 'Send me notice';

const UNDER_THE_BUTTON =
  'Weekly is the aim. I’m ADHD, so it’s a wild ride. I’d rather say that now than pretend to a schedule I can’t hold.';

// The controller clause is deliberate. The band's default privacy paragraph
// names the controller in the block (consent mechanic 3, shipped 28 Aug 2026);
// the first approved /notice line (21 Aug) predated that and dropped it. The
// copy pack was updated 2 Sep 2026 to carry it, so the newer mechanic holds on
// the page where most people will actually tick the box.
const PRIVACY =
  'Your address is used for notice and nothing else, ever. One-click unsubscribe on every email. It’s sent by unbarrier education ltd (company no. 16603630).';

// ── 3 · what's in it ────────────────────────────────────────────────────

const PARTS_NOTE = 'Three parts. Same three every week.';

const PARTS = [
  {
    label: 'The noticing',
    line: 'Something I noticed in a classroom.',
  },
  {
    label: 'The number',
    line: 'The number underneath it.',
  },
  {
    label: 'The line for Monday',
    line: 'One line you can use in Monday’s SLT meeting.',
  },
];

// ── 4 · who it's for ────────────────────────────────────────────────────

const WHO_NOTE =
  'Written for the person who has to put the inclusion strategy in front of governors, not for a mailing list.';

const WHO_ROWS = [
  'Headteachers',
  'SENCOs',
  'Trust inclusion leads',
  'Anyone writing an inclusion strategy this term',
];

// ── 5 · the readiness check ─────────────────────────────────────────────

const READINESS_BODY =
  'The readiness check is free and anonymous. Every result added makes the answer less of a guess.';

// The share description predates the design pass and is unchanged: it is
// the hero lede and the card sub as the one sentence they used to be.
const DESCRIPTION = `${LEDE} ${CARD_SUB}`;

export const metadata: Metadata = {
  title: `notice · ${HEADLINE}`,
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  // Indexed and in the sitemap — the opposite of /voice. No robots block here.
  openGraph: {
    title: `notice · ${HEADLINE}`,
    description: DESCRIPTION,
    url: CANONICAL,
    type: 'website',
    images: [
      {
        // A segment that exports its own `openGraph` does not inherit the
        // file-based card — openGraph is replaced per segment, not merged.
        // Named explicitly so this route ships a share card.
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'unbarrier — designed for difference. did it reach the child?',
      },
    ],
  },
};

export default function NoticeRoute() {
  return (
    <NoticePage
      copy={{
        lede: LEDE,
        cardSub: CARD_SUB,
        emailPlaceholder: EMAIL_PLACEHOLDER,
        button: BUTTON,
        underTheButton: UNDER_THE_BUTTON,
        privacy: PRIVACY,
        partsNote: PARTS_NOTE,
        parts: PARTS,
        whoNote: WHO_NOTE,
        whoRows: WHO_ROWS,
        readinessBody: READINESS_BODY,
      }}
    />
  );
}
