// Copy and data for /audit and /access in the "no rules" style (December 2026).
// Source: the Claude Design canvas "unbarrier, no rules", boards
// "audit page · phone" and "access page · phone", backed up in design/no-rules/.
// The canvas marks this copy as DRAFT: Nici approves every line before release.
// Lines marked NEW were written for the build and are not on the boards.

import type { Worry } from './WorryDeck';
import {
  PRICE_ACCESS_ADVISORY,
  PRICE_ACCESS_ADVISORY_TERM,
  PRICE_ACCESS_PARTNER,
  PRICE_ACCESS_PARTNER_TERM,
  PRICE_DISCOVERY_DAY,
} from '@/lib/pricing';

// ── /audit ────────────────────────────────────────────────────────────────

export const CHAIN = [
  // The chain as approved in the copy-proof mockup, 20–23 Dec 2026.
  {
    name: 'Bought',
    breaks: 'It was bought as a product. The long-term support to make it stick wasn’t part of the order.',
    ask: 'Who is helping you make this work in year two, not just week one?',
  },
  {
    name: 'Set up',
    breaks: 'Locked down for safety, or left open for choice. Rarely set up for both.',
    ask: 'Can you limit the apps on each device by who needs what, and when?',
    note: 'A quick check: can you see every device in Apple Classroom? If not, something in the set-up is usually broken.',
  },
  {
    name: 'Trained',
    breaks: 'The training wasn’t tied to what the school was already working on.',
    ask: 'Which of your own priorities did the training serve?',
  },
  {
    name: 'Switched on',
    // Approved by Nici, 20 Dec 2026: the school's own words, then the question.
    breaks: '“Our early adopters ran with it. Enthusiasm doesn’t spread on its own.”',
    ask: 'How are you moving everyone forward, not just the ones who bring all the energy?',
  },
  {
    name: 'Reached',
    breaks: 'Nobody asked the learner.',
    ask: 'What helps you when you get stuck?',
    note: 'We ask in the way each learner communicates: speech, symbols, AAC (communication aids), or by watching.',
  },
] as Array<{ name: string; breaks: string; ask: string; note?: string }>;

export const AUDIT_STEPS = [
  { num: '01', title: 'In the classroom, not in meetings.', text: 'We sit where the learner sits.', tone: 'cream' },
  {
    num: '02',
    title: 'The people around the child.',
    text: 'The child, the TA, the teacher, the IT lead, and the leaders who make the decisions. Often a parent too.',
    ask: 'Who else should we hear from? You tell us.',
    extra: 'The people who work closest to the learner are often the ones who missed the training.',
    tone: 'pink',
  },
  {
    num: '03',
    title: 'You’ll have it in writing, inside two weeks.',
    // "What reached the child" needs the learners' own answers, so it moved to
    // the voice card (Nici, 26 Dec 2026).
    text: 'What you’re already brilliant at. Where you’re heading. What to do first, before you buy anything else. And a short report your governors can sign off.',
    tone: 'dark',
  },
] as Array<{ num: string; title: string; text: string; tone: string; ask?: string; extra?: string }>;

/** The sample report: three lenses and the order to change things in.
 *  Approved in the copy-proof mockup, 20 Dec 2026. Strengths first: what is
 *  in place, what is in progress, the next step. The school is made up. */
export type ReportCard = {
  eyebrow: string;
  title: string;
  /** Border colour. Every card is cream inside (Nici, 20 Dec 2026). */
  ground: string;
  /** Short name used on the cards behind. */
  short: string;
  rows: Array<{ label: string; band?: string }>;
  numbered?: boolean;
  /** A short line at the foot of the card. */
  foot?: string;
};

export const REPORT_CARDS: ReportCard[] = [
  {
    eyebrow: 'Lens 1',
    title: 'The tools',
    ground: '#38ff99',
    foot: 'We check the apps, and each learner’s settings.',
    short: 'the tools',
    rows: [
      { label: 'Bought', band: 'In place' },
      { label: 'Set up', band: 'In progress' },
      { label: 'Switched on', band: 'Next step' },
    ],
  },
  {
    eyebrow: 'Lens 2',
    title: 'The people',
    ground: '#69d9d1',
    short: 'the people',
    rows: [
      { label: 'Early adopters', band: 'Innovation' },
      { label: 'Most teachers', band: 'Mastery' },
      { label: 'TAs, new staff', band: 'Survival' },
    ],
  },
  {
    eyebrow: 'Lens 3',
    title: 'The learners',
    ground: '#db7dcc',
    short: 'the learners',
    rows: [
      { label: 'In lessons', band: 'In progress' },
      { label: 'Focus learners', band: 'Next step' },
      { label: 'Their own view', band: 'Add-on' },
    ],
  },
  {
    eyebrow: 'In this order',
    title: 'Change first',
    ground: '#ffc203',
    short: 'change first',
    numbered: true,
    rows: [{ label: 'Personalise each device' }, { label: 'Mirror to the screen' }, { label: 'Pair up and mentor' }],
  },
];

