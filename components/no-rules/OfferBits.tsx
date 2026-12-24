// Small shared pieces for /audit and /access.
//
// QuoteSlot: a QuoteCard. Real words only, adults only, with written consent.
//   `draft` marks a quote whose permission email has not come back yet: it
//   shows a "draft, waiting on permission" tag, and it only renders at all
//   while SITE_FLAGS.draftQuotes is on (preview only, off before go-live).
// VideoSlot: where Nici's captioned film goes, with her photo as the still
//   until it is filmed. Nothing plays yet, so it is a figure, not a button.
// TapSticker: the yellow "tap ↗" sticker that sits on anything tappable,
//   in place of a separate instruction line (Nici, 20 Dec 2026).
// ListenPopout / GovernorsPopout: the two tap-open extras on /audit.
// TalkFirst: the "have a conversation first" card at the end of /audit.

import Image from 'next/image';
import type { ReactNode } from 'react';
import { SITE_FLAGS } from '@/lib/site-flags';
import s from './offer.module.css';
import { Arrow, Play } from './Arrow';

export function QuoteSlot({
  tone,
  line,
  by,
  draft = false,
}: {
  tone: 'pink' | 'teal';
  line: string;
  by: string;
  draft?: boolean;
}) {
  if (draft && !SITE_FLAGS.draftQuotes) return null;
  return (
    <figure className={`${s.quoteCard} ${tone === 'pink' ? s.quotePink : s.quoteTeal}`}>
      <span className={s.quoteMark} aria-hidden="true">“</span>
      <blockquote className={s.quoteLine}>{line}</blockquote>
      <figcaption className={s.quoteBy}>
        {by}
        {draft && <span className={s.draftTag}> · draft, waiting on permission</span>}
      </figcaption>
    </figure>
  );
}

export function VideoSlot({ caption }: { caption: string }) {
  return (
    <figure className={s.video}>
      <Image
        src="/assets/home/nici.jpg"
        alt=""
        aria-hidden="true"
        fill
        sizes="(min-width: 900px) 480px, 100vw"
        className={s.videoStill}
      />
      <span className={s.videoPlay} aria-hidden="true"><Play /></span>
      <figcaption className={s.videoCaption}>
        {caption} <span className={s.videoSoon}>Coming soon.</span>
      </figcaption>
    </figure>
  );
}

export function TapSticker({ style }: { style?: React.CSSProperties }) {
  return (
    <span className={s.tapme} aria-hidden="true" style={style}>
      tap <Arrow />
    </span>
  );
}

function Popout({ title, children, dark = false }: { title: string; children: ReactNode; dark?: boolean }) {
  return (
    <details className={`${s.pop} ${dark ? s.popOnDark : ''}`}>
      <summary className={s.popSummary}>
        {title} <i aria-hidden="true">+</i>
      </summary>
      {children}
    </details>
  );
}

/** Dual-coded: a symbol and a word for each way of listening. Our own
 *  drawings, not a symbol set (no Widgit). */
