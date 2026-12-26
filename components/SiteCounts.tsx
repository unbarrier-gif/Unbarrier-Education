'use client';

import { useEffect } from 'react';
import { count as send } from '@/lib/count';

// WHAT GETS COUNTED, IN ONE PLACE (26 Dec 2026).
//
// Each count is a plain name and nothing else (sent by lib/count.ts). They show
// up in Vercel by themselves. Plausible needs each name added once under site
// settings > goals, spelled exactly as here.
//
// NEVER ADD THE READINESS CHECK'S AREA, SCORES OR ANSWERS TO A NAME. The
// privacy page says "your answers stay in your browser". Which next step page
// a person takes IS their weakest area, so we count that a page was taken and
// not which one. Who asked, and for which page, is in HubSpot, where the person
// was told it would be (components/no-rules/PageRequest.tsx).
export type CountName =
  | 'Book a call'
  | 'Ask about voice'
  | 'Email Nici'
  | 'Paper downloaded'
  | 'Next step page taken'
  | 'Check started'
  | 'Check finished'
  | 'Result copied'
  | 'Result emailed'
  | 'newsletter_signup';

export function count(name: CountName) {
  send(name);
}

/** The count a link belongs to, from where it goes. Null = not counted. */
export function countForLink(href: string): CountName | null {
  if (/^mailto:nici@unbarrier\.me/i.test(href)) {
    return /subject=unbarrier\.voice/i.test(href) ? 'Ask about voice' : 'Email Nici';
  }
  const path = href.replace(/^https?:\/\/(www\.)?unbarrier\.me/i, '').split(/[?#]/)[0];
  if (path === '/book') return 'Book a call';
  // The seven questions paper is a page to print, not a pdf.
  if (path === '/the-takeaway.html' || /^\/[^/].*\.pdf$/.test(path)) return 'Paper downloaded';
  return null;
}

/** Listens once for the whole site, so a new button is counted without any
 *  extra work. It never stops or delays a click. */
export function SiteCounts() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.type === 'auxclick' && event.button !== 1) return;
      const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
      const name = link && countForLink(link.getAttribute('href') ?? '');
      if (name) count(name);
    }
    document.addEventListener('click', onClick);
    document.addEventListener('auxclick', onClick);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('auxclick', onClick);
    };
  }, []);
  return null;
}
