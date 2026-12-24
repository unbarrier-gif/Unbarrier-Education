// /about in the "no rules" style (approved by Nici, 24 Dec 2026). First person
// for Nici, "we" for what the business does, as in the approved September copy.
//
// "Why this work" is NOT here yet: it is Nici's own 60-second video, and it
// goes in last. Nothing is shown in its place, so nobody sees an empty box.

import Image from 'next/image';
import { AplsBadge } from '@/components/AplsBadge';
import { BOOKING_URL } from '@/lib/booking';
import { Arrow } from './Arrow';
import { NrFooter, NrNav } from './Chrome';
import h from './NoRulesHome.module.css';
import s from './offer.module.css';
import a from './about.module.css';

const DO = [
  'We find out whether the technology, the access and the communication in a school actually reach the learners they were bought for.',
  'We work with leadership teams to change what happens in classrooms, and to show that it changed.',
  'We advise edtech companies on whether their product works for the learners it says it serves.',
];

const DONT = [
  'We don’t sell devices, licences or badges.',
  'We don’t write a report and leave.',
  'We don’t do saviour work. The barrier is never the learner.',
  'We don’t take work we’re not right for. If that’s the answer, you’ll get it in the first email.',
];

export function AboutPage() {
  return (
    <div className={`${h.page} ${h.compact}`}>
      <header className={h.hero}>
        <NrNav sub="me" subColor="#38ff99" />
        <div className={h.wrap}>
          <div className={s.heroGrid}>
            <div className={s.heroText}>
              <p className={`${s.heroEyebrow} ${h.rise}`} style={{ color: '#38ff99' }}>About Nici</p>
              <h1 className={`${s.h1} ${h.rise}`}>
                Who Is Still Being <span className={a.mark}>Left Out</span>?
              </h1>
              <p className={s.heroLede}>
                I&rsquo;m Nici Foote. 26 years in classrooms, and one question underneath all of it.
              </p>
            </div>
            <div className={a.photos}>
              <Image
                src="/assets/home/nici.jpg"
                alt="Nici Foote, smiling and holding an award certificate"
                width={720}
                height={900}
                priority
                className={a.nici}
              />
              <Image
                src="/assets/home/baobao-sit.jpg"
                alt="Baobao, Nici’s dog, sitting on a path"
                width={640}
                height={795}
                className={a.bao}
              />
            </div>
          </div>
        </div>
      </header>

      <section className={`${h.section} ${h.yellow}`} aria-labelledby="how-we-work">
        <div className={`${h.wrap} ${a.narrow}`}>
          <p className={h.eyebrow}>How We Work</p>
          <h2 id="how-we-work" className={h.h2}>That&rsquo;s Not A Disclosure. It&rsquo;s The Method.</h2>
          <p className={a.body}>
            I am dyslexic, ADHD and dyscalculic. I design for the person at the back of the room because I have been
            the person at the back of the room.
          </p>
          <p className={a.body}>
            In practice: plain language, short sections, high contrast, and one decision at a time. If you need
            something in a different format, ask. It isn&rsquo;t a favour.
          </p>
        </div>
      </section>

      <section className={`${h.section} ${h.cream}`}>
        <div className={`${h.wrap} ${a.two}`}>
          <div className={a.card} style={{ background: '#69d9d1', transform: 'rotate(-1deg)' }}>
            <h2 className={a.cardTitle}>What We Do</h2>
            <ul className={a.list}>
              {DO.map((x) => (
                <li key={x}>
                  <span aria-hidden="true" className={a.yes}>✓</span>
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={a.card} style={{ background: '#db7dcc', transform: 'rotate(1deg)' }}>
            <h2 className={a.cardTitle}>What We Don&rsquo;t Do</h2>
            <ul className={a.list}>
              {DONT.map((x) => (
                <li key={x}>
                  <span aria-hidden="true" className={a.no}>×</span>
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={`${h.section} ${h.dark} ${h.grid}`} aria-labelledby="credentials">
        <div className={`${h.wrap} ${a.narrow}`}>
          <h2 id="credentials" className={h.h2}>Credentials</h2>
          <p className={a.badge}><AplsBadge ground="amethyst" /></p>
          <ul className={a.creds}>
            <li><strong>Apple Professional Learning Specialist.</strong> The accreditation most schools and trusts find me through.</li>
            <li>26 years in classrooms, SEND specialist, UK state and international.</li>
            <li>Founder of unbarrier education ltd.</li>
          </ul>
          <p className={a.body}>
            I now build the things I needed and never had: for the learners I taught, for the teachers I worked
            alongside, and for the products I wished worked properly.
          </p>
        </div>
      </section>

      <section className={`${h.cta} ${h.yellow}`} aria-labelledby="about-close">
        <h2 id="about-close" className={s.closeHeading}>unbarrier Is Me, For Now.</h2>
        <p className={h.ctaLede}>It won&rsquo;t always be, and it isn&rsquo;t built to stay that way.</p>
        <div className={s.closeRow}>
          <a href={BOOKING_URL} className={h.pillDark}>
            Book A Call <span className={h.pillArrowYellow} aria-hidden="true"><Arrow /></span>
          </a>
        </div>
      </section>

      <NrFooter route="/about" />
    </div>
  );
}
