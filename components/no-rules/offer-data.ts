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
  {
    name: 'Bought',
    breaks: 'Nobody wrote down who it was for.',
    ask: 'Who did you buy this for, and how would you know it worked?',
  },
  {
    name: 'Set up',
    breaks: 'The accessibility settings are still on default.',
    ask: 'Show me where the reading and focus tools are switched on.',
  },
  {
    name: 'Trained',
    breaks: 'Training covered the apps, not the settings a learner needs.',
    ask: 'What did the training show you to switch on for one child?',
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
  },
];

export const AUDIT_STEPS = [
  { num: '01', title: 'In the classroom, not in meetings.', text: 'We sit where the learner sits.', tone: 'cream' },
  {
    num: '02',
    title: 'The people around the child.',
    text: 'The child, the TA, the teacher, the IT lead, and the leaders who make the decisions. Often a parent too. Who else should we hear from? You tell us.',
    tone: 'pink',
  },
  {
    num: '03',
    title: 'A written baseline inside two weeks.',
    text: 'What reached the child, what didn’t, and the three things to change before you spend anything else.',
    tone: 'dark',
  },
] as const;

/** The sample report: three lenses and the order to change things in.
 *  Approved in the copy-proof mockup, 20 Dec 2026. Strengths first: what is
 *  in place, what is in progress, the next step. The school is made up. */
export type ReportCard = {
  eyebrow: string;
  title: string;
  /** Card ground. Text stays amethyst on every one. */
  ground: string;
  /** Short name used on the cards behind. */
  short: string;
  rows: Array<{ label: string; band?: string }>;
  numbered?: boolean;
};

export const REPORT_SCHOOL = 'Larch Lane School · a made-up school';

export const REPORT_CARDS: ReportCard[] = [
  {
    eyebrow: 'Lens 1',
    title: 'The tools',
    ground: '#fceddb',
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
    short: 'One day',
    q: 'How much staff time does it take?',
    a: 'One day of lessons, plus a short conversation with each of the five people in the chain.',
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
    a: 'Yes. Travel is billed at cost, never folded into the price.',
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
    when: 'Autumn · getting started',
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
    when: 'Spring · in the room',
    title: 'Model it. Coach your own leads.',
    items: ['More modelling in real lessons', 'One whole-staff session after school', 'Coaching for your digital and inclusion leads'],
    level: 'Mastery',
    color: '#69d9d1',
    quote: 'I can make it work.',
  },
  {
    name: 'Term 3',
    when: 'Summer · proving it',
    title: 'Measure it. Plan the next year.',
    items: [
      'The endline, same questions as the baseline',
      'A one-page, governor-ready progress note',
      'A reflection session that maps next year',
    ],
    level: 'Impact',
    color: '#ffc203',
    quote: 'I can see who it’s helping.',
  },
  {
    name: 'Year 2',
    when: 'And after',
    title: 'It belongs to your school now.',
    items: ['Your leads run it, we back them up', 'Re-check to show the needle moved', 'Renew only if it’s still worth it'],
    level: 'Innovation',
    color: '#38ff99',
    quote: 'I innovate and share my practice.',
  },
];

export const PATH = [
  { when: 'Week one', text: 'Baseline booked, focus learners agreed, first visit in the diary.', c: '#ffc203' },
  {
    when: 'Six months',
    text: 'Staff confidence measured and moving. Settings switched on where they matter.',
    c: '#69d9d1',
  },
  { when: 'Two years', text: 'Your own leads coach each other. We step back.', c: '#38ff99' },
  {
    when: 'Five years',
    text: 'Nobody calls it assistive tech any more. It’s just how your school teaches.',
    c: '#db7dcc',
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
    a: 'The same questions at the start and the end of the year. You see what moved, in writing.',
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