export function ListenPopout() {
  const ways = [
    {
      name: 'Speech',
      text: 'Talking it through, in a lesson or after it.',
      svg: (
        <>
          <rect x="6" y="8" width="36" height="24" rx="10" fill="#fff" stroke="#210a33" strokeWidth="3" />
          <path d="M16 32 L12 42 L24 32" fill="#fff" stroke="#210a33" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="17" cy="20" r="2.5" fill="#210a33" />
          <circle cx="24" cy="20" r="2.5" fill="#210a33" />
          <circle cx="31" cy="20" r="2.5" fill="#210a33" />
        </>
      ),
    },
    {
      name: 'Symbols',
      text: 'Picture cards to point at, choose or sort.',
      svg: (
        <>
          <rect x="5" y="5" width="17" height="17" rx="4" fill="#ffc203" stroke="#210a33" strokeWidth="3" />
          <rect x="26" y="5" width="17" height="17" rx="4" fill="#69d9d1" stroke="#210a33" strokeWidth="3" />
          <rect x="5" y="26" width="17" height="17" rx="4" fill="#db7dcc" stroke="#210a33" strokeWidth="3" />
          <rect x="26" y="26" width="17" height="17" rx="4" fill="#38ff99" stroke="#210a33" strokeWidth="3" />
          <circle cx="13.5" cy="13.5" r="3.5" fill="#210a33" />
          <path d="M30 13.5h9M34.5 9v9" stroke="#210a33" strokeWidth="3" strokeLinecap="round" />
          <path d="M9 38 L13.5 30 L18 38Z" fill="#210a33" />
          <path d="M29 35l4 4 7-8" fill="none" stroke="#210a33" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ),
    },
    {
      name: 'AAC',
      text: 'Communication aids: talkers, apps, boards.',
      svg: (
        <>
          <rect x="7" y="4" width="34" height="40" rx="6" fill="#fff" stroke="#210a33" strokeWidth="3" />
          <g fill="#69d9d1" stroke="#210a33" strokeWidth="2">
            <rect x="12" y="9" width="9" height="9" rx="2" />
            <rect x="27" y="9" width="9" height="9" rx="2" />
            <rect x="12" y="22" width="9" height="9" rx="2" />
            <rect x="27" y="22" width="9" height="9" rx="2" />
          </g>
          <path d="M18 37h12" stroke="#210a33" strokeWidth="3" strokeLinecap="round" />
        </>
      ),
    },
    {
      name: 'Watching',
      text: 'Observation: what we see them do, choose and avoid.',
      svg: (
        <>
          <path d="M4 24 C12 12 36 12 44 24 C36 36 12 36 4 24Z" fill="#fff" stroke="#210a33" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="24" cy="24" r="7" fill="#38ff99" stroke="#210a33" strokeWidth="3" />
          <circle cx="24" cy="24" r="2.5" fill="#210a33" />
        </>
      ),
    },
  ];
  return (
    <Popout title="How we listen to everyone">
      <p className={s.popLead}>Each person answers in the way they communicate.</p>
      <ul className={s.popGrid}>
        {ways.map((w) => (
          <li key={w.name} className={s.popWay}>
            <svg className={s.popSym} viewBox="0 0 48 48" aria-hidden="true">
              {w.svg}
            </svg>
            <span>
              <strong>{w.name}</strong>
              {w.text}
            </span>
          </li>
        ))}
      </ul>
    </Popout>
  );
}

export function GovernorsPopout() {
  return (
    <Popout title="Made for your governors">
      <ul className={s.popList}>
        {[
          'Backs up your decision and your budget.',
          'Says why, in writing.',
          'Everyone in the chain gets a say, so governors know what they’re signing off.',
        ].map((t) => (
          <li key={t}>
            <b aria-hidden="true">✓</b>
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </Popout>
  );
}

export function TalkFirst({ href }: { href: string }) {
  return (
    <div className={s.talkFirst}>
      <Image src="/assets/home/nici.jpg" alt="" aria-hidden="true" width={56} height={56} className={s.talkFace} />
      <div>
        <p className={s.talkTitle}>Thinking about the discovery day?</p>
        <p className={s.talkText}>Let’s have a conversation first, so the day fits what your school needs.</p>
        <a href={href} className={s.talkBtn}>
          Book A Call <span aria-hidden="true"><Arrow /></span>
        </a>
      </div>
    </div>
  );
}

// The small second link on every no-rules page (sticker style, chosen by Nici
// 24 Dec 2026). One colour per job, everywhere: pink = voice, teal = ask Nici,
// green = book a call. The big pills stay the main action.
const STICKER_TONE = {
  voice: s.sticker_voice,
  ask: s.sticker_ask,
  call: s.sticker_call,
} as const;

export function StickerLink({
  href,
  tone,
  children,
}: {
  href: string;
  tone: keyof typeof STICKER_TONE;
  children: ReactNode;
}) {
  return (
    <a href={href} className={`${s.sticker} ${STICKER_TONE[tone]}`}>
      {children} <span className={s.stickerArrow} aria-hidden="true"><Arrow /></span>
    </a>
  );
}

export function Pyramids() {
  return (
    <Image
      src="/assets/home/pyramids.png"
      alt=""
      aria-hidden="true"
      width={900}
      height={306}
      className={s.pyramidsStand}
    />
  );
}
