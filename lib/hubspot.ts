import { HUBSPOT } from '@/lib/kit';
import { SITE_FLAGS } from '@/lib/site-flags';

// Next step page requests go to a HubSpot form, so they sit beside the guide
// downloads. No key is needed: a HubSpot form takes submissions by its id.
// Nici's account is in HubSpot's EU region, so the EU address is required.
//
// The form must have these fields: firstname, lastname, email, company,
// jobtitle and next_step_page (a contact property, one of the seven areas).
// Its id goes in SITE_FLAGS.nextStepFormId. Never send scores or answers.

export type PageRequest = {
  name: string;
  school: string;
  role: string;
  email: string;
  /** The area's id, e.g. "belonging". */
  area: string;
};

type Result = { ok: true } | { ok: false; error: string };

export async function sendPageRequestToHubspot(r: PageRequest): Promise<Result> {
  const formId = SITE_FLAGS.nextStepFormId;
  if (!formId) return { ok: false, error: 'hubspot-form-not-set' };

  const [first = '', ...rest] = r.name.split(/\s+/);
  const fields = [
    ['firstname', first],
    ['lastname', rest.join(' ')],
    ['email', r.email],
    ['company', r.school],
    ['jobtitle', r.role],
    ['next_step_page', r.area],
  ]
    .filter(([, value]) => value)
    .map(([name, value]) => ({ objectTypeId: '0-1', name, value }));

  try {
    const res = await fetch(
      `https://api-eu1.hsforms.com/submissions/v3/integration/submit/${HUBSPOT.portalId}/${formId}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fields,
          context: { pageUri: 'https://www.unbarrier.me/readiness-check', pageName: 'The readiness check' },
        }),
        cache: 'no-store',
      },
    );
    return res.ok ? { ok: true } : { ok: false, error: `hubspot-${res.status}` };
  } catch {
    return { ok: false, error: 'hubspot-network' };
  }
}
