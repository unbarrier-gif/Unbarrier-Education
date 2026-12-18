// Copy and data for the "no rules" home page (December 2026).
// Source: the signed-off Claude Design canvas, backed up in design/no-rules/.
// Build spec and open decisions: Notion › Homebase › Website ›
// "home page redesign · no rules · build spec + backup (dec 2026)".

export const CHECKS = [
  'The devices are in.',
  'The training happened.',
  'The accessibility settings are switched on.',
  'Staff feel confident using them.',
  'We know it reached the learner who needed it most.',
];

export const LEVELS = [
  {
    name: 'Survival',
    num: '01',
    color: 'var(--orchid-mist)',
    quote: 'I’m scared of breaking it.',
    note: 'The kit is in the cupboard. Nobody wants to be the one who gets it wrong in front of the class.',
  },
  {
    name: 'Mastery',
    num: '02',
    color: 'var(--pearl-aqua)',
    quote: 'I can make it work.',
    note: 'The basics are steady. Lessons run. The settings are still mostly off.',
  },
  {
    name: 'Impact',
    num: '03',
    color: 'var(--school-bus-yellow)',
    quote: 'I can see who it’s helping.',
    note: 'The tools are switched on for the learners who need them, and the teacher can name the difference.',
  },
  {
    name: 'Innovation',
    num: '04',
    color: 'var(--spring-green)',
    quote: 'I innovate and share my practice.',
    note: 'Staff teach each other. The change belongs to the school now.',
  },
];

export type NdteIcon = 'notice' | 'design' | 'try' | 'embed';

export const NDTE: Array<{ num: string; name: string; text: string; icon: NdteIcon; tone: string }> = [
  { num: '01', name: 'Notice', text: 'Start at the child and look at what is actually happening in the room.', icon: 'notice', tone: 'pink' },
  { num: '02', name: 'Design', text: 'Build the change around the learner, with the staff who will carry it.', icon: 'design', tone: 'teal' },
  { num: '03', name: 'Try', text: 'Model it in a real lesson. Watch what breaks. Adjust.', icon: 'try', tone: 'orange' },
  { num: '04', name: 'Embed', text: 'Make it the way the school works, so it lasts after we leave.', icon: 'embed', tone: 'dark' },
];

const STICKERS = [
  { src: '/assets/home/clef.png', w: 124, h: 320 },
  { src: '/assets/home/setsq.png', w: 229, h: 320 },
  { src: '/assets/home/ball.png', w: 320, h: 319 },
  { src: '/assets/home/gear.png', w: 320, h: 319 },
  { src: '/assets/home/violin.png', w: 128, h: 320 },
  { src: '/assets/home/wrench.png', w: 320, h: 186 },
];

// [you notice, tool, everyone, for some, check, tag, card colour]
const IDEA_ROWS: Array<[string, string, string, string, string, string, string]> = [
  ['Reading the page uses up all the effort', 'Speak Screen, read aloud', 'Show the whole class how', 'Headphones and a slower voice', 'Can they talk about the ideas?', 'Built into iPad', 'var(--orchid-mist)'],
  ['The web page is too crowded', 'Safari Reader', 'Model it before any research', 'Bigger text, calmer background', 'Do they stay on the text?', 'Built into iPad · then into Showbie', 'var(--pearl-aqua)'],
  ['Writing gets in the way of the idea', 'Dictation', 'Everyone drafts out loud first', 'Keep it on for longer pieces', 'Is more of their thinking on the page?', 'Built into iPad', 'var(--school-bus-yellow)'],
  ['The text swims on the page', 'Colour filters', 'Try a tint together', 'Save the one that helps', 'Can they read for longer?', 'Built into iPad', 'var(--princeton-orange)'],
  ['Instructions vanish', 'An audio prompt', 'Record the instructions once', 'Replay as often as they need', 'Do they get to step two?', 'In: Showbie', 'var(--pink-mist)'],
  ['Too much on the page at once', 'Reveal it in stages', 'One step on screen at a time', 'A printed step list beside them', 'Do they finish the first step?', 'Any app', 'var(--antique-white)'],
  ['One demonstration isn’t enough', 'Screen recording', 'Post the walk-through for all', 'Pause and replay one step', 'Did they use it again?', 'Built into iPad', 'var(--pearl-aqua)'],
  ['Everything else on the iPad pulls them away', 'Guided Access', 'Lock to one app for the task', 'A visual schedule beside it', 'Do they stay with the task?', 'Built into iPad', 'var(--orchid-mist)'],
  ['They lose what was said in the lesson', 'Audio recorded in the note', 'Record the explanation once', 'Tap a word to hear that moment again', 'Can they find what they missed?', 'In: Goodnotes', 'var(--school-bus-yellow)'],
  ['A blank page stops them starting', 'A page with prompts already on it', 'One page pack for the class', 'Fewer prompts, bigger spaces', 'Do they start without asking?', 'In: Goodnotes', 'var(--princeton-orange)'],
  ['Writing is the only way they can show what they know', 'A book with voice, drawing and video', 'Everyone makes one page', 'Record instead of write', 'Can you see what they know?', 'In: Book Creator', 'var(--pink-mist)'],
  ['They can’t settle to learn', 'A mood check-in, then a short movement break', 'A whole-class check-in', 'A movement break when they need one', 'Are they ready to start?', 'In: Cosmo', 'var(--antique-white)'],
];

const TILTS = ['-2deg', '1.5deg', '-1deg', '2deg'];

export const IDEAS = IDEA_ROWS.map(([notice, tool, all, some, check, tag, bg], i) => ({
  notice,
  tool,
  all,
  some,
  check,
  tag,
  bg,
  tilt: TILTS[i % 4],
  sticker: STICKERS[i % 6],
}));

export const WAYS_IN = [
  { tag: 'Free', name: 'The readiness check', text: 'Ten minutes. Bands, not scores. An “i don’t know” is an answer too.', href: '/readiness-check', tone: 'cream', tilt: '-2deg' },
  { tag: 'Audit', name: 'unbarrier.audit', text: 'Where you are, and a roadmap for what comes next.', href: '/audit', tone: 'pink', tilt: '2deg' },
  { tag: 'Advisory', name: 'unbarrier.access', text: 'Ongoing advisory and classroom modelling.', href: '/access', tone: 'teal', tilt: '-1deg' },
];
