'use client';

// The "no rules" home page (December 2026). One responsive page built from
// the two signed-off boards in design/no-rules/ (phone 390, desktop 1440).
// Breakpoint: phone layout below 900px, desktop layout from 900px.
//
// Interactions: the readiness checklist, the teacher confidence switch, the
// twelve unwrap cards, confetti + a status toast. All motion stops under
// prefers-reduced-motion (the confetti is skipped entirely).

import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { NewsletterBand } from '@/components/NewsletterBand';
import { BOOKING_URL } from '@/lib/booking';
import { READINESS_CHECK_HREF } from '@/lib/readiness-check';
import { CHECKS, IDEAS, LEVELS, NDTE, WAYS_IN } from './data';
import { NrIcon } from './Icons';
import s from './NoRulesHome.module.css';

const CONFETTI_COLOURS = ['#ffc203', '#38ff99', '#db7dcc', '#69d9d1', '#ff8a1c', '#fceddb'];
const BITS = Array.from({ length: 36 }, (_, k) => ({
  left: `${(k * 29) % 100}%`,
  width: `${6 + (k % 3) * 3}px`,
  background: CONFETTI_COLOURS[k % 6],
  animationDelay: `${((k % 9) * 0.08).toFixed(2)}s`,
}));

// Social profiles: render only once a real address is filled in.
const SOCIAL: Array<{ label: string; href: string; icon: 'linkedin' | 'instagram' | 'substack' }> = [
  { label: 'LinkedIn', href: '', icon: 'linkedin' },
  { label: 'Instagram', href: '', icon: 'instagram' },
  { label: 'Substack', href: '', icon: 'substack' },
];

const NOTICE_PRIVACY =
  'Your address is used for notice and nothing else, ever. One-click unsubscribe on every email. It’s sent by unbarrier education ltd (company no. 16603630).';

