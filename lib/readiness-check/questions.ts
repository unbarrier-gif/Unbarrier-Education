import type { ScoreValue } from '@/lib/isp-audit/types';

// THE READINESS CHECK — the public config of the audit engine.
//
// Built on the seven questions (rewritten 1 Sep 2026, approved page drafts):
// provision · access · design · capability · belonging · trust · evidence.
// The plan says "the seven questions, eight to ten of them", so this is nine:
// one statement each, plus a second on ACCESS and a second on EVIDENCE.
//   7 + 1 + 1 = 9
// Those two carry the most weight in the approved /audit copy — "where access
// is reaching learners, and where it isn't", and "if it cannot be shown, it
// cannot be funded, defended, or done again" — and neither fits in one line.
//
// COPY RULES THIS FILE IS WRITTEN TO:
//  - "learners", never students or pupils. The two approved exceptions to that
//    rule ("did it reach the child?" and unbarrier.voice's founding line) are
//    named, and this is not one of them. The seven DEFINITIONS on /access are
//    Nici's own words and say "the child" — they are deliberately not restated
//    here rather than quietly reworded.
//  - Never imply a school has been careless. Every statement below describes a
//    state of affairs, not a failure of anybody's. Name the gap, never the
//    neglect.
//  - Sentence case since the no-rules rebuild (23 Dec 2026), matching
//    /audit and /access. Case is not meaning: the schema version did not move for it.

export const READINESS_QUESTION_SET_ID = 'readiness-check-v1';

/** Bumped when a prompt's MEANING changes, never for a typo. Written to every
 *  stored row so a wording revision cannot quietly make old rows
 *  incomparable — the thing that ruins a longitudinal dataset. */
// 2 (23 Dec 2026): the scale words were rewritten strengths-first ("not yet",
// "just starting" in place of "not in place at all", "barely"). Same 0–5
// values, same order; bumped because the words a person reads are part of
// what a score means.
export const READINESS_SCHEMA_VERSION = 2;

export type ReadinessQuestionId =
  | 'provision-0'
  | 'access-0'
  | 'access-1'
  | 'design-0'
  | 'capability-0'
  | 'belonging-0'
  | 'trust-0'
  | 'evidence-0'
  | 'evidence-1';

export type ReadinessQuestion = { id: ReadinessQuestionId; prompt: string };
export type ReadinessDomain = {
  id: string;
  name: string;
  questions: ReadinessQuestion[];
};
export type ReadinessQuestionSet = {
  id: string;
  title: string;
  estimatedMinutes: number;
  domains: ReadinessDomain[];
};

// Typed rather than `as const`: `as const` narrows each domain's questions to
// its own tuple, and a flatMap across seven different tuple types has no
// common element type to land on.
export const readinessQuestionSet: ReadinessQuestionSet = {
  id: READINESS_QUESTION_SET_ID,
  title: 'the readiness check',
  estimatedMinutes: 10,
  domains: [
    {
      id: 'provision',
      name: 'Provision',
      questions: [
        {
          id: 'provision-0',
          prompt:
            'The tools a learner needs are in the room, charged and working when the lesson starts.',
        },
      ],
    },
    {
      id: 'access',
      name: 'Access',
      questions: [
        {
          id: 'access-0',
          prompt:
            'A learner can get into their tools on their own, without an adult beside them.',
        },
        {
          id: 'access-1',
          prompt:
            'The support features are switched on and set up for the learners who need them, not just available.',
        },
      ],
    },
    {
      id: 'design',
      name: 'Design',
      questions: [
        {
          id: 'design-0',
          prompt:
            'Materials are built with more than one way in, before anyone has to ask for an adjustment.',
        },
      ],
    },
    {
      id: 'capability',
      name: 'Capability',
      questions: [
        {
          id: 'capability-0',
          prompt:
            'Staff can set it up on a Tuesday, and it holds when the person who champions it is away.',
        },
      ],
    },
    {
      id: 'belonging',
      name: 'Belonging',
      questions: [
        {
          id: 'belonging-0',
          prompt:
            'Learners take part without being asked, and can get back in when something goes wrong.',
        },
      ],
    },
    {
      id: 'trust',
      name: 'Trust',
      questions: [
        {
          id: 'trust-0',
          prompt:
            'Learners, families and staff believe it will work when it matters, and that their data is safe.',
        },
      ],
    },
    {
      id: 'evidence',
      name: 'Evidence',
      questions: [
        {
          id: 'evidence-0',
          prompt:
            'You can show a parent or a governor what actually changed, without reaching for the word “engagement”.',
        },
        {
          id: 'evidence-1',
          prompt:
            'You could measure the same thing again next year and know whether it moved.',
        },
      ],
    },
  ],
};

/** The 0–5 scale, labelled. Same range as the ISP engine so the maths is
 *  shared rather than reimplemented. 0 is a real answer, not a missing one. */
export const SCALE: ReadonlyArray<{ value: ScoreValue; label: string }> = [
  { value: 0, label: 'Not yet' },
  { value: 1, label: 'Just starting' },
  { value: 2, label: 'In places' },
  { value: 3, label: 'About half the time' },
  { value: 4, label: 'Mostly' },
  { value: 5, label: 'In place and working' },
];

export const READINESS_QUESTION_COUNT = readinessQuestionSet.domains.reduce(
  (n, d) => n + d.questions.length,
  0,
);
