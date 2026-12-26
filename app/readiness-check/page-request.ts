'use server';

import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { headers } from 'next/headers';
import { z } from 'zod';
import { CONSENT_WORDING, consentSource } from '@/lib/consent';
import { nextStepPdf } from '@/lib/documents';
import { sendPageRequestToHubspot } from '@/lib/hubspot';
import { subscribeToNotice } from '@/lib/notice-signup';
import { clientIp, rateLimit } from '@/lib/rateLimit';
import { readinessQuestionSet } from '@/lib/readiness-check/questions';
import { sendNextStepPage, sendPageRequestToNici } from '@/lib/resend';

// "SEND ME MY PAGE" (approved by Nici, 26 Dec 2026).
//
// The check and the whole result stay free, with no details asked for. Only
// the next step page asks who it is going to: name, school, role and email.
// The page goes by email, and the request goes to HubSpot beside the guide
// downloads.
//
// WHAT IS SENT: the four details and which page. NEVER the scores or answers:
// the privacy page says those stay in the browser. It is also never joined to
// the anonymous research row (actions.ts).
//
// notice is its own tick with its own consent record. Not ticking it changes
// nothing about the page.

export type PageRequestState =
  | { status: 'idle' }
  | { status: 'ok'; areaName: string; email: string; notice: 'no' | 'yes' | 'failed' }
  | { status: 'error'; message: string };

const FAILURE = 'We couldn’t send it just then. It’s us, not you. Please try again.';

// These lines go into an email, so no web links and no line breaks.
const line = (message: string, max: number) =>
  z
    .string()
    .trim()
    .min(1, message)
    .max(max, message)
    .refine((v) => !/[\r\n<>]|:\/\/|www\./i.test(v), { message });

const schema = z.object({
  name: line('Please add your name.', 80),
  school: line('Please add your school or trust.', 120),
  role: line('Please add your role.', 80),
  email: z.string().trim().max(254).email('That email address doesn’t look quite right.'),
  area: z.string(),
  notice: z.boolean(),
});

export async function requestPageAction(
  route: string,
  _prev: PageRequestState,
  formData: FormData,
): Promise<PageRequestState> {
  const text = (key: string) => String(formData.get(key) ?? '');

  const parsed = schema.safeParse({
    name: text('name'),
    school: text('school'),
    role: text('role'),
    email: text('email'),
    area: text('area'),
    notice: text('notice') === 'yes',
  });
  if (!parsed.success) {
    return { status: 'error', message: parsed.error.issues[0]?.message ?? FAILURE };
  }
  const v = parsed.data;

  const area = readinessQuestionSet.domains.find((d) => d.id === v.area);
  if (!area) return { status: 'error', message: FAILURE };

  // Honeypot tripped: look like success, do nothing.
  if (text('website')) return { status: 'ok', areaName: area.name, email: v.email, notice: 'no' };

  // A whole staff room can share one address, so the limit per place is wide
  // and the limit per inbox is small.
  const ip = clientIp(headers());
  if (!rateLimit(`page:${ip}`, 60).ok || !rateLimit(`page-to:${v.email.toLowerCase()}`).ok) {
    return { status: 'error', message: 'That’s a few too many tries. Give it an hour.' };
  }

  // 1 · their page. If this fails nothing is stored.
  let pdf: string;
  try {
    pdf = await readFile(path.join(process.cwd(), 'public', nextStepPdf(area.id)), 'base64');
  } catch {
    console.error('[next step page] pdf missing', area.id);
    return { status: 'error', message: FAILURE };
  }
  const sent = await sendNextStepPage(v.email, v.name.split(/\s+/)[0]!, area.name, pdf);
  if (!sent.ok) {
    console.error('[next step page] email failed', sent.error);
    return { status: 'error', message: FAILURE };
  }

  // 2 · who asked. They have their page, so a failure here is ours to fix and
  // never theirs to see. Nothing personal goes in the log.
  const saved = await sendPageRequestToHubspot(v);
  if (!saved.ok) {
    const told = await sendPageRequestToNici({ ...v, areaName: area.name });
    if (!told.ok) console.error('[next step page] request lost', saved.error, told.error);
  }

  // 3 · notice, only if ticked.
  let notice: 'no' | 'yes' | 'failed' = 'no';
  if (v.notice) {
    const res = await subscribeToNotice(v.email, {
      wording: CONSENT_WORDING,
      source: consentSource(route),
      ip: ip || 'unknown',
    });
    notice = res.ok ? 'yes' : 'failed';
  }

  return { status: 'ok', areaName: area.name, email: v.email, notice };
}
