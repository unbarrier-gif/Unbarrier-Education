// /notice in the "no rules" style (approved by Nici, 24 Dec 2026).
//
// Same words as the September page, Title Case headings like the rest of the
// redesign. The sign-up is still the shared subscribe block (NewsletterBand,
// weight "light"): the unticked consent box, its wording and what the server
// action captures have not changed.

import Link from 'next/link';
import { NewsletterBand } from '@/components/NewsletterBand';
import { READINESS_CHECK_HREF } from '@/lib/readiness-check';
import { Arrow } from './Arrow';
import { NrFooter, NrNav } from './Chrome';
import h from './NoRulesHome.module.css';
import s from './offer.module.css';
import n from './notice.module.css';

export type NoticeCopy = {
  lede: string;
  cardSub: string;
  emailPlaceholder: string;
  button: string;
  underTheButton: string;
  privacy: string;
  partsNote: string;
  parts: Array<{ label: string; line: string }>;
  whoNote: string;
  whoRows: string[];
  readinessBody: string;
};

const TONES = ['#db7dcc', '#69d9d1', '#ffc203'];

export function NoticePage({ copy }: { copy: NoticeCopy }) {
  return (
    <div className={`${h.page} ${h.compact}`}>
      <header className={h.hero}>
        <NrNav sub="notice" subColor="#69d9d1" />
        <div className={h.wrap}>
          <div className={n.heroInner}>
            <p className={`${s.heroEyebrow} ${h.rise}`} style={{ color: '#69d9d1' }}>
              The Newsletter
            </p>
            <h1 className={`${s.h1} ${h.rise}`}>
              Two Minutes. <span className={`${s.markTeal} ${n.nowrap}`}>Sunday Morning</span>.
            </h1>
            <p className={s.heroLede}>{copy.lede}</p>
          </div>
        </div>
      </header>

      <section className={`${h.section} ${h.yellow} ${n.signup}`} aria-label="Sign up">
        <div className={n.card}>
          <NewsletterBand
            route="/notice"
            weight="light"
            headingLevel="h2"
            heading="Send Me notice"
            sub={copy.cardSub}
            emailLabel="Your email"
            emailPlaceholder={copy.emailPlaceholder}
            buttonLabel={copy.button}
            buttonPendingLabel="Sending…"
            note={copy.underTheButton}
            privacy={copy.privacy}
            privacyLinkLabel="Privacy notice"
          />
        </div>
      </section>

      <section className={`${h.section} ${h.cream}`} aria-labelledby="parts-heading">
        <div className={h.wrap}>
          <h2 id="parts-heading" className={`${h.h2} ${h.centerText}`}>What&rsquo;s In It</h2>
          <p className={`${h.lede} ${h.centerText}`}>{copy.partsNote}</p>
          <ol className={n.parts}>
            {copy.parts.map((p, i) => (
              <li
                key={p.label}
                className={n.part}
                style={{ background: TONES[i % 3], transform: `rotate(${i % 2 ? 1 : -1}deg)` }}
              >
                <span className={n.num} aria-hidden="true">{i + 1}</span>
                <div>
                  <h3 className={n.partTitle}>{p.label}</h3>
                  <p className={n.partLine}>{p.line}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${h.section} ${h.dark} ${h.grid}`} aria-labelledby="who-heading">
        <div className={h.wrap}>
          <h2 id="who-heading" className={`${h.h2} ${h.centerText}`}>Who It&rsquo;s For</h2>
          <p className={`${h.lede} ${h.centerText} ${s.soft}`}>{copy.whoNote}</p>
          <ul className={n.who}>
            {copy.whoRows.map((row) => (
              <li key={row}>{row}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${h.cta} ${h.yellow}`} aria-labelledby="readiness-heading">
        <h2 id="readiness-heading" className={s.closeHeading}>Before You Subscribe To Anything</h2>
        <p className={h.ctaLede}>{copy.readinessBody}</p>
        <div className={s.closeRow}>
          <Link href={READINESS_CHECK_HREF} className={h.pillDark}>
            Take The Readiness Check <span className={h.pillArrowYellow} aria-hidden="true"><Arrow /></span>
          </Link>
        </div>
      </section>

      <NrFooter route="/notice" notice={false} />
    </div>
  );
}
