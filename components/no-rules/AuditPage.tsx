'use client';

// /audit in the "no rules" style (December 2026), built from the board
// "audit page · phone" (design/no-rules/audit.dc.html). Phone first, desktop
// from 900px. The shape every offer page follows: see it, try it, take
// something free, book.
//
// Interactions: the five-link chain, the sample report (tap to flip pages),
// the worry deck. No confetti on this page.

import { useState } from 'react';
import Link from 'next/link';
import { BOOKING_URL } from '@/lib/booking';
import { PRICE_DISCOVERY_DAY } from '@/lib/pricing';
import { READINESS_CHECK_HREF } from '@/lib/readiness-check';
import { NrFooter, NrNav } from './Chrome';
import { QuoteSlot, VideoSlot } from './OfferBits';
import { AUDIT_STEPS, AUDIT_WORRIES, CHAIN, SAMPLE_BARS, SAMPLE_CHAIN, SAMPLE_CHANGES } from './offer-data';
import { WorryDeck } from './WorryDeck';
import h from './NoRulesHome.module.css';
import s from './offer.module.css';

const TILTS = ['-1deg', '1deg', '-0.5deg', '1deg', '-1deg'];
const PAGE_NAMES = ['the baseline', 'where it stopped', 'what to change first'];

export function AuditPage() {
  const [link, setLink] = useState(4);
  const [page, setPage] = useState(0);
  const cur = CHAIN[link];

  return (
    <div className={h.page}>
      {/* ── hero ─────────────────────────────────────────────────────── */}
      <header className={h.hero}>
        <NrNav sub="audit" subColor="#69d9d1" />
        <div className={h.wrap}>
          <div className={s.heroGrid}>
            <div className={s.heroText}>
              <p className={`${s.heroEyebrow} ${h.rise}`} style={{ color: '#db7dcc' }}>
                Step 2 · The Audit
              </p>
              <h1 className={`${s.h1} ${h.rise}`}>
                Where Did It <span className={s.markPink}>Stop</span> Reaching The Child?
              </h1>
              <p className={s.heroLede}>
                We watch a lesson, we ask seven questions of everyone in the chain, and we hand you a written picture
                of where the thing you bought stops reaching the child.
              </p>
              <div className={h.desktopOnly}>
<div className={s.heroCta}>
                <a href={BOOKING_URL} className={h.pillYellow}>
                  Book The Day <span className={h.pillArrowDark} aria-hidden="true">↗</span>
                </a>
              </div>
</div>
            </div>

            <div className={s.heroAside}>
              <div className={s.priceCard}>
                <p className={s.priceLabel}>The discovery day</p>
                <p className={s.priceBig}>{PRICE_DISCOVERY_DAY}</p>
                <p className={s.priceText}>One day in your school. A written baseline inside two weeks.</p>
                <span className={s.priceSticker} aria-hidden="true">
                  one<br />day
                </span>
              </div>
            </div>
          </div>
          <div className={h.phoneOnly}>
<div className={s.heroCta}>
            <a href={BOOKING_URL} className={h.pillYellow}>
              Book The Day <span className={h.pillArrowDark} aria-hidden="true">↗</span>
            </a>
          </div>
</div>
        </div>
      </header>

      {/* ── try it: the chain ────────────────────────────────────────── */}
      <section className={`${h.section} ${h.cream}`} aria-labelledby="chain-heading">
        <div className={`${h.wrap} ${s.split}`}>
          <div>
            <p className={`${h.eyebrow} ${s.headCenter}`}>Try It</p>
            <h2 id="chain-heading" className={`${h.h2} ${s.headCenter}`}>Tap The Chain.</h2>
            <p className={`${h.lede} ${s.headCenter}`}>
              Five links between the order form and the child. Find the weak one.
            </p>
            <ol className={s.chain} aria-label="The five links">
              {CHAIN.map((k, i) => (
                <li key={k.name}>
                  <button
                    type="button"
                    aria-pressed={link === i}
                    onClick={() => setLink(i)}
                    className={`${s.chainBtn} ${link === i ? s.chainOn : ''}`}
                    style={{ transform: `rotate(${TILTS[i]})` }}
                  >
                    <span className={s.chainNum} aria-hidden="true">0{i + 1}</span>
                    <span className={s.chainName}>{k.name}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <div className={s.breakCard} aria-live="polite">
            <p className={s.breakLabel} style={{ color: '#db7dcc' }}>Where it often breaks</p>
            <p className={s.breakLine}>{cur.breaks}</p>
            <p className={s.breakLabel} style={{ color: '#38ff99', marginTop: 20 }}>What we ask</p>
            <p className={s.breakAsk}>“{cur.ask}”</p>
          </div>
        </div>
      </section>

      {/* ── what happens ─────────────────────────────────────────────── */}
      <section className={`${h.section} ${h.yellow}`} aria-labelledby="day-heading">
        <div className={h.wrap}>
          <p className={`${h.eyebrow} ${h.centerText}`}>What Happens</p>
          <h2 id="day-heading" className={`${h.h2} ${h.centerText} ${h.h2Gap}`}>
            One Day. Five Voices. One Honest Picture.
          </h2>
          <ol className={s.steps}>
            {AUDIT_STEPS.map((st, i) => (
              <li key={st.num} className={`${s.step} ${s[`step_${st.tone}`]}`} style={{ transform: `rotate(${i % 2 ? 1 : -1}deg)` }}>
                <span className={s.stepNum} aria-hidden="true">{st.num}</span>
                <h3 className={s.stepTitle}>{st.title}</h3>
                <p className={s.stepText}>{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── see it: the sample report ────────────────────────────────── */}
      <section className={`${h.section} ${h.dark} ${h.grid}`} aria-labelledby="report-heading">
        <div className={`${h.wrap} ${s.split}`}>
          <div>
            <p className={`${h.eyebrow} ${h.eyebrowYellow} ${s.headCenter}`}>See It</p>
            <h2 id="report-heading" className={`${h.h2} ${s.headCenter}`}>The Receipts For Your Board.</h2>
            <p className={`${h.lede} ${s.headCenter} ${s.soft}`}>Sample pages. Sample data, not a real school.</p>
            <p className={`${s.reportHint} ${s.headCenter}`}>
              Tap the top page to flip through the sample. Page {page + 1} of 3: {PAGE_NAMES[page]}.
            </p>
          </div>
          <div className={s.report}>
            <div className={s.reportBackA} aria-hidden="true" />
            <div className={s.reportBackB} aria-hidden="true" />
            <button
              type="button"
              className={s.reportPage}
              onClick={() => setPage((page + 1) % 3)}
              aria-label={`Sample report, page ${page + 1} of 3. Tap for the next page.`}
            >
              {page === 0 && (
                <>
                  <span className={s.rpTitle}>Did it reach the child?</span>
                  <span className={s.rpMeta}>Sample school · baseline</span>
                  <span className={s.rpBars}>
                    {SAMPLE_BARS.map((b) => (
                      <span key={b.name} className={s.rpBar}>
                        <span className={s.rpBarHead}>
                          <span>{b.name}</span>
                          <span>{b.band}</span>
                        </span>
                        <span className={s.rpTrack}>
                          <span className={s.rpFill} style={{ width: b.w, background: b.c }} />
                        </span>
                      </span>
                    ))}
                  </span>
                  <span className={s.rpNext}>Three things to change first →</span>
                </>
              )}
              {page === 1 && (
                <>
                  <span className={s.rpTitle}>Where it stopped</span>
                  <span className={s.rpMeta}>Sample school · the chain</span>
                  <span className={s.rpRows}>
                    {SAMPLE_CHAIN.map((r) => (
                      <span key={r.name} className={s.rpRow}>
                        <span className={s.rpMark}>{r.mark}</span>
                        <span>
                          <span className={s.rpRowName}>{r.name}</span>
                          <span className={s.rpRowNote}>{r.note}</span>
                        </span>
                      </span>
                    ))}
                  </span>
                </>
              )}
              {page === 2 && (
                <>
                  <span className={s.rpTitle}>Three things to change first</span>
                  <span className={s.rpMeta}>Sample school · before you spend anything else</span>
                  <span className={s.rpRows}>
                    {SAMPLE_CHANGES.map((c, i) => (
                      <span key={c} className={s.rpRow}>
                        <span className={s.rpMark}>{i + 1}</span>
                        <span className={s.rpRowName}>{c}</span>
                      </span>
                    ))}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* ── before you ask: the worry deck ───────────────────────────── */}
      <section className={`${h.section} ${h.cream}`} aria-labelledby="worry-heading">
        <div className={`${h.wrap} ${h.center}`}>
          <p className={h.eyebrow}>Before You Ask</p>
          <h2 id="worry-heading" className={h.h2}>What&rsquo;s Worrying You?</h2>
          <p className={h.lede}>Pick a worry. Flip the card. Swipe to the next.</p>
          <WorryDeck id="audit-worry" items={AUDIT_WORRIES} />
        </div>

        {/* proof + video: placeholders until Nici has a consented quote and the film */}
        <div className={`${h.wrap} ${s.proof}`}>
          <QuoteSlot
            tone="pink"
            line="[A quote from a school, with written consent, goes here.]"
            by="[Name, role, school, if they agree]"
          />
          <VideoSlot caption="60 seconds: Nici on what the day looks like. Captioned." />
        </div>
      </section>

      {/* ── free + book ──────────────────────────────────────────────── */}
      <section className={`${h.cta} ${h.yellow}`} aria-labelledby="close-heading">
        <h2 id="close-heading" className={s.closeHeading}>Not Ready For A Day Yet?</h2>
        <p className={h.ctaLede}>Take the free readiness check first. Ten minutes, and it&rsquo;s yours to keep.</p>
        <div className={s.closeRow}>
          <Link href={READINESS_CHECK_HREF} className={h.pillDark}>
            Start Free <span className={h.pillArrowYellow} aria-hidden="true">↗</span>
          </Link>
          <a href={BOOKING_URL} className={s.textLink}>
            Or book the discovery day →
          </a>
        </div>
      </section>

      <NrFooter route="/audit" />
    </div>
  );
}