function prefersReducedMotion() {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

export function NoRulesHome() {
  const [ticks, setTicks] = useState<boolean[]>(() => CHECKS.map(() => false));
  const [level, setLevel] = useState(0);
  const [flips, setFlips] = useState<boolean[]>(() => IDEAS.map(() => false));
  const [confetti, setConfetti] = useState(false);
  const [toast, setToast] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout>>();

  const pop = useCallback((msg: string) => {
    setToast(msg);
    setConfetti(!prefersReducedMotion());
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setConfetti(false);
      setToast('');
    }, 2400);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  const toggleTick = (i: number) => {
    const next = ticks.slice();
    next[i] = !next[i];
    setTicks(next);
    if (next.every(Boolean)) pop('All five. That last one is the rare one.');
  };

  const pickLevel = (i: number) => {
    setLevel(i);
    if (i === 3) pop('That’s the one we’re aiming for.');
  };

  const flip = (i: number) => {
    const next = flips.slice();
    next[i] = !next[i];
    setFlips(next);
    if (next.every(Boolean)) pop('All twelve unwrapped.');
  };

  const openAll = () => {
    setFlips(IDEAS.map(() => true));
    pop('All twelve unwrapped.');
  };

  const tickCount = ticks.filter(Boolean).length;
  const tickNote = tickCount === 0 ? 'Still thinking' : ticks[4] ? 'That last one matters most' : 'Keep going';
  const flipCount = flips.filter(Boolean).length;
  const lv = LEVELS[level];

  return (
    <div className={s.page}>
      {confetti && (
        <div className={s.confetti} aria-hidden="true">
          {BITS.map((b, k) => (
            <span key={k} className={s.bit} style={b} />
          ))}
        </div>
      )}

      {/* ── hero ─────────────────────────────────────────────────────── */}
      <header className={s.hero}>
        <nav className={s.nav} aria-label="Main">
          <Link href="/" className={s.wordmark} aria-label="unbarrier, home">
            unbarrier<span className={s.dot}>.</span>
          </Link>
          <ul className={s.navLinks}>
            <li><Link href="/ndte">How it works</Link></li>
            <li><a href="#small-moves">Small moves</a></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/notice">notice</Link></li>
          </ul>
          <Link href={READINESS_CHECK_HREF} className={s.navCta}>
            Free Check <span aria-hidden="true">↗</span>
          </Link>
        </nav>

        <div className={s.wrap}>
          <div className={s.heroGrid}>
            <div className={s.heroText}>
              <p className={`${s.eyebrow} ${s.eyebrowYellow} ${s.rise}`}>Notice. Design. Try. Embed.</p>
              <h1 className={`${s.h1} ${s.rise}`}>
                Designed For Difference. <span className={s.mark}>Did It Reach</span> The Child?
              </h1>
              <p className={s.heroLede}>
                The devices are in. The training happened. We check whether any of it reached the learner who
                needed it most.
              </p>
              <div className={s.heroCtaRow}>
                <Link href={READINESS_CHECK_HREF} className={s.pillYellow}>
                  Take The Readiness Check <span className={s.pillArrowDark} aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>

            <div className={s.stackOuter}>
              <div className={s.stack}>
                <Image
                  src="/assets/home/leap.png"
                  alt=""
                  aria-hidden="true"
                  width={600}
                  height={896}
                  className={s.leap}
                  priority
                />
                <div className={`${s.stackCard} ${s.stackPink}`} aria-hidden="true">
                  <span className={s.stackNum}>01</span>
                  <span className={s.stackIconLeft}><NrIcon name="notice" size={56} /></span>
                </div>
                <div className={`${s.stackCard} ${s.stackTeal}`} aria-hidden="true">
                  <span className={`${s.stackNum} ${s.right}`}>04</span>
                  <span className={s.stackIconRight}><NrIcon name="embed" size={56} /></span>
                </div>
                <div className={s.truthCard}>
                  <p className={s.truthLabel}>hard truth</p>
                  <p className={s.truthLine}>
                    <span className={s.hlYellow}>Bought</span> is not the same as{' '}
                    <span className={s.hlPink}>reached.</span>
                  </p>
                  <span className={s.madeBy} aria-hidden="true">made<br />by us</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ── ribbon ───────────────────────────────────────────────────── */}
      <div className={s.ribbon} aria-hidden="true">
        <div className={s.track}>
          {[0, 1].map((n) => (
            <span key={n} className={s.trackSet}>
              <span>Notice ✦</span><span>Design ✦</span><span>Try ✦</span><span>Embed ✦</span>
              <span>Did It Reach The Child? ✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── checklist ────────────────────────────────────────────────── */}
      <section id="start" className={`${s.section} ${s.cream} ${s.checkSection}`} aria-labelledby="where-heading">
        <div className={`${s.wrap} ${s.twoCol}`}>
          <div className={s.checkIntro}>
            <p className={s.eyebrow}>The Readiness Question</p>
            <h2 id="where-heading" className={s.h2}>So… Where Is Your School Right Now?</h2>
            <p className={s.lede}>Tick every one that’s true. Be honest, nobody’s watching.</p>
            <div className={s.desktopOnly}>
              <CheckClose />
            </div>
          </div>

          <div className={s.notes}>
            <span className={s.notesSticker}><NrIcon name="notes" size={36} /></span>
            <div className={s.notesBar} aria-hidden="true"><span>‹ Notes</span><span>Done</span></div>
            <p className={s.notesTitle}>Inclusion, honestly</p>
            <p className={s.notesMeta}>Edited Sunday, 9:42 PM</p>
            <ul className={s.checkList}>
              {CHECKS.map((label, i) => (
                <li key={label}>
                  <button
                    type="button"
                    className={s.checkBtn}
                    aria-pressed={ticks[i]}
                    onClick={() => toggleTick(i)}
                  >
                    <span className={`${s.ring} ${ticks[i] ? s.ringOn : ''}`} aria-hidden="true">
                      {ticks[i] ? '✓' : ''}
                    </span>
                    <span className={ticks[i] ? s.checkDone : ''}>{label}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className={s.notesFoot} aria-live="polite">
              <span>{tickCount} of 5 ticked</span>
              <span>{tickNote}</span>
            </div>
          </div>
          <div className={s.phoneOnly}>
            <CheckClose />
          </div>
        </div>
      </section>

      {/* ── flip the switch ──────────────────────────────────────────── */}
      <section className={`${s.section} ${s.yellow}`} aria-labelledby="switch-heading">
        <div className={`${s.wrap} ${s.center}`}>
          <p className={s.eyebrow}>Flip The Switch</p>
          <h2 id="switch-heading" className={s.h2}>Same Teacher. Very Different Term.</h2>
          <div className={s.switchCard}>
            <div role="group" aria-label="Teacher confidence" className={s.switchTrack}>
              {LEVELS.map((l, i) => (
                <button
                  key={l.name}
                  type="button"
                  aria-pressed={level === i}
                  className={`${s.switchBtn} ${level === i ? s.switchOn : ''}`}
                  onClick={() => pickLevel(i)}
                >
                  {l.name}
                </button>
              ))}
            </div>
            <div className={s.switchBody} aria-live="polite">
              <p className={s.switchNum} style={{ color: lv.color }}>{lv.num}</p>
              <p className={s.switchQuote}>“{lv.quote}”</p>
              <p className={s.switchNote}>{lv.note}</p>
            </div>
          </div>
          <p className={s.switchCaption}>The teacher confidence model. Plot them at the start, plot them at the end.</p>
        </div>
      </section>

      {/* ── ndte ─────────────────────────────────────────────────────── */}
      <section className={`${s.section} ${s.cream}`} aria-labelledby="ndte-heading">
        <div className={`${s.wrap} ${s.center}`}>
          <p className={s.eyebrow}>How The Work Runs</p>
          <h2 id="ndte-heading" className={`${s.h2} ${s.h2Gap}`}>Every Step Earns Its Place.</h2>
          <ol className={s.ndte}>
            {NDTE.map((step, i) => (
              <li key={step.num} className={`${s.ndteCard} ${s[`tone_${step.tone}`]} ${i % 2 ? s.tiltR : s.tiltL}`}>
                <span className={`${s.ndteSticker} ${step.tone === 'dark' ? s.ndteStickerGreen : ''}`}>
                  <NrIcon name={step.icon} size={44} />
                </span>
                <span className={s.ndteNum} aria-hidden="true">{step.num}</span>
                <h3 className={s.ndteName}>{step.name}</h3>
                <p className={s.ndteText}>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── small moves + ways in ────────────────────────────────────── */}
      <section id="small-moves" className={`${s.section} ${s.dark} ${s.grid}`} aria-labelledby="moves-heading">
        <div className={`${s.wrap} ${s.center}`}>
          <p className={`${s.eyebrow} ${s.eyebrowYellow}`}>Small Moves</p>
          <h2 id="moves-heading" className={s.h2}>Tap To Unwrap.</h2>
          <p className={s.lede}>Something a teacher notices. One simple move for it.</p>
        </div>

        <ul className={s.cards} aria-label="Twelve small moves">
          {IDEAS.map((d, i) => {
            const on = flips[i];
            return (
              <li key={d.notice} className={s.cardItem}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => flip(i)}
                  className={s.card}
                  style={{ background: on ? 'var(--antique-white)' : d.bg, transform: `rotate(${d.tilt})` } as CSSProperties}
                >
                  {!on ? (
                    <>
                      <span className={s.sticker} aria-hidden="true">
                        <Image src={d.sticker.src} alt="" width={d.sticker.w} height={d.sticker.h} className={s.stickerImg} />
                      </span>
                      <span>
                        <span className={s.cardLabel}>You notice</span>
                        <span className={s.cardNotice}>{d.notice}</span>
                      </span>
                      <span className={s.cardFoot}>
                        <span className={s.cardTap}>Tap To<br />Unwrap</span>
                        <span className={s.cardEye} aria-hidden="true"><NrIcon name="notice" size={40} /></span>
                      </span>
                    </>
                  ) : (
                    <>
                      <span>
                        <span className={s.cardTag}>{d.tag}</span>
                        <span className={s.cardTool}>{d.tool}</span>
                      </span>
                      <span className={s.cardBack}>
                        <span><span className={s.cardLabel}>Everyone</span>{d.all}</span>
                        <span><span className={s.cardLabel}>For some</span>{d.some}</span>
                        <span><span className={s.cardLabel}>Check</span>{d.check}</span>
                      </span>
                    </>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
        <p className={s.cardsCount} aria-live="polite">
          Swipe the row sideways. {flipCount} of 12 unwrapped.
        </p>
        <div className={s.centerRow}>
          <button type="button" className={s.unwrapAll} onClick={openAll}>
            Unwrap Them All ✦
          </button>
        </div>

        <div className={`${s.wrap} ${s.waysIn}`}>
          <p className={`${s.eyebrow} ${s.eyebrowYellow} ${s.centerText}`}>Ways In</p>
          <h2 className={`${s.h2Small} ${s.centerText}`}>Quick, Or A Little More.</h2>
          <ul className={s.ways}>
            {WAYS_IN.map((w) => (
              <li key={w.name}>
                <Link href={w.href} className={`${s.way} ${s[`way_${w.tone}`]}`} style={{ transform: `rotate(${w.tilt})` }}>
                  <span className={s.wayTag}>{w.tag}</span>
                  <span className={s.wayName}>{w.name}</span>
                  <span className={s.wayText}>{w.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── the humans ───────────────────────────────────────────────── */}
      <section className={`${s.section} ${s.cream}`} aria-labelledby="humans-heading">
        <div className={s.wrap}>
          <p className={`${s.eyebrow} ${s.centerText}`}>The Humans Behind It</p>
          <h2 id="humans-heading" className={`${s.h2} ${s.centerText} ${s.h2Gap}`}>Hi, We’re Nici And Baobao.</h2>
          <div className={s.humans}>
            <div className={s.photos}>
              <Image
                src="/assets/home/nici.jpg"
                alt="Nici Foote holding her Highly Commended Accessibility Champion certificate"
                width={720}
                height={900}
                className={s.photoNici}
              />
              <Image
                src="/assets/home/baobao-sit.jpg"
                alt="Baobao, a small brindle dog, sitting on a gravel path"
                width={640}
                height={795}
                className={s.photoBao}
              />
              <span className={s.star} aria-hidden="true">26<br />yrs</span>
            </div>
            <div>
              <figure className={s.quote}>
                <blockquote className={s.quoteText}>
                  in our world, we bring the <span className={s.hlYellowDark}>joy.</span>
                </blockquote>
                <figcaption className={s.quoteBy}>Nici</figcaption>
              </figure>
              <p className={s.humansLead}>
                Twenty-six years in classrooms. Dyslexic, dyscalculic and ADHD, with Auditory Processing Differences.
              </p>
              <p className={s.body}>
                I’ve taught in the UK, Singapore, Bangkok and Beijing, and my work sits where technology and inclusion
                meet. I started unbarrier to put one question in front of every tool: which barrier are we removing?
                One day assistive tech won’t be called assistive. It will just be how everyone learns.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── bring the joy ────────────────────────────────────────────── */}
      <section className={s.joyBand}>
        <picture>
          <source media="(min-width: 900px)" srcSet="/assets/home/joy-wide.jpg" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/home/joy-phone.jpg"
            alt="Illustration: a beam of light rises from a small stage and fills with the words bring the joy, a figure leaping, planets, a treble clef, a violin, a set square, a gear, a wrench and a basketball"
            className={s.joyImg}
            loading="lazy"
          />
        </picture>
      </section>

      {/* ── cta ──────────────────────────────────────────────────────── */}
      <section className={`${s.cta} ${s.yellow}`} aria-labelledby="cta-heading">
        <h2 id="cta-heading" className={s.ctaHeading}>Did It Reach The Child?</h2>
        <p className={s.ctaLede}>Find out where you are in ten minutes. Free.</p>
        <div className={s.centerRow}>
          <Link href={READINESS_CHECK_HREF} className={s.pillDark}>
            Start The Check <span className={s.pillArrowYellow} aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      {/* ── footer ───────────────────────────────────────────────────── */}
      <footer className={s.footer}>
        <div className={s.wrap}>
          <Image
            src="/assets/home/baobao-walk.jpg"
            alt="Baobao out on a walk, on a bright green lead"
            width={600}
            height={750}
            className={s.footerBao}
          />
          <p className={s.tagline}>
            designed for difference.<br />
            <span className={s.hlYellowDark}>did it reach the child?</span>
          </p>
          <div className={s.footerGrid}>
            <div className={s.noticeCard}>
              <NewsletterBand
                route="/"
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

      <div role="status" className={toast ? s.toast : s.srOnly}>
        {toast}
      </div>
    </div>
  );
}

function CheckClose() {
  return (
    <div className={s.checkClose}>
      <Image src="/assets/home/pyramids.png" alt="" aria-hidden="true" width={900} height={306} className={s.pyramids} />
      <p className={s.closeLine}>
        You’ve done the buying.<br />
        <span className={s.hlYellow}>Now check the reaching.</span>
      </p>
    </div>
  );
}
