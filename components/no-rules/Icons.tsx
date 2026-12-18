// The signed-off brand icons used on the "no rules" home page, inlined so
// they inherit `color` (see the BRAND ICON ACCENT note in globals.css).
// 24 grid, stroke 2.5, one spring-green .accent path each.

type Name = 'notice' | 'design' | 'try' | 'embed' | 'notes' | 'instagram' | 'substack';

export function NrIcon({ name, size = 24 }: { name: Name; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {name === 'notice' && (
        <>
          <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" />
          <circle className="accent" cx="12" cy="12" r="2.75" />
        </>
      )}
      {name === 'design' && (
        <>
          <path d="M4 20.2 5 15.6 16.4 4.2a2.9 2.9 0 0 1 4.1 4.1L9.1 19.7Z" />
          <path className="accent" d="M15 5.6 19 9.6" />
        </>
      )}
      {name === 'try' && (
        <>
          <path d="M9.5 2.8v6.4L4.4 18a2.4 2.4 0 0 0 2.1 3.6h11a2.4 2.4 0 0 0 2.1-3.6l-5.1-8.8V2.8" />
          <path d="M8 2.8h8" />
          <path className="accent" d="M7.3 14.6h9.4" />
        </>
      )}
      {name === 'embed' && (
        <>
          <path className="accent" d="M12 2.5 2.5 6.75 12 11l9.5-4.25Z" />
          <path d="M2.5 11.6 12 15.85l9.5-4.25" />
          <path d="M2.5 16.35 12 20.6l9.5-4.25" />
        </>
      )}
      {name === 'notes' && (
        <>
          <path d="M6 2.8h7.4L19 8.4v12.8H6Z" />
          <path d="M13.4 2.8v5.6H19" />
          <path className="accent" d="M9.2 13.2h6.6" />
          <path className="accent" d="M9.2 17h4.6" />
        </>
      )}
      {name === 'instagram' && (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle className="accent" cx="17.5" cy="6.5" r=".5" />
        </>
      )}
      {name === 'substack' && (
        <>
          <path d="M6 2.8h12a1 1 0 0 1 1 1v16.4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3.8a1 1 0 0 1 1-1Z" />
          <path className="accent" d="M12 7.6v7.2" />
          <path className="accent" d="m8.8 11.6 3.2 3.2 3.2-3.2" />
        </>
      )}
    </svg>
  );
}
