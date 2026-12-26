'use client';

// /readiness-check in the "no rules" style (23 Dec 2026), the free first step
// before /audit and /access. Same chrome, grounds and buttons as those pages.
//
//   hero      dark: what it is, free, ten minutes
//   questions cream: nine cards, tap an answer chip on each
//   result    dark: one band word per area · what's already working · your
//             next step · copy as text. No numbers, no overall score.
//   take it   cream: three separate, unticked choices (see actions.ts)
//   close     yellow: the discovery day, with the pyramids standing on it
//
// The scoring, the questions and the anonymous store are unchanged from the
// September build; only the look, the words and the email step are new.

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { BOOKING_URL } from '@/lib/booking';
import { count } from '@/components/SiteCounts';
import { CONSENT_WORDING } from '@/lib/consent';
import { nextStepPdf } from '@/lib/documents';
import type { ScoreValue } from '@/lib/isp-audit/types';
import { SCALE, readinessQuestionSet } from '@/lib/readiness-check/questions';
import {
  BAND_WORDS,
  DONT_KNOW,
  ONE_SEAT_WIDE,
  START,
  bandWord,
  cap,
  computeResult,
  listNames,
  plainText,
  ratedScores,
  type Answers,
} from '@/lib/readiness-check/result';
import { SITE_FLAGS } from '@/lib/site-flags';
import { finishAction, type FinishState } from '@/app/readiness-check/actions';
import { NrFooter, NrNav } from './Chrome';
import h from './NoRulesHome.module.css';
import c from './check.module.css';
import { Arrow } from './Arrow';
import { StickerLink } from './OfferBits';

const SETTINGS = [
  ['primary', 'Primary'],
  ['secondary', 'Secondary'],
  ['special', 'Special'],
  ['alternative-provision', 'Alternative provision'],
  ['all-through', 'All-through'],
  ['independent', 'Independent'],
  ['international', 'International'],
  ['other', 'Something else'],
] as const;

const SIZES = [
  ['under-200', 'Under 200'],
  ['200-599', '200 to 599'],
  ['600-1199', '600 to 1,199'],
  ['1200-plus', '1,200 or more'],
] as const;

const ROLES = [
  ['teacher', 'Teacher'],
  ['senco-or-inclusion-lead', 'SENCO or inclusion lead'],
  ['senior-leader', 'Senior leader'],
  ['trust-or-group', 'Trust or group'],
  ['other', 'Something else'],
] as const;

const OPTIONS: ReadonlyArray<{ value: ScoreValue | typeof DONT_KNOW; label: string }> = [
  ...SCALE,
  { value: DONT_KNOW, label: 'I don’t know' },
];

const BORDERS = ['#db7dcc', '#69d9d1', '#ffc203', '#38ff99'];
const TILTS = ['-0.6deg', '0.6deg', '-0.4deg', '0.5deg'];
const BAND_TONE = ['#38ff99', '#69d9d1', '#ffc203'];

const initial: FinishState = { status: 'idle' };
const ROUTE = '/readiness-check';

