// Site-wide tweak flags — the open decisions from the 13 Sep 2026 design
// handover, each one a flag or a content field rather than a hard-coded pick.
//
// THE FIGURE RULE (Nici, 13 Sep 2026). The only shared live figure on the
// site is £500 — the discovery day (lib/pricing.ts PRICE_DISCOVERY_DAY). No
// other statistic or price appears on a public route unless a flag below
// says so. A count is not a figure ("nine questions", "26 years") and a
// payment term is not a price ("50% on order"); a statistic or a price is.
//
// THE /ACCESS OVERRIDE (handover "publish as built", 13 Sep 2026). The rule
// is lifted for /access only: the three figures in "the gap" (£900m ·
// 276,890 · not asked) and the two price tiers (advisory · partner) are
// public, so `showFigures` is on and `pricing` is 'two tiers'. Still held:
// the trust tier (from £18,000) and the retainer card — `pricing` stays off
// 'all tiers' and `retainerPublic` stays off. /faq keeps following the rule
// on its own flag (`faqQuotesEntryPrice`), so the override does not leak to
// a second route by accident.
//
// Every default below is the default the handover set, except where the
// figure rule overrides it. Nici decides the rest
// in Notion; when a decision lands, flip the value here (one line, one PR) and
// nothing else in the page has to change. Anything marked OPEN is not built —
// the flag exists so the code has a place to hang it, and it stays off.

export const SITE_FLAGS = {
  // ── home · /inclusion-strategy ────────────────────────────────────────
  /** The secondary ghost: on home the hero's (scrolls to the seven
   *  questions); on /inclusion-strategy the close's ("check your readiness
   *  first" — the sideways route, Nici's yes/no pending in Notion, "wobble
   *  2"). Default on, as the handover set it. */
  showGhostCta: true,

  // ── /access ───────────────────────────────────────────────────────────
  /** The three figures in "the gap" (c2): £900m · 276,890 · not asked, with
   *  their source lines. ON by the /access override (13 Sep 2026). */
  showFigures: true,
  /**
   * Which price tiers c5 shows.
   *   'two tiers'       advisory + partner — the /access override (13 Sep 2026)
   *   'all tiers'       adds the trust tier (from £18,000) — still held
   *   'in conversation' hides every price — the figure rule's default
   */
  pricing: 'two tiers' as 'two tiers' | 'all tiers' | 'in conversation',
  /** The retainer card + paragraph in c5b. Proposal-only until sold once. */
  retainerPublic: false,

  // ── /faq ──────────────────────────────────────────────────────────────
  /** Whether "what does it cost?" quotes the advisory price. The /access
   *  override is scoped to /access, so this stays OFF until ruled; it can
   *  only ever show a price /access already publishes. */
  faqQuotesEntryPrice: false,

  // ── /inclusion-strategy (parked) ──────────────────────────────────────
  /** Names principle 7, never declares eligibility. Default on. */
  showFundingLine: true,

  // ── /readiness-check ──────────────────────────────────────────────────
  /** The email step, rebuilt 23 Dec 2026 (Nici chose option 2): "email me my
   *  result" (sent once through Resend, the address not stored) and a
   *  separate, unticked notice opt-in. ON in the preview. Before go-live the
   *  privacy notice section for it needs Nici's sign-off, and noticeProvider
   *  below must point at the tool she chooses. */
  emailStep: true,
  /** Where the readiness check's notice tick sends people. ONE SWITCH.
   *  'mailerlite' is what the rest of the site uses today. 'hubspot' is not
   *  wired yet (it returns an error rather than pretending), so do not flip
   *  it until lib/notice-signup.ts has a HubSpot path. Decision open in
   *  Notion: "decide: MailerLite or HubSpot for notice". */
  noticeProvider: 'mailerlite' as 'mailerlite' | 'hubspot',
  /** The HubSpot form that next step page requests go to. Null until the form
   *  exists: until then each request is emailed to Nici instead
   *  (lib/hubspot.ts lists the fields it needs). */
  nextStepFormId: null as string | null,
  /** OPEN. The six-character share code. Not built. */
  shareCode: false,
  /** The band words on the result. 'strengths' since 23 Dec 2026: In place ·
   *  In progress · Next step, the same words as the /audit sample report. */
  bandWords: 'strengths' as 'strengths' | 'learner' | 'engine',

  // ── /audit · /access ──────────────────────────────────────────────────
  /** Quotes still waiting on the person's written permission (Laura Yew,
   *  Lisa Thomas, Rebecca Freedman, Dec 2026). ON in the preview so Nici can
   *  see them in place, with a "draft, waiting on permission" tag. MUST be
   *  off before go-live unless every draft has its consent on file. */
  draftQuotes: true,

  // ── /voice ────────────────────────────────────────────────────────────
  /** The internal review panel on the /voice prototype. Never public. */
  showPlan: false,
  // `voicePublic` is GONE (14 Sep 2026): the legal hold on the instrument
  // was lifted for good, so /voice is public — nav, footer, sitemap, indexed.
  // Do not bring the flag back; a lifted hold is not an open decision.

  // ── /inclusive-mainstream ──────────────────────────────────────────────────────────────
  // `kitPublic` is GONE (26 Oct 2026): Nici said take noindex off, so
  // /inclusive-mainstream is public — indexed, in the sitemap. Do not bring the
  // flag back; a lifted hold is not an open decision (same as /voice).

  // ── /hello ────────────────────────────────────────────────────────────
  /** "why your hands move" on the /hello shelf. Held for the blog. */
  handsMoveOnHello: false,
} as const;

export type SiteFlags = typeof SITE_FLAGS;
