'use client';

// /blog in the "no rules" style (approved by Nici, 24 Dec 2026: "very simple
// and easy"). Chips pick a shape, cards link to the posts. No pictures: the
// title, one line, and how long it takes. Post titles keep the casing they
// have in Notion. The five shapes come from lib/blog-shapes.

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { cardLine, formatPostDate } from '@/lib/blog-format';
import { SHAPES, SHAPE_KEYS, type Shape } from '@/lib/blog-shapes';
import type { Post } from '@/lib/notion';
import { READINESS_CHECK_HREF } from '@/lib/readiness-check';
import { Arrow } from './Arrow';
import { NrFooter, NrNav } from './Chrome';
import h from './NoRulesHome.module.css';
import s from './offer.module.css';
import b from './blog.module.css';

const TONES: Record<Shape, string> = {
  'out-loud': '#38ff99',
  'reality-check': '#ff8a1c',
  honestly: '#db7dcc',
  stories: '#69d9d1',
  invitations: '#ffc203',
};

const FIRST = 6;

export function BlogPage({ posts }: { posts: Post[] }) {
  const [shape, setShape] = useState<Shape | 'all'>('all');
  const [all, setAll] = useState(false);

  const list = useMemo(() => (shape === 'all' ? posts : posts.filter((p) => p.shape === shape)), [posts, shape]);
  const cut = shape === 'all' && !all && list.length > FIRST;
  const visible = cut ? list.slice(0, FIRST) : list;

  const status =
    posts.length === 0
      ? 'First posts coming soon.'
      : list.length === 0
        ? 'Nothing in this shape yet. One’s on the way.'
        : cut
          ? `The ${FIRST} newest of ${posts.length}`
          : shape === 'all'
            ? `All ${list.length}, newest first`
            : `${list.length} in ${SHAPES[shape].name}`;

  const pick = (next: Shape | 'all') => {
    setShape(next);
    setAll(false);
  };

  return (
    <div className={`${h.page} ${h.compact}`}>
      <header className={h.hero}>
        <NrNav sub="blog" subColor="#db7dcc" />
        <div className={h.wrap}>
          <p className={`${s.heroEyebrow} ${h.rise}`} style={{ color: '#db7dcc' }}>The Blog</p>
          <h1 className={`${s.h1} ${b.h1} ${h.rise}`}>
            Said Out Loud, Then <span className={`${s.markPink} ${h.nowrap}`}>Typed Down</span>.
          </h1>
          <p className={s.heroLede}>
            You bought it. Nobody checked it reached the child. These are the notes from finding out why.
          </p>
        </div>
      </header>

      <section className={`${h.section} ${h.cream}`} aria-labelledby="everything">
        <div className={h.wrap}>
          <h2 id="everything" className={h.h2}>Pick A Shape. Or Read The Newest.</h2>
          <div className={b.chips} role="group" aria-label="Filter by shape">
            <button type="button" className={b.chip} aria-pressed={shape === 'all'} onClick={() => pick('all')}>
              everything
            </button>
            {SHAPE_KEYS.map((k) => (
              <button key={k} type="button" className={b.chip} aria-pressed={shape === k} onClick={() => pick(k)}>
                {SHAPES[k].name}
              </button>
            ))}
          </div>
          <p className={b.status} aria-live="polite">{status}</p>

          <ul className={b.posts}>
            {visible.map((p, i) => {
              const line = cardLine(p);
              const meta = [
                p.readingMin != null ? `${p.readingMin} min read` : null,
                p.date ? formatPostDate(p.date) : null,
              ]
                .filter(Boolean)
                .join(' · ');
              return (
                <li
                  key={p.slug}
                  className={b.post}
                  style={{ background: TONES[p.shape], transform: `rotate(${i % 2 ? 0.8 : -0.8}deg)` }}
                >
                  <p className={b.shape}>{SHAPES[p.shape].name}</p>
                  <h3 className={b.title}>
                    <Link href={`/blog/${p.slug}`} className={b.link}>{p.title}</Link>
                  </h3>
                  {line && <p className={b.line}>{line}</p>}
                  {meta && <p className={b.meta}>{meta}</p>}
                </li>
              );
            })}
          </ul>

          {cut && (
            <div className={b.more}>
              <button type="button" className={h.pillDark} onClick={() => setAll(true)}>
                Show All {posts.length}{' '}
                <span className={h.pillArrowYellow} aria-hidden="true"><Arrow dir="down" /></span>
              </button>
            </div>
          )}
        </div>
      </section>

      <section className={`${h.cta} ${h.yellow}`} aria-labelledby="blog-close">
        <h2 id="blog-close" className={s.closeHeading}>If One Of These Landed, There&rsquo;s A Free Next Step.</h2>
        <p className={h.ctaLede}>
          Nine questions, no email needed. It tells you where to look first in your own setting.
        </p>
        <div className={s.closeRow}>
          <Link href={READINESS_CHECK_HREF} className={h.pillDark}>
            Start Free <span className={h.pillArrowYellow} aria-hidden="true"><Arrow /></span>
          </Link>
        </div>
      </section>

      <NrFooter route="/blog" />
    </div>
  );
}
