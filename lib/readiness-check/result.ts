// The readiness-check RESULT — the read that replaced the engine's default
// screen on 13 Sep 2026 (PLAN - readiness check.md). Pure functions, no
// React, no database, so the copy-as-text output and the on-screen read come
// from one place and cannot drift.
//
// SCORING IS THE ENGINE'S, 1:1. mean × 20 per dimension; bands at the same
// 65 / 50 cut-offs as lib/isp-audit/summary scoreBand, renamed to learner
// language. Skipped questions are left out, never counted as nought. "i don't
// know" is scored as unanswered and REPORTED separately, as a finding.
//
// NO OVERALL SCORE. NO RADAR. NO NUMBERS SHOWN. The band word only.

import type { ScoreValue } from '@/lib/isp-audit/types';
import { nextStepPdf } from '@/lib/documents';
import { readinessQuestionSet, type ReadinessDomain } from './questions';

/** The seventh option on every question. Scored as unanswered. */
export const DONT_KNOW = 'dk' as const;
export type Answer = ScoreValue | typeof DONT_KNOW;
export type Answers = Record<string, Answer>;

/** 0 reaching · 1 patchy · 2 not reaching (the engine's high · medium · low). */
export type BandIndex = 0 | 1 | 2;

// 'strengths' (23 Dec 2026) is the set the site ships: the same three words as
// the sample report on /audit, so the free check and the paid day speak one
// language. Strengths first: nothing on the result says "not reaching".
export const BAND_WORDS: Record<'strengths' | 'learner' | 'engine', readonly [string, string, string]> = {
  strengths: ['In place', 'In progress', 'Next step'],
  learner: ['reaching', 'patchy', 'not reaching'],
  engine: ['high', 'medium', 'low'],
};

/** First letter up. The START reads are stored lowercase from September. */
export function cap(s: string): string {
  return s ? s[0].toUpperCase() + s.slice(1) : s;
}

export type DimensionRead = {
  id: string;
  name: string;
  /** mean × 20, 0–100. Internal only: never rendered. */
  score: number;
  answered: number;
  dontKnow: number;
  /** null when nothing in the dimension was rated. */
  band: BandIndex | null;
};

export type Result = {
  per: DimensionRead[];
  /** Lowest-scoring rated dimension: "start here". */
  weakest: DimensionRead | null;
  /** Highest-scoring rated dimension, when it differs from the weakest. */
  strongest: DimensionRead | null;
  /** Dimensions where every answer was "i don't know". A finding, not a gap. */
  unknown: DimensionRead[];
};

/** Same thresholds as the engine's scoreBand, renamed. */
export function bandFor(score: number): BandIndex {
  if (score >= 65) return 0;
  if (score >= 50) return 1;
  return 2;
}

function readDimension(d: ReadinessDomain, answers: Answers): DimensionRead {
  let sum = 0;
  let n = 0;
  let dk = 0;
  for (const q of d.questions) {
    const v = answers[q.id];
    if (v === DONT_KNOW) dk += 1;
    else if (v !== undefined) {
      sum += v;
      n += 1;
    }
  }
  const score = n ? Math.round((sum / n) * 20) : 0;
  return {
    id: d.id,
    name: d.name,
    score,
    answered: n,
    dontKnow: dk,
    band: n ? bandFor(score) : null,
  };
}

export function computeResult(answers: Answers): Result {
  const per = readinessQuestionSet.domains.map((d) => readDimension(d, answers));
  const rated = per.filter((d) => d.answered > 0);
  const weakest = rated.length
    ? [...rated].sort((a, b) => a.score - b.score)[0]
    : null;
  const strongestCandidate =
    rated.length > 1 ? [...rated].sort((a, b) => b.score - a.score)[0] : null;
  const strongest =
    strongestCandidate && weakest && strongestCandidate.id !== weakest.id
      ? strongestCandidate
      : null;
  const unknown = per.filter((d) => d.answered === 0 && d.dontKnow > 0);
  return { per, weakest, strongest, unknown };
}

/** The scores the sector layer stores: rated answers only, 0–5. */
export function ratedScores(answers: Answers): Record<string, ScoreValue> {
  const out: Record<string, ScoreValue> = {};
  for (const [id, v] of Object.entries(answers)) {
    if (v !== DONT_KNOW) out[id] = v;
  }
  return out;
}

// The "next step" reads, one per area. Rewritten strengths-first with Nici,
// 23 Dec 2026, and approved one by one: the lead names what is already there,
// the sentence names the next step. Edit here only.
export const START: Record<string, { lead: string; sentence: string }> = {
  provision: {
    lead: 'the tools are bought.',
    sentence: 'make sure they’re in the room when they’re needed, working, with the person they were bought for.',
  },
  access: {
    lead: 'the support features are already there.',
    sentence: 'switch them on for the people who need them, so each person can get in on their own.',
  },
  design: {
    lead: 'your materials work, and you adapt them when asked.',
    sentence: 'build more than one way in from the start, so nobody has to ask.',
  },
  capability: {
    lead: 'you have an expert in the building.',
    sentence: 'make it hold across teachers, subjects and rooms on an ordinary Tuesday, even when they’re away.',
  },
  belonging: {
    lead: 'learners are in the room, with the tools.',
    sentence: 'build the support around the people in the room, so nobody is singled out.',
  },
  trust: {
    lead: 'the tools are in place, and people are willing to give it a go.',
    sentence:
      'build a culture where it’s safe to take a risk, there’s joy in trying, and everyone can count on it when it matters.',
  },
  evidence: {
    lead: 'you can see that things have changed.',
    sentence: 'agree what you’ll measure and how, so next year you can show whether it moved.',
  },
};

/** The word shown for a dimension, or the reason there isn't one. */
export function bandWord(d: DimensionRead, words: readonly [string, string, string]): string {
  if (d.band === null) return d.dontKnow ? 'Couldn’t say' : 'Not answered';
  return words[d.band];
}

/** "a, b and c" */
export function listNames(ds: DimensionRead[]): string {
  return ds
    .map((d) => d.name)
    .join(', ')
    .replace(/, ([^,]*)$/, ' and $1');
}

// Matches step 02 on /audit (approved 23 Dec 2026): the people around the child.
export const ONE_SEAT_WIDE =
  'One person has answered. The child, the TA, the teacher, the IT lead and the leaders who make the decisions have not. The picture is one seat wide until they do.';

/**
 * The result as plain sentences — the forward-upwards path while the email
 * step is off. No numbers. Paste it into an email to whoever holds the budget.
 */
export function plainText(
  answers: Answers,
  words: readonly [string, string, string],
): string {
  const { per, weakest, strongest, unknown } = computeResult(answers);
  const lines: string[] = [
    'Your readiness check · unbarrier.me/readiness-check',
    'One person’s read on one day. Not a finding about the school.',
    '',
  ];
  for (const d of per) lines.push(`${d.name}: ${bandWord(d, words)}`);
  if (strongest) {
    lines.push('', `Already working best: ${strongest.name}.`);
  }
  if (weakest) {
    const s = START[weakest.id];
    lines.push('', `Your next step: ${weakest.name}. ${cap(s.lead)} ${cap(s.sentence)}`);
    lines.push(`One page to take with you: https://www.unbarrier.me${nextStepPdf(weakest.id)}`);
  }
  if (unknown.length) {
    lines.push(
      '',
      `You couldn’t say for ${listNames(unknown)}. That is a finding: nobody in the room can currently tell whether it is in place.`,
    );
  }
  lines.push('', ONE_SEAT_WIDE);
  return lines.join('\n');
}
