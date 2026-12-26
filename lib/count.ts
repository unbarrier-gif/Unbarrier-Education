import { track } from '@vercel/analytics';

// ONE PLACE THAT SENDS A COUNT (26 Dec 2026).
//
// Every button count on the site goes through here, to Vercel Web Analytics
// and, while it is still running, to Plausible. To retire Plausible: remove
// the two window.plausible lines below, the two script tags in app/layout.tsx
// and its three mentions in the privacy pages.
//
// NEVER SEND the readiness check's answers, scores or area, or anything a
// person typed. The privacy page says counts are "never by whom".

export function count(name: string, detail?: Record<string, string>) {
  if (typeof window === 'undefined') return;
  if (typeof window.plausible === 'function') {
    window.plausible(name, detail ? { props: detail } : undefined);
  }
  if (!countable(window.location.pathname)) return;
  // Vercel's script may not be ready yet. This holds the count until it is.
  if (!window.va) {
    window.va = (...params) => {
      (window.vaq = window.vaq || []).push(params);
    };
  }
  track(name, detail);
}

/** The ISP assessment has its own privacy notice, which doesn't name Vercel
 *  for counting, so nothing under it is sent there. */
export function countable(pathname: string): boolean {
  return !/^\/isp-audit(\/|$)/.test(pathname);
}

/**
 * The name on the link someone arrived by, e.g. ?utm_source=bloom or
 * ?from=bloom. This is how a sponsor's link is told apart. It is read from the
 * address and never stored on the person's device, so it only covers the page
 * they landed on. Cleaned, so a link can't be used to send anything else.
 */
export function linkSource(search: string): string | null {
  const q = new URLSearchParams(search);
  const value = (q.get('utm_source') ?? q.get('from') ?? '').trim().toLowerCase();
  return /^[a-z0-9][a-z0-9-]{0,39}$/.test(value) ? value : null;
}
