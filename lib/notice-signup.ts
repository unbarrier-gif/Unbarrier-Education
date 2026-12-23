import { SITE_FLAGS } from '@/lib/site-flags';
import { addSubscriber, type ConsentRecord } from '@/lib/mailerlite';

// ONE PLACE THAT DECIDES WHERE A NOTICE SIGN-UP GOES.
//
// Nici has not yet chosen between MailerLite (what the site uses today) and
// HubSpot (which the business already pays for). The readiness check calls
// this and nothing else, so the choice is one line in lib/site-flags.ts
// (noticeProvider) and no page has to change when it lands.
//
// The HubSpot path is deliberately NOT faked. Until it is built it returns an
// error, so a person who ticks the box is told it didn't work rather than
// being quietly dropped.

type Result = { ok: true } | { ok: false; status: number; error: string };

export async function subscribeToNotice(
  email: string,
  consent: ConsentRecord,
): Promise<Result> {
  switch (SITE_FLAGS.noticeProvider) {
    case 'mailerlite':
      return addSubscriber(email, consent);
    case 'hubspot':
      return { ok: false, status: 501, error: 'hubspot-not-wired' };
  }
}
