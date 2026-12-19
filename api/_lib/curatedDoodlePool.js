// 5-day rotating pool of hand-drawn curated showcase doodles for The Wall.
// Real visitor entries and private per-visitor doodles are preserved untouched.

const FIVE_DAYS_MS = 5 * 24 * 60 * 60 * 1000;
const CYCLE_EPOCH_UTC_MS = Date.UTC(2026, 11, 19, 10, 0, 0); // Dec 19, 2026 10:00 UTC

// Staggered timestamps within each 5-day window (most recent to 5 days prior)
const SLOT_OFFSET_HOURS = [110, 86, 62, 38, 16, 0];

const DOODLE_CYCLES = [
  // Cycle 0 (Original studio doodles already hosted in Vercel Blob)
  [
    {
      name: 'Aarav',
      message: 'Loved how tactile the Desh Keyboard case study feels. Super thoughtful audio UX!',
      doodleUrl:
        'https://qxi3q3puhy9dxn7m.public.blob.vercel-storage.com/guestbook/doodles/8203429833633-seed01-v2.png',
    },
    {
      name: 'Meera K.',
      message: 'Smooth scrolling and crisp typography all the way down.',
      doodleUrl:
        'https://qxi3q3puhy9dxn7m.public.blob.vercel-storage.com/guestbook/doodles/8203170633633-seed02-v2.png',
    },
    {
      name: 'Karthik',
      message: 'Those four wavy hands at the top made my morning.',
      doodleUrl:
        'https://qxi3q3puhy9dxn7m.public.blob.vercel-storage.com/guestbook/doodles/8202911433633-seed03-v2.png',
    },
    {
      name: 'Nandini',
      message: 'Clean design system work on SAMSGEC — big fan of the grid aesthetic!',
      doodleUrl:
        'https://qxi3q3puhy9dxn7m.public.blob.vercel-storage.com/guestbook/doodles/8202652233633-seed04-v2.png',
    },
    {
      name: 'Diya',
      message: 'Stopped by for inspiration. Keep shipping awesome products!',
      doodleUrl:
        'https://qxi3q3puhy9dxn7m.public.blob.vercel-storage.com/guestbook/doodles/8202479433633-seed05-v2.png',
    },
    {
      name: 'Rohan',
      message: 'Super clean visual craft — loved scrolling through the wall!',
      doodleUrl:
        'https://qxi3q3puhy9dxn7m.public.blob.vercel-storage.com/guestbook/doodles/8202387578917-seed06.png',
    },
  ],
  // Cycle 1
  [
    {
      name: 'Ishaan',
      message: 'Grabbing coffee and studying your interaction details. Neat portfolio!',
      doodleUrl: '/doodles/doodle-07.svg',
    },
    {
      name: 'Ananya',
      message: 'The sketchbook grid and sticker microinteractions feel so intentional.',
      doodleUrl: '/doodles/doodle-08.svg',
    },
    {
      name: 'Vikram S.',
      message: 'Best portfolio scroll I have seen this week — cheers!',
      doodleUrl: '/doodles/doodle-09.svg',
    },
    {
      name: 'Zoya',
      message: 'Smart product decisions throughout the Desh Keyboard story.',
      doodleUrl: '/doodles/doodle-10.svg',
    },
    {
      name: 'Kabir',
      message: 'Sending kudos from Bengaluru — love the clean editorial flow.',
      doodleUrl: '/doodles/doodle-11.svg',
    },
    {
      name: 'Tanya',
      message: '10/10 storytelling on both case studies. Bookmarking this!',
      doodleUrl: '/doodles/doodle-12.svg',
    },
  ],
  // Cycle 2
  [
    {
      name: 'Siddharth',
      message: 'Seriously impressive craft and pace — onward and upward!',
      doodleUrl: '/doodles/doodle-13.svg',
    },
    {
      name: 'Priya M.',
      message: 'Loved the audio onboarding insight in Desh Keyboard.',
      doodleUrl: '/doodles/doodle-14.svg',
    },
    {
      name: 'Dev',
      message: 'Snappy motion, bold personality, zero fluff. Respect!',
      doodleUrl: '/doodles/doodle-15.svg',
    },
    {
      name: 'Kavya',
      message: 'Every section feels handcrafted like a real designer notebook.',
      doodleUrl: '/doodles/doodle-16.svg',
    },
    {
      name: 'Aditya',
      message: 'Really cool Polaroid orbit wall — had to drop a sketch!',
      doodleUrl: '/doodles/doodle-17.svg',
    },
    {
      name: 'Rhea',
      message: 'Every hover and cursor detail hits just right.',
      doodleUrl: '/doodles/doodle-18.svg',
    },
  ],
  // Cycle 3
  [
    {
      name: 'Nikhil',
      message: 'Warm, crisp, and super memorable portfolio experience.',
      doodleUrl: '/doodles/doodle-19.svg',
    },
    {
      name: 'Shreya',
      message: 'Easy favorite UX portfolio in my bookmarks right now.',
      doodleUrl: '/doodles/doodle-20.svg',
    },
    {
      name: 'Harsh',
      message: 'Captured some great layout inspiration here today!',
      doodleUrl: '/doodles/doodle-21.svg',
    },
    {
      name: 'Anjali',
      message: 'Clean system thinking and playful visual balance.',
      doodleUrl: '/doodles/doodle-22.svg',
    },
    {
      name: 'Kiran',
      message: 'Love the case study breakdown from research to iteration.',
      doodleUrl: '/doodles/doodle-23.svg',
    },
    {
      name: 'Pooja R.',
      message: 'Had to leave a quick sketch before heading out — awesome work!',
      doodleUrl: '/doodles/doodle-24.svg',
    },
  ],
  // Cycle 4
  [
    {
      name: 'Varun',
      message: 'Celebrating great design craft — this portfolio stands out immediately.',
      doodleUrl: '/doodles/doodle-25.svg',
    },
    {
      name: 'Neha P.',
      message: 'High five from a fellow product designer — clean execution!',
      doodleUrl: '/doodles/doodle-26.svg',
    },
    {
      name: 'Tarun',
      message: 'Found a real gem of a portfolio while browsing today.',
      doodleUrl: '/doodles/doodle-27.svg',
    },
    {
      name: 'Maya',
      message: 'Super thoughtful hierarchy and smooth interactive touches.',
      doodleUrl: '/doodles/doodle-28.svg',
    },
    {
      name: 'Akash',
      message: 'Late-night inspiration scroll paid off. Keep building!',
      doodleUrl: '/doodles/doodle-29.svg',
    },
    {
      name: 'Sneha',
      message: 'Pure creative energy from top to footer — love it!',
      doodleUrl: '/doodles/doodle-30.svg',
    },
  ],
];

