'use client';

// The next step page, sent by email to a named person (approved 26 Dec 2026).
// Closed until tapped, so the result stays the main thing on the card.

import { useEffect, useRef, useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { requestPageAction, type PageRequestState } from '@/app/readiness-check/page-request';
import { count } from '@/components/SiteCounts';
import { CONSENT_WORDING } from '@/lib/consent';
import { Arrow } from './Arrow';
import h from './NoRulesHome.module.css';
import c from './check.module.css';

const initial: PageRequestState = { status: 'idle' };

const FIELDS = [
  ['name', 'Your name', 'text', 'name', 80],
  ['school', 'Your school or trust', 'text', 'organization', 120],
  ['role', 'Your role', 'text', 'organization-title', 80],
  ['email', 'Your email', 'email', 'email', 254],
] as const;

export function PageRequest({ area, areaName, route }: { area: string; areaName: string; route: string }) {
  const [open, setOpen] = useState(false);
  const [state, formAction] = useFormState(requestPageAction.bind(null, route), initial);
  const firstRef = useRef<HTMLInputElement>(null);
  const doneRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (open) firstRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (state.status !== 'ok') return;
    doneRef.current?.focus();
    count('Next step page taken');
    if (state.notice === 'yes') count('newsletter_signup');
  }, [state]);

  if (state.status === 'ok') {
    return (
      <div className={c.page}>
        <p className={c.pageText} ref={doneRef} tabIndex={-1} role="status">
          <strong>Your {state.areaName} page is on its way.</strong> We&rsquo;ve sent it to {state.email}.
          {state.notice === 'yes' && ' There’s a second email to confirm notice.'}
          {state.notice === 'failed' && ' We couldn’t add you to notice just then. Try again later.'}
        </p>
      </div>
    );
  }

  return (
    <div className={c.page}>
      <p className={c.pageText}>
        <strong>One page to take with you.</strong> Tick what you have, walk your school, choose one thing to do
        first.
      </p>
      {!open ? (
        <button type="button" className={h.pillDark} onClick={() => setOpen(true)} aria-label={`Get my ${areaName} page`}>
          Get My Page
          <span className={h.pillArrowYellow} aria-hidden="true"><Arrow dir="down" /></span>
        </button>
      ) : (
        <form action={formAction} className={c.pageForm} aria-label={`Get your ${areaName} page`}>
          <input type="hidden" name="area" value={area} />
          <p aria-hidden="true" className={c.honeypot}>
            <label htmlFor="pr-website">Leave this empty</label>
            <input id="pr-website" name="website" tabIndex={-1} autoComplete="off" />
          </p>
          <p className={c.pageText}>Where shall we send it?</p>
          {FIELDS.map(([name, label, type, auto, max], i) => (
            <p key={name} className={c.field}>
              <label htmlFor={`pr-${name}`} className={c.fieldLabel}>{label}</label>
              <input
                ref={i === 0 ? firstRef : undefined}
                id={`pr-${name}`}
                name={name}
                type={type}
                required
                maxLength={max}
                autoComplete={auto}
                className={c.input}
              />
            </p>
          ))}
          <label className={c.check} htmlFor="pr-notice">
            <input type="checkbox" id="pr-notice" name="notice" value="yes" className={c.box} />
            {/* This label IS the consent record (lib/consent.ts). Do not reword it here. */}
            <span>{CONSENT_WORDING}</span>
          </label>
          <p className={c.small}>
            We&rsquo;ll see who you are and which page you asked for. Nici may get in touch about it. We never share
            either, and we don&rsquo;t see your answers. {/* a new tab, so the result on screen isn’t lost */}
            <a href="/legal/privacy" target="_blank" rel="noopener">How we look after your details (opens a new tab)</a>
          </p>
          <Send />
          {state.status === 'error' && <p className={c.pageError} role="alert">{state.message}</p>}
        </form>
      )}
    </div>
  );
}

function Send() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={h.pillDark} disabled={pending}>
      {pending ? 'Sending…' : 'Send My Page'}
      <span className={h.pillArrowYellow} aria-hidden="true"><Arrow /></span>
    </button>
  );
}