export function CheckPage() {
  const [answers, setAnswers] = useState<Answers>({});
  const [shown, setShown] = useState(false);
  const [wantsEmail, setWantsEmail] = useState(false);
  const [notice, setNotice] = useState(false);
  const [research, setResearch] = useState(false);
  const [copied, setCopied] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const action = finishAction.bind(null, ROUTE);
  const [state, formAction] = useFormState(action, initial);

  const words = BAND_WORDS[SITE_FLAGS.bandWords];
  const questions = readinessQuestionSet.domains.flatMap((d) =>
    d.questions.map((q) => ({ ...q, area: d.name })),
  );
  const total = questions.length;
  const responded = Object.keys(answers).length;
  const result = useMemo(() => computeResult(answers), [answers]);
  const rated = useMemo(() => ratedScores(answers), [answers]);
  const emailOn = SITE_FLAGS.emailStep;
  const needsEmail = emailOn && (wantsEmail || notice);
  const anything = research || (emailOn && (wantsEmail || notice));
  const submitted = state.status === 'ok';

  // Counts only, no answers and no address (components/SiteCounts.tsx).
  useEffect(() => {
    if (state.status !== 'ok') return;
    if (state.emailed) count('Result emailed');
    if (state.subscribed) count('newsletter_signup');
  }, [state]);

  function show() {
    if (!shown) count('Check finished');
    setShown(true);
    requestAnimationFrame(() => {
      const el = resultRef.current;
      if (!el) return;
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      el.focus({ preventScroll: true });
    });
  }

  function copy() {
    count('Result copied');
    const text = plainText(answers, words);
    const done = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    };
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).then(done, done);
    } else done();
  }

  const progress =
    responded === 0
      ? `${total} questions. Answer one and you can see a result.`
      : responded === total
        ? `All ${total} answered.`
        : `${responded} of ${total} answered. Anything you skip is left out, not counted as nought.`;

  return (
    <div className={`${h.page} ${h.compact}`}>
      {/* ── hero ─────────────────────────────────────────────────────── */}
      <header className={h.hero}>
        <NrNav />
        <div className={`${h.wrap} ${c.heroInner}`}>
          <p className={`${c.eyebrow} ${h.rise}`}>Step 1 · The Readiness Check</p>
          <h1 className={`${c.h1} ${h.rise}`}>
            Where Are You <span className={c.markYellow}>Now</span>?
          </h1>
          <p className={c.heroLede}>
            Nine questions, ten minutes, free. One person&rsquo;s read on one day: what&rsquo;s already working, and
            your next step.
          </p>
          <ul className={c.facts} aria-label="About the check">
            <li>Free</li>
            <li>Ten minutes</li>
            <li>No email needed</li>
          </ul>
          <a href="#rc-questions" className={h.pillYellow}>
            Start The Check <span className={h.pillArrowDark} aria-hidden="true"><Arrow dir="down" /></span>
          </a>
        </div>
      </header>

      {/* ── the questions ────────────────────────────────────────────── */}
      <section className={`${h.section} ${h.cream}`} aria-labelledby="rc-questions">
        <div className={`${h.wrap} ${c.narrow}`}>
          <p className={`${h.eyebrow} ${h.centerText}`}>Try It</p>
          <h2 id="rc-questions" className={`${h.h2} ${h.centerText}`}>
            Rate It As It Is Today.
          </h2>
          <p className={`${h.lede} ${h.centerText}`}>
            Answer for one setting you know well. Not sure? Tap &ldquo;I don&rsquo;t know&rdquo;. That&rsquo;s a
            finding, not a nought. Skip anything you like.
          </p>

          <ol className={c.questions}>
            {questions.map((q, i) => (
              <li
                key={q.id}
                className={c.qCard}
                style={{ borderColor: BORDERS[i % 4], transform: `rotate(${TILTS[i % 4]})` }}
              >
                <fieldset className={c.fieldset}>
                  <legend className={c.legend}>
                    <span className={c.qTop}>
                      <span className={c.qNum}>{String(i + 1).padStart(2, '0')}</span>
                      <span className={c.qArea}>{q.area}</span>
                    </span>
                    <span className={c.prompt}>{q.prompt}</span>
                  </legend>
                  <div className={c.options}>
                    {OPTIONS.map((o) => {
                      const id = `${q.id}-${o.value}`;
                      const on = answers[q.id] === o.value;
                      return (
                        <label
                          key={id}
                          htmlFor={id}
                          className={`${c.option} ${on ? c.optionOn : ''} ${o.value === DONT_KNOW ? c.optionDk : ''}`}
                        >
                          <input
                            type="radio"
                            id={id}
                            name={q.id}
                            className={c.radio}
                            checked={on}
                            onChange={() => {
                              if (responded === 0) count('Check started');
                              setAnswers((p) => ({ ...p, [q.id]: o.value }));
                            }}
                          />
                          {o.label}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              </li>
            ))}
          </ol>

          {!shown && (
            <div className={c.showRow}>
              <button type="button" className={h.pillDark} onClick={show} disabled={responded === 0}>
                See My Result <span className={h.pillArrowYellow} aria-hidden="true"><Arrow dir="down" /></span>
              </button>
              <p className={c.progress} aria-live="polite">
                {progress}
              </p>
            </div>
          )}
        </div>
      </section>

      {shown && (
        <>
          {/* ── the result ───────────────────────────────────────────── */}
          <section className={`${h.section} ${h.dark}`} aria-labelledby="rc-result">
            <div className={`${h.wrap} ${c.narrow}`} ref={resultRef} tabIndex={-1}>
              <p className={`${h.eyebrow} ${h.centerText}`} style={{ color: '#ffc203' }}>
                Your Result
              </p>
              <h2 id="rc-result" className={`${h.h2} ${h.centerText}`}>
                Seven Areas. One Next Step.
              </h2>
              <p className={`${h.lede} ${h.centerText} ${c.caveat}`}>
                A ten-minute snapshot from one person on one day. It&rsquo;s a starting point, not a finding about
                your school.
              </p>

              <dl className={c.bands}>
                {result.per.map((d) => (
                  <div key={d.id} className={c.bandRow}>
                    <dt className={c.bandName}>{d.name}</dt>
                    <dd
                      className={c.bandPill}
                      style={d.band === null ? undefined : { background: BAND_TONE[d.band] }}
                      data-none={d.band === null ? 'true' : undefined}
                    >
                      {bandWord(d, words)}
                    </dd>
                  </div>
                ))}
              </dl>

              {result.strongest && (
                <p className={c.strong}>
                  Already working best: <strong>{result.strongest.name}</strong>. Start from there.
                </p>
              )}

              {result.weakest && (
                <div className={c.next}>
                  <p className={c.nextLabel}>Your next step · {result.weakest.name}</p>
                  <p className={c.nextLead}>{cap(START[result.weakest.id].lead)}</p>
                  <p className={c.nextText}>{cap(START[result.weakest.id].sentence)}</p>
                  {/* The page to take away (approved 24 Dec 2026). */}
                  <div className={c.page}>
                    <p className={c.pageText}>
                      <strong>One page to take with you.</strong> Tick what you have, walk your school, choose one
                      thing to do first.
                    </p>
                    <a
                      href={nextStepPdf(result.weakest.id)}
                      download={`${result.weakest.name} - your next step.pdf`}
                      className={h.pillDark}
                      aria-label={`Get the page: ${result.weakest.name}, a two-sided PDF`}
                    >
                      Get The Page <span className={h.pillArrowYellow} aria-hidden="true"><Arrow dir="down" /></span>
                    </a>
                  </div>
                </div>
              )}

              {result.unknown.length > 0 && (
                <p className={c.note}>
                  <strong>You couldn&rsquo;t say for {listNames(result.unknown)}.</strong> That&rsquo;s a finding, not
                  a gap: nobody in the room can tell yet. It&rsquo;s also the quickest thing here to find out.
                </p>
              )}

              <p className={c.note}>{ONE_SEAT_WIDE}</p>

              <div className={c.copyRow}>
                <button type="button" className={h.pillYellow} onClick={copy}>
                  {copied ? 'Copied ✓' : 'Copy As Text'}
                  {!copied && (
                    <span className={h.pillArrowDark} aria-hidden="true">
                      <Arrow />
                    </span>
                  )}
                </button>
                <p className={c.progressLight}>Plain sentences, no numbers. Paste it to whoever holds the budget.</p>
              </div>
            </div>
          </section>

          {/* ── take it with you ─────────────────────────────────────── */}
          <section className={`${h.section} ${h.cream} ${c.takeSection}`} aria-labelledby="rc-take">
            <div className={`${h.wrap} ${c.narrow}`}>
              {!submitted ? (
                <form action={formAction} className={c.form}>
                  <input type="hidden" name="scores" value={JSON.stringify(rated)} />
                  <input type="hidden" name="answers" value={JSON.stringify(answers)} />
                  <p aria-hidden="true" className={c.honeypot}>
                    <label htmlFor="rc-website">Leave this empty</label>
                    <input id="rc-website" name="website" tabIndex={-1} autoComplete="off" />
                  </p>

                  <p className={`${h.eyebrow} ${h.centerText}`}>Optional</p>
                  <h2 id="rc-take" className={`${h.h2} ${h.centerText}`}>
                    Take It With You.
                  </h2>
                  <p className={`${h.lede} ${h.centerText}`}>
                    Your result stays on screen whatever you tick. Each of these is its own choice.
                  </p>

                  <div className={c.choices}>
                    {emailOn && (
                      <div className={c.choice} style={{ borderColor: '#69d9d1' }}>
                        <label className={c.check} htmlFor="rc-want-email">
                          <input
                            type="checkbox"
                            id="rc-want-email"
                            name="wantsEmail"
                            value="yes"
                            className={c.box}
                            onChange={(e) => setWantsEmail(e.target.checked)}
                          />
                          <span>
                            <strong>Email me my result.</strong> We send it once. We don&rsquo;t keep your address.
                          </span>
                        </label>
                        <label className={c.check} htmlFor="rc-notice">
                          <input
                            type="checkbox"
                            id="rc-notice"
                            name="notice"
                            value="yes"
                            className={c.box}
                            onChange={(e) => setNotice(e.target.checked)}
                          />
                          {/* This label IS the consent record (lib/consent.ts). Do not reword it here. */}
                          <span>{CONSENT_WORDING}</span>
                        </label>
                        {needsEmail && (
                          <p className={c.field}>
                            <label htmlFor="rc-email" className={c.fieldLabel}>
                              Your email
                            </label>
                            <input
                              id="rc-email"
                              name="email"
                              type="email"
                              required
                              autoComplete="email"
                              className={c.input}
                            />
                          </p>
                        )}
                      </div>
                    )}

                    <div className={c.choice} style={{ borderColor: '#db7dcc' }}>
                      <label className={c.check} htmlFor="rc-research">
                        <input
                          type="checkbox"
                          id="rc-research"
                          name="research"
                          value="yes"
                          className={c.box}
                          onChange={(e) => setResearch(e.target.checked)}
                        />
                        <span>
                          <strong>Help build the picture.</strong> Add your answers to the sector data, anonymously.
                        </span>
                      </label>
                      {research && (
                        <div className={c.selects}>
                          <Select name="settingType" label="What kind of setting?" options={SETTINGS} />
                          <Select name="sizeBand" label="Roughly how many on roll?" options={SIZES} />
                          <Select name="respondentRole" label="And you are?" options={ROLES} />
                        </div>
                      )}
                      {/* Approved by Nici, 24 Dec 2026: people won't tick until
                          they know why. Closed until tapped. */}
                      <details className={c.why}>
                        <summary className={c.whySummary}>
                          Why are we asking? <i aria-hidden="true">+</i>
                        </summary>
                        <ol className={c.whyList}>
                          <li>Schools can count what they bought. It&rsquo;s much harder to know what reached the child.</li>
                          <li>
                            We think most schools are strong on provision, and need more help with belonging and trust.{' '}
                            <strong>We might be wrong.</strong>
                          </li>
                          <li>Your answers, next to everyone else&rsquo;s, help us find out what schools really need.</li>
                          <li>No school name, no email. It can&rsquo;t be traced back to you.</li>
                        </ol>
                        <p className={c.whyTalk}>
                          <StickerLink href="mailto:nici@unbarrier.me?subject=The%20readiness%20check%20data" tone="ask">
                            Talk to Nici
                          </StickerLink>
                        </p>
                      </details>
                      <p className={c.small}>
                        Stored, if you tick it: your answers, the setting type, the size band, your role and the date.
                        No school name, no email, nothing that could be traced back to you or to a learner.
                      </p>
                    </div>
                  </div>

                  <div className={c.showRow}>
                    <Submit enabled={anything} />
                    <p className={c.progress}>
                      {anything ? 'Nothing here changes the result above.' : 'Tick something, or just take the result with you.'}
                    </p>
                  </div>

                  {state.status === 'error' && (
                    <p className={c.error} role="alert">
                      {state.message}
                    </p>
                  )}
                </form>
              ) : (
                <div className={c.done} role="status">
                  <p className={`${h.eyebrow} ${h.centerText}`}>Done</p>
                  <h2 id="rc-take" className={`${h.h2} ${h.centerText}`}>
                    Thank You.
                  </h2>
                  <ul className={c.doneList}>
                    {state.emailed && <li>Your result is on its way to your inbox.</li>}
                    {state.subscribed && <li>Check your inbox to confirm notice.</li>}
                    {state.contributed && <li>Your answers are in the sector picture, anonymously.</li>}
                    <li>Your result is still above.</li>
                  </ul>
                </div>
              )}
              <Pyramids />
            </div>
          </section>
        </>
      )}

      {!shown && (
        <section className={`${h.cream} ${c.pyramidBand}`} aria-hidden="true">
          <Pyramids />
        </section>
      )}

      {/* ── close ────────────────────────────────────────────────────── */}
      <section className={`${h.cta} ${h.yellow}`} aria-labelledby="rc-close">
        <h2 id="rc-close" className={c.closeHeading}>
          {shown ? 'Ready For A Day With Us?' : 'Already Know What You Need?'}
        </h2>
        <p className={h.ctaLede}>
          We listen first. Then we hand you a written picture: what&rsquo;s already working, where you&rsquo;re
          heading, and your first next steps.
        </p>
        <div className={c.closeRow}>
          <Link href="/audit" className={h.pillDark}>
            See The Discovery Day <span className={h.pillArrowYellow} aria-hidden="true"><Arrow /></span>
          </Link>
          <StickerLink href={BOOKING_URL} tone="call">Book a call</StickerLink>
        </div>
      </section>

      <NrFooter route={ROUTE} photo={false} />
    </div>
  );
}

function Pyramids() {
  return (
    <Image
      src="/assets/home/pyramids.png"
      alt=""
      aria-hidden="true"
      width={900}
      height={306}
      className={c.pyramids}
    />
  );
}

function Select({
  name,
  label,
  options,
}: {
  name: string;
  label: string;
  options: ReadonlyArray<readonly [string, string]>;
}) {
  return (
    <p className={c.field}>
      <label htmlFor={`rc-${name}`} className={c.fieldLabel}>
        {label}
      </label>
      <select id={`rc-${name}`} name={name} className={c.input} defaultValue="">
        <option value="" disabled>
          Choose
        </option>
        {options.map(([value, text]) => (
          <option key={value} value={value}>
            {text}
          </option>
        ))}
      </select>
    </p>
  );
}

function Submit({ enabled }: { enabled: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={h.pillDark} disabled={pending || !enabled}>
      {pending ? 'Sending…' : 'Send'}
      <span className={h.pillArrowYellow} aria-hidden="true">
        <Arrow />
      </span>
    </button>
  );
}
