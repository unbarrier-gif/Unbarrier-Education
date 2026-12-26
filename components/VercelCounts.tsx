'use client';

import { useEffect } from 'react';
import { Analytics } from '@vercel/analytics/next';
import { count, countable, linkSource } from '@/lib/count';

// Vercel's page visits. Everything after a ? is cut before it is sent, and the
// ISP assessment pages are left out (lib/count.ts). Live site only: the layout
// doesn't render this on previews.
export function VercelCounts() {
  useEffect(() => {
    const source = linkSource(window.location.search);
    if (source) count('Arrived by link', { source });
  }, []);

  return (
    <Analytics
      beforeSend={(event) => {
        const url = new URL(event.url);
        if (!countable(url.pathname)) return null;
        return { ...event, url: url.origin + url.pathname };
      }}
    />
  );
}