export const AUDIT_WORRIES: Worry[] = [
  {
    chip: 'Cost',
    short: PRICE_DISCOVERY_DAY,
    q: 'What does it cost?',
    a: `The discovery day is ${PRICE_DISCOVERY_DAY}. If you go on to a partner year, that’s priced as one package for the year, invoiced by term.`,
  },
  {
    chip: 'Staff time',
    short: 'In the classroom',
    q: 'How much staff time does it take?',
    a: 'We work inside the classes you already teach. No after-school slots, no cover. Teacher, TAs and learners hear it together. Plus a short chat with the people around the child.',
  },
  {
    chip: 'How long',
    short: 'Two weeks',
    q: 'How long until we hear back?',
    a: 'A written baseline inside two weeks of the day.',
  },
  {
    chip: 'Data',
    short: 'No names',
    q: 'What happens to the children’s answers?',
    a: 'No child is named. What we see on the day is written up without names, and stays with your school.',
  },
  {
    chip: 'Travel',
    short: 'At cost',
    q: 'Do you travel?',
    a: 'Yes, anywhere. Travel is billed at cost, on top, so the price of the day stays the same for everyone.',
  },
];

// ── /access ───────────────────────────────────────────────────────────────

export const ACCESS_TIERS = [
  { name: 'Advisory', price: PRICE_ACCESS_ADVISORY, term: `a year · ${PRICE_ACCESS_ADVISORY_TERM} a term`, tone: 'cream' },
  {
    name: 'Partner',
    price: PRICE_ACCESS_PARTNER,
    term: `a year · ${PRICE_ACCESS_PARTNER_TERM} a term`,
    tone: 'teal',
    sticker: 'the core offer',
  },
] as const;

export const TERMS = [
  {
    name: 'Term 1',
    when: 'First term · getting started',
    title: 'Find the baseline. Start in real lessons.',
    items: [
      'A baseline before day one, so we can show what moved',
      'Monthly 60-minute strategy call with your lead',
      'First classroom modelling half-days',
    ],
    level: 'Survival',
    color: '#db7dcc',
    quote: 'I’m scared of breaking it.',
  },
  {
    name: 'Term 2',
    when: 'Second term · in the room',
    title: 'Model it. Coach your own leads.',
    items: ['More modelling in real lessons', 'One whole-staff session after school', 'Coaching for your digital and inclusion leads'],
    level: 'Mastery',
    color: '#69d9d1',
    quote: 'What if I try this…?',
  },
  {
    name: 'Term 3',
    when: 'Third term · proving it',
    title: 'Measure it. Plan the next year.',
    items: [
      'The endline, same questions as the baseline',
      'A one-page progress note for your governors or board',
      'A reflection session that maps next year',
    ],
    level: 'Impact',
    color: '#ffc203',
    quote: 'We didn’t realise how much we already knew.',
  },
  {
    name: 'Year two',
    when: 'And after',
    title: 'It belongs to your school or setting now.',
    items: ['Your leads run it, we back them up', 'Re-check to show the needle moved', 'Renew only if it’s still worth it'],
    level: 'Innovation',
    color: '#38ff99',
    quote: 'It doesn’t depend on any one of us now.',
  },
];

/** The Long View as a journey (approved 20–23 Dec 2026): four stages, each
 *  seen from the school and from the learner. Swipe, tap a stage, or Next. */
export const JOURNEY = [
  {
    when: 'Week one',
    c: '#ffc203',
    school: 'Baseline booked, staff confidence included, focus learners agreed, first visit in the diary.',
    learner: 'Someone asks how I like to learn, in the way I communicate.',
  },
  {
    when: 'Six months',
    c: '#69d9d1',
    school: 'Staff confidence moving from the baseline.',
    learner: 'My settings are on in every lesson, not just one.',
  },
  {
    when: 'Year one',
    c: '#38ff99',
    school: 'Your own leads coach each other. We step back.',
    learner: 'Every adult around me knows how my tools work.',
  },
  {
    when: 'Year two',
    c: '#db7dcc',
    school: 'Nobody calls it assistive tech any more. It’s just how your school teaches.',
    learner: 'I use the same tools as everyone else. Nobody looks twice.',
  },
];

export const TRUST_CARDS = [
  {
    title: 'One approval, not twelve.',
    text: 'One trust-wide partnership. Your digital leads trained as a cohort, so the change spreads without us in every room.',
    tone: 'cream',
  },
  {
    title: 'Planned by region. Acted on by school.',
    text: 'On site where it counts, online for the rest. Travel is billed at cost, on top.',
    tone: 'dark',
  },
] as const;

export const ACCESS_WORRIES: Worry[] = [
  {
    chip: 'Why a year',
    short: 'A year',
    q: 'Why a year, not a day?',
    a: 'Because one day changes a staff meeting, and a year changes a classroom. The price is one number for the year, invoiced by term.',
  },
  {
    chip: 'Which tier',
    short: 'Two ways',
    q: 'What’s the difference between advisory and partner?',
    a: 'Advisory is strategy calls and support at a distance, with no time on site. Partner adds six on-site half-days of modelling, a whole-staff session after school and coaching for your leads.',
  },
  {
    chip: 'Staff time',
    short: 'In the classroom',
    q: 'How much staff time does it take?',
    a: 'Very little. We rarely need to take anyone out of class, and when we do, it’s your call. Most of the work happens in the classroom, alongside your teachers, TAs and learners. We believe that’s where everyone learns best: together, in the room they’re in every day. Anything outside it is planned ahead around your calendar, so the extra load stays small.',
  },
  {
    chip: 'Proof',
    short: 'Before and after',
    q: 'How will we know it worked?',
    a: 'The same questions at the start and the end of the year, asked in words, with symbols or AAC (communication aids), or by watching. You see what moved, in writing. You’ll know before we do, because you’ll feel it.',
  },
  {
    chip: 'Travel',
    short: 'At cost',
    q: 'Is travel included?',
    a: 'Travel is billed at cost, on top, so the package price stays the same for everyone.',
  },
];

/** The seven questions on one page: the free thing on /access. */
export const SEVEN_QUESTIONS_PAPER = '/the-takeaway.html';
