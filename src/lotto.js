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
