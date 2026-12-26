'use client';

// /audit in the "no rules" style (December 2026), built from the board
// "audit page · phone" (design/no-rules/audit.dc.html). Phone first, desktop
// from 900px. The shape every offer page follows: see it, try it, take
// something free, book.
//
// Interactions: the five-link chain, the sample report (a deck of four cards:
// tap or swipe the top one, or tap a card behind to jump to it),
// the worry deck. No confetti on this page.

import Image from 'next/image';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { BOOKING_URL } from '@/lib/booking';
import { PRICE_DISCOVERY_DAY } from '@/lib/pricing';
import { READINESS_CHECK_HREF } from '@/lib/readiness-check';
import { NrFooter, NrNav } from './Chrome';
import { GovernorsPopout, ListenPopout, Pyramids, QuoteSlot, StickerLink, TalkFirst, TapSticker, VideoSlot } from './OfferBits';
import { AUDIT_STEPS, AUDIT_WORRIES, CHAIN, REPORT_CARDS } from './offer-data';
import { WorryDeck } from './WorryDeck';
import h from './NoRulesHome.module.css';
import s from './offer.module.css';
import { Arrow } from './Arrow';

const TILTS = ['-1deg', '1deg', '-0.5deg', '1deg', '-1deg'];

export function AuditPage() {
  const [link, setLink] = useState(4);
  const [page, setPage] = useState(0);
  const [leaving, setLeaving] = useState<0 | 1 | -1>(0);
  const startX = useRef<number | null>(null);
  const swipedAt = useRef(0);
  const n = REPORT_CARDS.length;

  // Deal the top card away, then bring the next one in. Instant under
  // reduced motion.
  const deal = (steps: number) => {
    if (leaving) return;
    const reduce =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setPage((p) => (p + steps + n) % n);
      return;
    }
    setLeaving(steps > 0 ? 1 : -1);
    window.setTimeout(() => {
      setPage((p) => (p + steps + n) % n);
      setLeaving(0);
    }, 280);
  };
  const cur = CHAIN[link];

  return (
    <div className={`${h.page} ${h.compact}`}>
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
                We listen first. Then we hand you a written picture: what’s already working, where you’re heading,
                and your first next steps.
              </p>
              <div className={h.desktopOnly}>
<div className={s.heroCta}>
                <a href={BOOKING_URL} className={h.pillYellow}>
                  Book The Day <span className={h.pillArrowDark} aria-hidden="true"><Arrow /></span>
                </a>
              </div>
</div>
            </div>

            <div className={s.heroAside}>
              <div className={s.priceCard}>
                <p className={s.priceLabel}>The discovery day</p>
                <p className={s.priceBig}>{PRICE_DISCOVERY_DAY}</p>
                <p className={s.priceText}>One day in your school or setting. A written baseline inside two weeks.</p>
                <Image src="/assets/home/wrench.png" alt="" aria-hidden="true" width={320} height={186} className={s.wrench} />
                <span className={s.priceSticker} aria-hidden="true">
                  one<br />day
                </span>
              </div>
            </div>
          </div>
          <div className={h.phoneOnly}>
<div className={s.heroCta}>
            <a href={BOOKING_URL} className={h.pillYellow}>
              Book The Day <span className={h.pillArrowDark} aria-hidden="true"><Arrow /></span>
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
            <div className={s.stickerWrap}>
            <TapSticker />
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
          </div>
          <div className={s.breakCard} aria-live="polite">
            <p className={s.breakLabel} style={{ color: '#db7dcc' }}>Where it often breaks</p>
            <p className={s.breakLine}>{cur.breaks}</p>
            <p className={s.breakLabel} style={{ color: '#38ff99', marginTop: 20 }}>What we ask</p>
            <p className={s.breakAsk}>“{cur.ask}”</p>
            {cur.note && <p className={s.breakNote}>{cur.note}</p>}
          </div>
        </div>
      </section>

      {/* ── what happens ─────────────────────────────────────────────── */}
      <section className={`${h.section} ${h.yellow}`} aria-labelledby="day-heading">
        <div className={h.wrap}>
          <p className={`${h.eyebrow} ${h.centerText}`}>What Happens</p>
          <h2 id="day-heading" className={`${h.h2} ${h.centerText} ${h.h2Gap}`}>
            One Day. Everyone Around The Child. One Honest Picture.
          </h2>
          <ol className={s.steps}>
            {AUDIT_STEPS.map((st, i) => (
              <li key={st.num} className={`${s.step} ${s[`step_${st.tone}`]}`} style={{ transform: `rotate(${i % 2 ? 1 : -1}deg)` }}>
                <span className={s.stepNum} aria-hidden="true">{st.num}</span>
                <h3 className={s.stepTitle}>{st.title}</h3>
                <p className={s.stepText}>{st.text}</p>
                {st.ask && <p className={s.stepAsk}>{st.ask}</p>}
                {st.extra && <p className={s.stepExtra}>{st.extra}</p>}
                {st.num === '02' && <ListenPopout />}
                {st.num === '03' && <GovernorsPopout />}
              </li>
            ))}
          </ol>
          {/* Voice as an add-on (approved 23 Dec 2026). Not sold yet: an
              invitation to talk, so no price and no buy link. The three things voice
              adds are Nici's, 26 Dec 2026: the audit alone can't promise them. */}
          <div className={s.voiceCard}>
            <h3 className={s.stepTitle}>Want the learners’ own view too? Add voice.</h3>
            <p className={s.stepText}>With voice, you’d also find out:</p>
            <ul className={s.voiceList}>
              <li>what reached the child</li>
              <li>what didn’t</li>
              <li>the three things to change before you spend on anything else</li>
            </ul>
            <p className={s.stepText}>
              We ask in the way each learner communicates: speech, writing, symbols, AAC, pointing or watching. We’re
              still building unbarrier.voice, so you can help shape it.
            </p>
            <p className={s.stickerRow}>
              <StickerLink href="mailto:nici@unbarrier.me?subject=unbarrier.voice" tone="voice">
                Talk to Nici about voice
              </StickerLink>
            </p>
          </div>
        </div>
      </section>

      {/* ── see it: the sample report ────────────────────────────────── */}
      <section className={`${h.section} ${h.dark} ${h.grid}`} aria-labelledby="report-heading">
        <div className={`${h.wrap} ${s.split}`}>
          <div>
            <p className={`${h.eyebrow} ${h.eyebrowYellow} ${s.headCenter}`}>See It</p>
            <h2 id="report-heading" className={`${h.h2} ${s.headCenter}`}>The Receipts For Your Board.</h2>
            <p className={`${h.lede} ${s.headCenter} ${s.soft}`}>Sample pages. Sample data, not a real school.</p>
          </div>
          <div className={s.report}>
            <TapSticker style={{ top: -28, right: 14 }} />
            {/* The card just behind the top one (offset 1) is drawn last, so it
                sits on top of the far one and is always the next to come forward. */}
            {[2, 1].map((offset) => {
              const c = REPORT_CARDS[(page + offset) % n];
              return (
                <button
                  key={offset}
                  type="button"
                  className={offset === 1 ? s.reportBackB : s.reportBackA}
                  style={{ borderColor: c.ground }}
                  onClick={() => deal(offset)}
                  aria-label={`Jump to ${c.short}`}
                >
                  <span className={s.backLabel}>{c.short}</span>
                </button>
              );
            })}
            <button
              type="button"
              className={`${s.reportPage} ${leaving === 1 ? s.dealLeft : leaving === -1 ? s.dealRight : ''}`}
              style={{ borderColor: REPORT_CARDS[page].ground }}
              onClick={() => {
                if (Date.now() - swipedAt.current < 500) return;
                deal(1);
              }}
              onTouchStart={(e) => {
                startX.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (startX.current === null) return;
                const dx = e.changedTouches[0].clientX - startX.current;
                startX.current = null;
                if (Math.abs(dx) > 40) {
                  swipedAt.current = Date.now();
                  deal(dx < 0 ? 1 : -1);
                }
              }}
              aria-label={`Sample report, card ${page + 1} of ${n}: ${REPORT_CARDS[page].title}. Tap for the next card.`}
            >
              <span className={s.rcTop}>
                <span>{REPORT_CARDS[page].eyebrow}</span>
                <span>
                  {page + 1} / {n}
                </span>
              </span>
              <span className={s.rcTitle}>{REPORT_CARDS[page].title}</span>
              <span className={s.rcRows}>
                {REPORT_CARDS[page].rows.map((r, i) => (
                  <span key={r.label} className={s.rcRow}>
                    {REPORT_CARDS[page].numbered && <span className={s.rcNum}>{i + 1}</span>}
                    <span className={s.rcLabel}>{r.label}</span>
                    {r.band && <span className={s.rcPill}>{r.band}</span>}
                  </span>
                ))}
              </span>
              {REPORT_CARDS[page].foot && <span className={s.rcFoot}>{REPORT_CARDS[page].foot}</span>}
            </button>
          </div>
        </div>
      </section>

      {/* ── before you ask: the worry deck ───────────────────────────── */}
      <section className={`${h.section} ${h.cream}`} aria-labelledby="worry-heading">
        <div className={`${h.wrap} ${h.center}`}>
          <p className={h.eyebrow}>Before You Ask</p>
          <h2 id="worry-heading" className={h.h2}>What&rsquo;s Worrying You?</h2>
          <WorryDeck id="audit-worry" items={AUDIT_WORRIES} />
        </div>

        {/* proof + video: placeholders until Nici has a consented quote and the film */}
        <div className={`${h.wrap} ${s.proof}`}>
          <QuoteSlot
            tone="pink"
            draft
            line="A turning point for me in realising the extensive impact of my work on school culture and digital strategy."
            by="Laura Yew, digital lead, Robert Shaw Primary and Nursery School, Transform Trust"
          />
          <VideoSlot caption="60 seconds: Nici on what the day looks like. Captioned." />
        </div>
        <Pyramids />
      </section>

      {/* ── free + book ──────────────────────────────────────────────── */}
      <section className={`${h.cta} ${h.yellow}`} aria-labelledby="close-heading">
        <h2 id="close-heading" className={s.closeHeading}>Not Ready For A Day Yet?</h2>
        <p className={h.ctaLede}>Take the free readiness check first. Ten minutes, and it&rsquo;s yours to keep.</p>
        <div className={s.closeRow}>
          <Link href={READINESS_CHECK_HREF} className={h.pillDark}>
            Start Free <span className={h.pillArrowYellow} aria-hidden="true"><Arrow /></span>
          </Link>
        </div>
        <TalkFirst href={BOOKING_URL} />
      </section>

      <NrFooter route="/audit" />
    </div>
  );
}
