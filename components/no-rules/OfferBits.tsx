// Small shared pieces for /audit and /access.
//
// QuoteSlot: a QuoteCard holding a bracketed slot until a real testimonial
// arrives (adults only, written consent, checked against the story bank).
// VideoSlot: where Nici's captioned 30–60 second film goes. Nothing plays
// yet, so it is a figure, not a button.

import s from './offer.module.css';

export function QuoteSlot({ tone, line, by }: { tone: 'pink' | 'teal'; line: string; by: string }) {
  return (
    <figure className={`${s.quoteCard} ${tone === 'pink' ? s.quotePink : s.quoteTeal}`}>
      <span className={s.quoteMark} aria-hidden="true">“</span>
      <blockquote className={s.quoteLine}>{line}</blockquote>
      <figcaption className={s.quoteBy}>{by}</figcaption>
    </figure>
  );
}

export function VideoSlot({ caption }: { caption: string }) {
  return (
    <figure className={s.video}>
      <span className={s.videoPlay} aria-hidden="true">▶</span>
      <figcaption className={s.videoCaption}>
        {caption} <span className={s.videoSoon}>Coming soon.</span>
      </figcaption>
    </figure>
  );
}
