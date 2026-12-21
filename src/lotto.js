export const GAMES = [
  { name: "Lotto 6/42", pick: 6, max: 42 },
  { name: "Mega 6/45", pick: 6, max: 45 },
  { name: "Super 6/49", pick: 6, max: 49 },
  { name: "Grand 6/55", pick: 6, max: 55 },
  { name: "Ultra 6/58", pick: 6, max: 58 },
];

// Unbiased random integer from 0 to n - 1
function randomInt(n) {
  const limit = Math.floor(2 ** 32 / n) * n;
  const buf = new Uint32Array(1);
  do {
    crypto.getRandomValues(buf);
  } while (buf[0] >= limit);
  return buf[0] % n;
}

function draw({ pick, max }) {
  const pool = Array.from({ length: max }, (_, i) => i + 1);
  const picked = [];
  while (picked.length < pick) {
    picked.push(pool.splice(randomInt(pool.length), 1)[0]);
  }
  return picked.sort((a, b) => a - b);
}

export const drawSets = (game, count) =>
  Array.from({ length: count }, () => draw(game));

export const pad = (n) => String(n).padStart(2, "0");

// Easter egg: Seven Clover Tap

// Returns a function that is true on every 7th quick tap.
// A pause longer than maxGap milliseconds restarts the count.
export function createTapCounter(tapsNeeded = 7, maxGap = 1500) {
  let taps = 0;
  let lastTap = 0;

  return function tap() {
    const now = Date.now();
    taps = now - lastTap < maxGap ? taps + 1 : 1;
    lastTap = now;

    if (taps < tapsNeeded) return false;
    taps = 0;
    return true;
  };
}

// Positions and timing for the falling clovers
export const CLOVERS = Array.from({ length: 24 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  delay: `${(i % 8) * 0.15}s`,
  duration: `${2.2 + (i % 5) * 0.3}s`,
}));
