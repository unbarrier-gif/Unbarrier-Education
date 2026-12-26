'use client';

import { useEffect } from 'react';

// WHAT PLAUSIBLE COUNTS, IN ONE PLACE (26 Dec 2026).
//
// Each count is a plain name and nothing else. Nici's Plausible plan (Starter)
// can't show extra details on a count, so anything she needs to tell apart has
// its own name. Every name must also be added once in Plausible, under
// site settings > goals, spelled exactly as here, or it won't show.
//
// NEVER ADD THE READINESS CHECK'S AREA, SCORES OR ANSWERS TO A NAME. The
// privacy page says "your answers stay in your browser". Which next step page
// a person takes IS their weakest area, so we count that a page was taken and
// not which one. The area picture comes only from people who tick "help build
// the picture" (lib/readiness-check/store.ts).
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
  if (typeof window !== 'undefined' && typeof window.plausible === 'function') {
    window.plausible(name);
  }
}

/** The count a link belongs to, from where it goes. Null = not counted. */
export function countForLink(href: string): CountName | null {
  if (/^mailto:nici@unbarrier\.me/i.test(href)) {
    return /subject=unbarrier\.voice/i.test(href) ? 'Ask about voice' : 'Email Nici';
  }
  const path = href.replace(/^https?:\/\/(www\.)?unbarrier\.me/i, '').split(/[?#]/)[0];
  if (path === '/book') return 'Book a call';
  if (/^\/next-step\/[a-z]+\.pdf$/.test(path)) return 'Next step page taken';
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
