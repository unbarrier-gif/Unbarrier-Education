// The "no rules" nav pill and footer, shared by the home page, /audit and
// /access (December 2026). Lifted out of NoRulesHome so the three pages carry
// one copy. Styles stay in NoRulesHome.module.css.

import Image from 'next/image';
import Link from 'next/link';
import { NewsletterBand } from '@/components/NewsletterBand';
import { BOOKING_URL } from '@/lib/booking';
import { READINESS_CHECK_HREF } from '@/lib/readiness-check';
import { NrIcon } from './Icons';
import s from './NoRulesHome.module.css';
import { Arrow } from './Arrow';

// Social profiles: render only once a real address is filled in.
const SOCIAL: Array<{ label: string; href: string; icon: 'linkedin' | 'instagram' | 'substack' }> = [
  { label: 'LinkedIn', href: '', icon: 'linkedin' },
  { label: 'Instagram', href: '', icon: 'instagram' },
  { label: 'Substack', href: '', icon: 'substack' },
];

const NOTICE_PRIVACY =
  'Your address is used for notice and nothing else, ever. One-click unsubscribe on every email. It’s sent by unbarrier education ltd (company no. 16603630).';

type NavProps = {
  /** The ending after the dot. ONLY the three services set it (audit, access,
   *  voice), each in its own colour. Everything else is unbarrier.me with a
   *  green ".me" (Nici, 25 Dec 2026). */
  sub?: string;
  /** Colour of the sub-brand. */
  subColor?: string;
  /** Where "Small moves" points: "#small-moves" on home, "/#small-moves" elsewhere. */
  smallMovesHref?: string;
};

export function NrNav({ sub = 'me', subColor = '#38ff99', smallMovesHref = '/#small-moves' }: NavProps) {
  return (
    <nav className={s.nav} aria-label="Main">
      <Link href="/" className={s.wordmark} aria-label={`unbarrier.${sub}, home`}>
        unbarrier<span className={s.dot}>.</span>
        <span style={{ color: subColor }}>{sub}</span>
      </Link>
      <ul className={s.navLinks}>
        <li><Link href="/ndte">How it works</Link></li>
        <li><a href={smallMovesHref}>Small moves</a></li>
        <li><Link href="/about">About</Link></li>
        <li><Link href="/notice">notice</Link></li>
      </ul>
      <Link href={READINESS_CHECK_HREF} className={s.navCta}>
        Free Check <span aria-hidden="true"><Arrow /></span>
      </Link>
    </nav>
  );
}

/** `photo={false}` drops the Baobao picture (Nici, 23 Dec 2026: not on
 *  /readiness-check). Every other page keeps it. */
export function NrFooter({
  route,
  photo = true,
  notice = true,
}: {
  route: string;
  photo?: boolean;
  /** `false` on /notice, which already carries the sign-up at the top. */
  notice?: boolean;
}) {
  return (
    <footer className={s.footer}>
      <div className={s.wrap}>
        {photo && (
          <Image
            src="/assets/home/baobao-walk.jpg"
            alt="Baobao out on a walk, on a bright green lead"
            width={600}
            height={750}
            className={s.footerBao}
          />
        )}
        <p className={s.tagline}>
          designed for difference.<br />
          <span className={s.hlYellowDark}>did it reach the child?</span>
        </p>
        <div className={s.footerGrid}>
          {notice && (
          <div className={s.noticeCard}>
            <NewsletterBand
              route={route}
              weight="card"
              headingLevel="h2"
              heading="notice · Two minutes. Sunday morning."
              sub="What’s changing, what the research says, and one step you can take this week."
              emailLabel="Email address"
              emailPlaceholder="you@school.org.uk"
              buttonLabel="Send me notice"
              buttonPendingLabel="Sending…"
              note="Weekly is the aim. I’m ADHD, so it’s a wild ride. I’d rather say that now than pretend to a schedule I can’t hold."
              privacy={NOTICE_PRIVACY}
              privacyLinkLabel="Privacy notice"
            />
          </div>
          )}
          <div className={s.footerCols}>
            <div>
              <p className={s.colHead}>Ways in</p>
              <Link href={READINESS_CHECK_HREF} className={s.colLink}>The readiness check</Link>
              <Link href="/audit" className={s.colLink}>unbarrier.audit</Link>
              <Link href="/access" className={s.colLink}>unbarrier.access</Link>
              <a href={BOOKING_URL} className={s.colLink}>Book a call</a>
            </div>
            <div>
              <p className={s.colHead}>Read</p>
              <Link href="/blog" className={s.colLink}>The blog</Link>
              <Link href="/notice" className={s.colLink}>notice</Link>
              <Link href="/about" className={s.colLink}>About Nici</Link>
              <a href="mailto:nici@unbarrier.me" className={s.colLink}>Contact</a>
            </div>
          </div>
        </div>

        {SOCIAL.some((x) => x.href) && (
          <div className={s.social}>
            {SOCIAL.filter((x) => x.href).map((x) => (
              <a key={x.label} href={x.href} aria-label={x.label} className={s.socialLink} rel="me noopener">
                {x.icon === 'linkedin' ? <span aria-hidden="true">in</span> : <NrIcon name={x.icon} size={22} />}
              </a>
            ))}
          </div>
        )}

        <div className={s.legal}>
          <p>unbarrier education ltd · company no. 16603630</p>
          {/* TODO(nici): ICO registration reference, then show this line. */}
          <div className={s.legalLinks}>
            <Link href="/legal/privacy">Privacy</Link>
            <Link href="/legal/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