const EXTRA_NAMES = [
  'Nikhil V.',
  'Sana K.',
  'Pranav',
  'Isha',
  'Gautam',
  'Tanvi',
  'Vivek',
  'Meghna',
  'Rishabh',
  'Aditi',
  'Surya',
  'Lakshmi',
];

/**
 * Resolve curated 5-day slot overrides for seeded showcase entries so names,
 * dates, and hand-drawn doodles refresh automatically every 5 days.
 */
export function applyFiveDayRotation(entry, nowMs = Date.now()) {
  if (!entry || typeof entry.id !== 'string') return entry;
  const seedMatch = /-seed0([1-6])$/.exec(entry.id);
  if (!seedMatch) return entry;

  const slotIndex = Number(seedMatch[1]) - 1; // 0..5
  const elapsedMs = Math.max(0, nowMs - CYCLE_EPOCH_UTC_MS);
  const cycleIndex = Math.floor(elapsedMs / FIVE_DAYS_MS);
  const cycleStartMs = CYCLE_EPOCH_UTC_MS + cycleIndex * FIVE_DAYS_MS;

  const batch = DOODLE_CYCLES[cycleIndex % DOODLE_CYCLES.length];
  const card = batch[slotIndex];
  const offsetHours = SLOT_OFFSET_HOURS[slotIndex] ?? slotIndex * 20;
  const createdAt = new Date(cycleStartMs - offsetHours * 60 * 60 * 1000).toISOString();

  // After all 5 distinct cycles pass (day 25+), vary visitor names too
  const name =
    cycleIndex >= DOODLE_CYCLES.length
      ? EXTRA_NAMES[(cycleIndex * 6 + slotIndex) % EXTRA_NAMES.length]
      : card.name;

  return {
    ...entry,
    name,
    message: card.message,
    doodleUrl: card.doodleUrl,
    createdAt,
  };
}
