'use client';

// /access in the "no rules" style (December 2026), built from the board
// "access page · phone" (design/no-rules/access.dc.html). Phone first,
// desktop from 900px. See it, try it, take something free, book.
//
// Interactions: walk through a partner year (four terms), the worry deck.
// Prices come from lib/pricing.ts. The trust tier stays unpriced
// ("scoped per trust"), as lib/pricing.ts and lib/site-flags.ts rule.

import Image from 'next/image';
import { useRef, useState } from 'react';
import { BOOKING_URL } from '@/lib/booking';
import { SITE_FLAGS } from '@/lib/site-flags';
import { NrFooter, NrNav } from './Chrome';
import { Pyramids, QuoteSlot, TapSticker, VideoSlot } from './OfferBits';
import { ACCESS_TIERS, ACCESS_WORRIES, JOURNEY, SEVEN_QUESTIONS_PAPER, TERMS, TRUST_CARDS } from './offer-data';
import { WorryDeck } from './WorryDeck';
import h from './NoRulesHome.module.css';
import s from './offer.module.css';
import { Arrow } from './Arrow';

export function AccessPage() {
  const [term, setTerm] = useState(0);
  const t = TERMS[term];
  // The Long View journey: stage and whose view.
  const [stage, setStage] = useState(0);
  const [learnerView, setLearnerView] = useState(false);
  const jx = useRef<number | null>(null);
  const J = JOURNEY[stage];
  const step = (d: number) => setStage((v) => (v + d + JOURNEY.length) % JOURNEY.length);

  return (
    <div className={`${h.page} ${h.compact}`}>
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
              <Image src="/assets/home/leap.png" alt="" aria-hidden="true" width={600} height={896} className={s.leapSmall} />
              <div className={h.desktopOnly}>
<div className={s.heroCta}>
                <a href={BOOKING_URL} className={h.pillYellow}>
                  Book A Call <span className={h.pillArrowDark} aria-hidden="true"><Arrow /></span>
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
              Book A Call <span className={h.pillArrowDark} aria-hidden="true"><Arrow /></span>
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
            {/* Approved 20 Dec 2026. */}
            <p className={s.efficacy}>
              We&rsquo;re small, so every hour we spend with you goes <strong>where it makes the most difference</strong>:
              for your teams, and for each person in them.
            </p>
            <div className={s.stickerWrap}>
            <TapSticker style={{ top: -26, right: 8 }} />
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
          <h2 id="path-heading" className={`${h.h2} ${h.centerText} ${h.h2Gap}`}>
            <span className={h.nowrap}>Not A One-Off.</span> <span className={h.nowrap}>A Path.</span>
          </h2>
          <p className={`${h.lede} ${h.centerText}`}>Training is a day. Confidence takes a term.</p>
          <div className={s.jv} role="group" aria-label="Whose view">
            <button type="button" className={s.jvBtn} aria-pressed={!learnerView} onClick={() => setLearnerView(false)}>
              Your school
            </button>
            <button type="button" className={s.jvBtn} aria-pressed={learnerView} onClick={() => setLearnerView(true)}>
              The learner
            </button>
          </div>
          <div className={s.stickerWrap}>
            <TapSticker style={{ top: -46, right: 0 }} />
            <div className={s.jt} role="group" aria-label="Stages">
              <span className={s.jtLine} aria-hidden="true" />
              <span className={s.jtFill} aria-hidden="true" style={{ width: `${stage * 25}%` }} />
              {JOURNEY.map((x, i) => (
                <button
                  key={x.when}
                  type="button"
                  className={s.jtBtn}
                  aria-pressed={i === stage}
                  onClick={() => setStage(i)}
                >
                  <span className={s.jtDot} style={i <= stage ? { background: x.c } : undefined} aria-hidden="true" />
                  {x.when}
                </button>
              ))}
            </div>
          </div>
          <div
            className={s.jc}
            aria-live="polite"
            style={{ background: J.c }}
            onTouchStart={(e) => {
              jx.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (jx.current === null) return;
              const dx = e.changedTouches[0].clientX - jx.current;
              jx.current = null;
              if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
            }}
          >
            <span className={s.jcTop}>
              <span>{learnerView ? 'The learner says' : 'In your school'}</span>
              <span>
                {stage + 1} / {JOURNEY.length}
              </span>
            </span>
            <p className={s.jcWhen}>{J.when}</p>
            <p className={s.jcText}>{learnerView ? `“${J.learner}”` : J.school}</p>
            <span className={s.jcNav}>
              {stage > 0 ? (
                <button type="button" className={s.jcPrev} aria-label="Previous stage" onClick={() => step(-1)}>
                  ‹
                </button>
              ) : (
                <span />
              )}
              <button type="button" className={s.jcNext} onClick={() => step(1)}>
                {stage === JOURNEY.length - 1 ? 'Back to week one' : `Next: ${JOURNEY[stage + 1].when} →`}
              </button>
            </span>
          </div>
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
                {i === 0 && SITE_FLAGS.draftQuotes && (
                  <p className={s.lisa}>
                    “The collaborative opportunities were a rare and valuable part of our professional journeys.”
                    <span className={s.lisaBy}>
                      Lisa Thomas, Transform Trust <span className={s.draftTag}>· draft, waiting on permission</span>
                    </span>
                  </p>
                )}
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
          <WorryDeck id="access-worry" items={ACCESS_WORRIES} />
        </div>

        {/* proof + video: placeholders until Nici has a consented quote and the film */}
        <div className={`${h.wrap} ${s.proof}`}>
          <QuoteSlot
            tone="teal"
            draft
            line="I can see that in partnership we are going to be able to raise staff enthusiasm, drive staff development and think wider about our use of the iPads. Exciting to have some new ideas and action-focused support."
            by="Rebecca Freedman, headteacher"
          />
          <VideoSlot caption="60 seconds: what classroom modelling looks like. Captioned, no children’s faces." />
        </div>
        <Pyramids />
      </section>

      {/* ── free + book ──────────────────────────────────────────────── */}
      <section className={`${h.cta} ${h.yellow}`} aria-labelledby="close-heading">
        <h2 id="close-heading" className={s.closeHeading}>Start With The Questions.</h2>
        <p className={h.ctaLede}>Take the seven questions into your next planning meeting. Free, and yours.</p>
        <div className={s.closeRow}>
          <a href={SEVEN_QUESTIONS_PAPER} className={h.pillDark}>
            Get The Seven Questions <span className={h.pillArrowYellow} aria-hidden="true"><Arrow /></span>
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
