'use client';

// The worry deck: questions answered up front, one card at a time
// ("no rules" design system › WorryDeck). Chips pick a worry; the top card
// shows the question; tapping flips it to a big short answer and the detail.
// Previous / next arrows, dots, and a sideways swipe move through the deck.
// Used on /audit and /access.

import { useRef, useState, type CSSProperties } from 'react';
import { StickerLink, TapSticker } from './OfferBits';
import s from './offer.module.css';

export type Worry = {
  /** The chip label. */
  chip: string;
  /** The big answer on the back. */
  short: string;
  q: string;
  a: string;
};

const COLS: Array<[string, string]> = [
  ['#db7dcc', '#210a33'],
  ['#69d9d1', '#210a33'],
  ['#ffc203', '#210a33'],
  ['#210a33', '#fceddb'],
  ['#ff8a1c', '#210a33'],
];

export function WorryDeck({ id, items }: { id: string; items: Worry[] }) {
  const [qi, setQi] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const startX = useRef<number | null>(null);
  const n = items.length;
  const cur = items[qi];

  const go = (i: number) => {
    setQi((i + n) % n);
    setFlipped(false);
  };

  const [bg, fg] = flipped ? ['#fceddb', '#210a33'] : COLS[qi % 5];

  return (
    <div className={s.deckWrap}>
      <div className={s.chips} role="group" aria-label="Pick a worry">
        {items.map((w, i) => (
          <button
            key={w.chip}
            type="button"
            aria-pressed={qi === i}
            className={`${s.chip} ${qi === i ? s.chipOn : ''}`}
            onClick={() => go(i)}
          >
            {w.chip}
          </button>
        ))}
      </div>

      <div
        className={s.deck}
        onTouchStart={(e) => {
          startX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (startX.current === null) return;
          const dx = e.changedTouches[0].clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 50) go(dx < 0 ? qi + 1 : qi - 1);
        }}
      >
        <div aria-hidden="true" className={s.deckBack2} style={{ background: COLS[(qi + 2) % 5][0] }} />
        <div aria-hidden="true" className={s.deckBack1} style={{ background: COLS[(qi + 1) % 5][0] }} />
        <button
          type="button"
          id={`${id}-card`}
          aria-pressed={flipped}
          aria-live="polite"
          onClick={() => setFlipped(!flipped)}
          className={s.deckCard}
          style={{ background: bg, color: fg, transform: `rotate(${flipped ? '1.5deg' : '-1deg'})` } as CSSProperties}
        >
          <span className={s.deckTop}>
            <span className={s.deckLabel}>{flipped ? 'The answer' : 'You might be wondering'}</span>
            <span className={s.deckCount}>
              {qi + 1} / {n}
            </span>
          </span>
          {!flipped ? (
            <span className={s.deckQ}>{cur.q}</span>
          ) : (
            <span>
              <span className={s.deckShort}>{cur.short}</span>
              <span className={s.deckA}>{cur.a}</span>
            </span>
          )}
          <span className={s.deckFoot}>
            <span className={s.deckHint}>{flipped ? 'Tap to flip back' : 'Tap for the answer'}</span>
            <span aria-hidden="true" className={s.deckIcon}>
              {flipped ? '↺' : '?'}
            </span>
          </span>
        </button>
        {!flipped && <TapSticker style={{ top: -24, right: 12 }} />}
      </div>

      <div className={s.deckNav}>
        <button type="button" aria-label="Previous worry" className={s.deckPrev} onClick={() => go(qi - 1)}>
          ‹
        </button>
        <span className={s.dots} aria-hidden="true">
          {items.map((w, i) => (
            <span key={w.chip} className={`${s.dotPip} ${qi === i ? s.dotOn : ''}`} />
          ))}
        </span>
        <button type="button" aria-label="Next worry" className={s.deckNext} onClick={() => go(qi + 1)}>
          ›
        </button>
      </div>
      <div className={s.deckAsk}>
        <p>Still worried about something else?</p>
        <StickerLink href="mailto:nici@unbarrier.me" tone="ask">Ask Nici</StickerLink>
      </div>
    </div>
  );
}
