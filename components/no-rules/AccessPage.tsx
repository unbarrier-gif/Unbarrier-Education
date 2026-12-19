'use client';

// /access in the "no rules" style (December 2026), built from the board
// "access page · phone" (design/no-rules/access.dc.html). Phone first,
// desktop from 900px. See it, try it, take something free, book.
//
// Interactions: walk through a partner year (four terms), the worry deck.
// Prices come from lib/pricing.ts. The trust tier stays unpriced
// ("scoped per trust"), as lib/pricing.ts and lib/site-flags.ts rule.

import { useState } from 'react';
import { BOOKING_URL } from '@/lib/booking';
import { NrFooter, NrNav } from './Chrome';
import { QuoteSlot, VideoSlot } from './OfferBits';
import { ACCESS_TIERS, ACCESS_WORRIES, PATH, SEVEN_QUESTIONS_PAPER, TERMS, TRUST_CARDS } from './offer-data';
import { WorryDeck } from './WorryDeck';
import h from './NoRulesHome.module.css';
import s from './offer.module.css';

export function AccessPage() {
  const [term, setTerm] = useState(0);
  const t = TERMS[term];

  return (
    <div className={h.page}>
      {/* ── hero ─────────────────────────────────────────────────────── */}
      <header className={h.hero}>
        <NrNav sub="access" subColor="#ff8a1c" />
        <div className={h.wrap}>
          <div className={s.heroGrid}>
            <div className={s.heroText}>
              <p className={`${s.heroEyebrow} ${h.rise}`} style={{ color: '#69d9d1' }}>
                Step 3 · The Partner Year
              </p>
              <h1 className={`${s.h1} ${h.rise}`}>
                A Year Of Change. <span className={s.markTeal}>Invoiced By Term.</span>
              </h1>
              <p className={s.heroLede}>
                We model it in your real lessons and coach your own leads, so the change stays after we leave.
              </p>
              <div className={h.desktopOnly}>
<div className={s.heroCta}>
                <a href={BOOKING_URL} className={h.pillYellow}>
                  Book A Call <span className={h.pillArrowDark} aria-hidden="true">↗</span>
                </a>
              </div>
</div>
            </div>

            <div className={s.heroAside}>
              <ul className={s.tiers} aria-label="Two ways to work with us">
                {ACCESS_TIERS.map((tier, i) => (
                  <li
                    key={tier.name}
                    className={`${s.tier} ${tier.tone === 'teal' ? s.tierTeal : ''}`}
                    style={{ transform: `rotate(${i ? 3 : -3}deg)` }}
                  >
                    <p className={s.tierName}>{tier.name}</p>
                    <p className={s.tierPrice}>{tier.price}</p>
                    <p className={s.tierTerm}>{tier.term}</p>
                    {'sticker' in tier && <span className={s.tierSticker}>{tier.sticker}</span>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className={h.phoneOnly}>
<div className={s.heroCta}>
            <a href={BOOKING_URL} className={h.pillYellow}>
              Book A Call <span className={h.pillArrowDark} aria-hidden="true">↗</span>
            </a>
          </div>
</div>
        </div>
      </header>

      {/* ── try it: a partner year ───────────────────────────────────── */}
      <section className={`${h.section} ${h.cream}`} aria-labelledby="year-heading">
        <div className={`${h.wrap} ${s.split}`}>
          <div>
            <p className={`${h.eyebrow} ${s.headCenter}`}>Try It</p>
            <h2 id="year-heading" className={`${h.h2} ${s.headCenter}`}>Walk Through A Partner Year.</h2>
            <p className={`${h.lede} ${s.headCenter}`}>Tap a term. Watch the staff room change.</p>
            <div role="group" aria-label="Terms" className={`${h.switchTrack} ${s.termTrack}`}>
              {TERMS.map((x, i) => (
                <button
                  key={x.name}
                  type="button"
                  aria-pressed={term === i}
                  className={`${h.switchBtn} ${term === i ? h.switchOn : ''}`}
                  onClick={() => setTerm(i)}
                >
                  {x.name}
                </button>
              ))}
            </div>
          </div>
          <div className={s.termCard} aria-live="polite">
            <p className={s.termWhen}>{t.when}</p>
            <p className={s.termTitle}>{t.title}</p>
            <ul className={s.termItems}>
              {t.items.map((it) => (
                <li key={it}>
                  <span className={s.tick} aria-hidden="true">✓</span>
                  <span>{it}</span>
                </li>
              ))}
            </ul>
            <div className={s.staffRoom}>
              <p className={s.termWhen}>The staff room says</p>
              <p className={s.staffLine}>
                <span className={s.levelChip} style={{ background: t.color }}>{t.level}</span>
                <span className={s.staffQuote}>“{t.quote}”</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── the long view ────────────────────────────────────────────── */}
      <section className={`${h.section} ${h.dark} ${h.grid}`} aria-labelledby="path-heading">
        <div className={h.wrap}>
          <p className={`${h.eyebrow} ${h.eyebrowYellow} ${h.centerText}`}>The Long View</p>
          <h2 id="path-heading" className={`${h.h2} ${h.centerText} ${h.h2Gap}`}>Not A One-Off. A Path.</h2>
          <ol className={s.path}>
            {PATH.map((p) => (
              <li key={p.when} className={s.pathStep}>
                <span className={s.pathDot} style={{ background: p.c }} aria-hidden="true" />
                <p className={s.pathWhen} style={{ color: p.c }}>{p.when}</p>
                <p className={s.pathText}>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── trusts + international ───────────────────────────────────── */}
      <section className={`${h.section} ${h.yellow}`} aria-labelledby="trust-heading">
        <div className={h.wrap}>
          <p className={`${h.eyebrow} ${h.centerText}`}>Bigger Than One School?</p>
          <h2 id="trust-heading" className={`${h.h2} ${h.centerText} ${h.h2Gap}`}>Trusts And International Groups.</h2>
          <ul className={s.trusts}>
            {TRUST_CARDS.map((c, i) => (
              <li
                key={c.title}
                className={`${s.step} ${c.tone === 'dark' ? s.step_dark : s.step_cream}`}
                style={{ transform: `rotate(${i ? 1 : -1}deg)` }}
              >
                <h3 className={s.stepTitle}>{c.title}</h3>
                <p className={s.stepText}>{c.text}</p>
              </li>
            ))}
          </ul>
          <p className={s.trustLine}>Scoped per trust or group. Talk to us.</p>
        </div>
      </section>

      {/* ── before you ask: the worry deck ───────────────────────────── */}
      <section className={`${h.section} ${h.cream}`} aria-labelledby="worry-heading">
        <div className={`${h.wrap} ${h.center}`}>
          <p className={h.eyebrow}>Before You Ask</p>
          <h2 id="worry-heading" className={h.h2}>What&rsquo;s Worrying You?</h2>
          <p className={h.lede}>Pick a worry. Flip the card. Swipe to the next.</p>
          <WorryDeck id="access-worry" items={ACCESS_WORRIES} />
        </div>

        {/* proof + video: placeholders until Nici has a consented quote and the film */}
        <div className={`${h.wrap} ${s.proof}`}>
          <QuoteSlot
            tone="teal"
            line="[A partner school’s words, from the end-of-year reflection, with written consent.]"
            by="[Name, role, school, if they agree]"
          />
          <VideoSlot caption="60 seconds: what classroom modelling looks like. Captioned, no children’s faces." />
        </div>
      </section>

      {/* ── free + book ──────────────────────────────────────────────── */}
      <section className={`${h.cta} ${h.yellow}`} aria-labelledby="close-heading">
        <h2 id="close-heading" className={s.closeHeading}>Start With The Questions.</h2>
        <p className={h.ctaLede}>Take the seven questions into your next planning meeting. Free, and yours.</p>
        <div className={s.closeRow}>
          <a href={SEVEN_QUESTIONS_PAPER} className={h.pillDark}>
            Get The Seven Questions <span className={h.pillArrowYellow} aria-hidden="true">↗</span>
          </a>
          <a href={BOOKING_URL} className={s.textLink}>
            Or book a call about a partner year →
          </a>
        </div>
      </section>

      <NrFooter route="/access" />
    </div>
  );
}
