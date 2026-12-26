// The printable documents served as pdfs at stable urls. Each is built from a
// source html in docs/print/ by scripts/build-pdfs.sh (headless Chromium, no
// npm dependency) and committed under public/. If a document changes, rebuild
// the pdf and commit it; the url never changes, so nothing linked or printed
// needs updating.

/** The discovery day — what it is and why (mainstream). Linked from /audit. */
export const DISCOVERY_DAY_PDF = '/discovery-day.pdf';

/** The discovery day — what it is and why, written for SEND settings. Linked from /audit. */
export const DISCOVERY_DAY_SEND_PDF = '/discovery-day-send.pdf';

/** Planning your discovery day — for the person hosting us. Linked from /audit. */
export const DISCOVERY_DAY_PLANNER_PDF = '/discovery-day-planner.pdf';

/** The voice baseline — the three-page client-facing paper. */
export const VOICE_BASELINE_PDF = '/voice-baseline.pdf';

/** The seven "your next step" pages, one per readiness area: two A4 sides, the
 *  walk and the plan. Words and layout approved by Nici, 26 Dec 2026.
 *  Sources in docs/print/next-step/. Sent by email when someone asks
 *  for their page (app/readiness-check/page-request.ts), so not linked anywhere. */
export function nextStepPdf(area: string): string {
  return `/next-step/${area}.pdf`;
}
