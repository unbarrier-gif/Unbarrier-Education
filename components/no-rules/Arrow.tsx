// Drawn arrows for buttons and stickers (23 Dec 2026).
//
// The text characters ↗ and ▶ have emoji versions, and Apple devices often
// draw them as colourful emoji, which broke every call to action. An inline
// SVG always looks the same, follows the text colour, and is hidden from
// screen readers like the characters were.

export function Arrow({ dir = 'up-right' }: { dir?: 'up-right' | 'down' }) {
  return (
    <svg
      width="0.9em"
      height="0.9em"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      style={{ display: 'inline-block', verticalAlign: '-0.08em', flex: 'none' }}
    >
      {dir === 'down' ? <path d="M8 2.5v11M3 8.5l5 5 5-5" /> : <path d="M4 12L12 4M5.5 4H12v6.5" />}
    </svg>
  );
}

export function Play() {
  return (
    <svg width="0.9em" height="0.9em" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M4.5 2.8v10.4L13 8z" fill="currentColor" />
    </svg>
  );
}
