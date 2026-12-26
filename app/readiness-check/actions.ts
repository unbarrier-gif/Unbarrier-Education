'use server';

import { headers } from 'next/headers';
import { z } from 'zod';
import { CONSENT_WORDING, consentSource } from '@/lib/consent';
import { subscribeToNotice } from '@/lib/notice-signup';
import { clientIp, rateLimit } from '@/lib/rateLimit';
import { sendReadinessCheckResult } from '@/lib/resend';
import { BAND_WORDS, DONT_KNOW, plainText, type Answers } from '@/lib/readiness-check/result';
import { readinessQuestionSet } from '@/lib/readiness-check/questions';
import { recordAnonymousResult } from '@/lib/readiness-check/store';
import type {
  RespondentRole,
  SettingType,
  SizeBand,
} from '@/lib/readiness-check/store';
import type { ScoreValue } from '@/lib/isp-audit/types';
import { SITE_FLAGS } from '@/lib/site-flags';

// WHAT HAPPENS AFTER THE RESULT. Three offers, none of them a gate.
//
// The result is already on screen before this action can be called. Nothing
// here can withhold it: TICKING NOTHING STILL GETS THEM THEIR RESULT.
//
// THREE PURPOSES, THREE SEPARATE CHOICES, ALL UNTICKED (rebuilt 23 Dec 2026,
// Nici chose option 2):
//   1. "email me my result": the address is used for one send through Resend
//      and is not stored anywhere. Not a list, not a database, not MailerLite.
//   2. "send me notice too": a separate tick, only offered once an address is
//      given. The label on screen IS CONSENT_WORDING, the same constant that
//      is written to the record, so what a person read and what is stored
//      cannot differ again (the reason the old step was removed on 10 Sep).
//      Where it goes is lib/notice-signup.ts, one switch.
//   3. "help build the picture": the anonymous row, unchanged.
//
// The anonymous row never touches the address. They are separate calls with
// nothing shared between them.

export type FinishState =
  | { status: 'idle' }
  | { status: 'ok'; contributed: boolean; emailed: boolean; subscribed: boolean }
  | { status: 'error'; message: string };

const scoreValue = z.union([
  z.literal(0), z.literal(1), z.literal(2),
  z.literal(3), z.literal(4), z.literal(5),
]);

const ids = new Set<string>(readinessQuestionSet.domains.flatMap((d) => d.questions.map((q) => q.id)));

const schema = z
  .object({
    scores: z.record(z.string(), scoreValue),
    answers: z.record(z.string(), z.union([scoreValue, z.literal(DONT_KNOW)])),
    research: z.boolean(),
    settingType: z.string().optional(),
    sizeBand: z.string().optional(),
    respondentRole: z.string().optional(),
    wantsEmail: z.boolean(),
    notice: z.boolean(),
    email: z.string().trim().max(254).optional(),
    honeypot: z.string().max(0),
  })
  .refine(
    (v) => !v.research || (!!v.settingType && !!v.sizeBand && !!v.respondentRole),
    { message: 'Tell us the setting type, size and your role so the row is usable.' },
  )
  .refine((v) => !(v.wantsEmail || v.notice) || z.string().email().safeParse(v.email).success, {
    message: 'That email address doesn’t look quite right.',
  })
  .refine((v) => Object.keys(v.answers).every((k) => ids.has(k)), { message: 'Something went wrong.' });

const FAILURE = 'We couldn’t do that just then. It’s us, not you.';

export async function finishAction(
  route: string,
  _prev: FinishState,
  formData: FormData,
): Promise<FinishState> {
  // The IP is used for rate limiting and, only if notice is ticked, for the
  // consent record. It is never stored on a research row.
  const ip = clientIp(headers());
  // Wide, because a whole staff room can share one address.
  if (!rateLimit(`check:${ip}`, 60).ok) {
    return { status: 'error', message: 'That’s a few too many tries. Give it an hour.' };
  }

  let scores: Record<string, ScoreValue>;
  let answers: Answers;
  try {
    scores = JSON.parse(String(formData.get('scores') ?? '{}'));
    answers = JSON.parse(String(formData.get('answers') ?? '{}'));
  } catch {
    return { status: 'error', message: FAILURE };
  }

  const emailOn = SITE_FLAGS.emailStep;
  const parsed = schema.safeParse({
    scores,
    answers,
    research: formData.get('research') === 'yes',
    settingType: String(formData.get('settingType') ?? '') || undefined,
    sizeBand: String(formData.get('sizeBand') ?? '') || undefined,
    respondentRole: String(formData.get('respondentRole') ?? '') || undefined,
    wantsEmail: emailOn && formData.get('wantsEmail') === 'yes',
    notice: emailOn && formData.get('notice') === 'yes',
    email: String(formData.get('email') ?? '') || undefined,
    honeypot: String(formData.get('website') ?? ''),
  });

  if (!parsed.success) {
    if (String(formData.get('website') ?? '').length > 0) {
      // Honeypot tripped. Fake success so bots learn nothing.
      return { status: 'ok', contributed: false, emailed: false, subscribed: false };
    }
    return { status: 'error', message: parsed.error.issues[0]?.message ?? FAILURE };
  }

  const v = parsed.data;

  // 1 · the result, to them. Used once, not kept.
  let emailed = false;
  if (v.wantsEmail && v.email) {
    const text = plainText(v.answers, BAND_WORDS[SITE_FLAGS.bandWords]);
    const sent = await sendReadinessCheckResult(v.email, text);
    if (!sent.ok) return { status: 'error', message: FAILURE };
    emailed = true;
  }

  // 2 · notice. Its own consent, its own record.
  let subscribed = false;
  if (v.notice && v.email) {
    const res = await subscribeToNotice(v.email, {
      wording: CONSENT_WORDING,
      source: consentSource(route),
      ip: ip || 'unknown',
    });
    if (!res.ok) {
      return {
        status: 'error',
        message: emailed
          ? 'Your result is on its way, but we couldn’t add you to notice just then. Try again later.'
          : FAILURE,
      };
    }
    subscribed = true;
  }

  // 3 · the anonymous row. No address, no name, no IP, date only.
  let contributed = false;
  if (v.research) {
    contributed = await recordAnonymousResult({
      settingType: v.settingType as SettingType,
      sizeBand: v.sizeBand as SizeBand,
      respondentRole: v.respondentRole as RespondentRole,
      scores: v.scores,
    });
  }

  return { status: 'ok', contributed, emailed, subscribed };
}
