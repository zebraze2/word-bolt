// Word Bolt — picks wrong choices for the longer words: real words he can read that are one sound away. Pure module.
export const units = w => w.match(/sh|ch|th|ck|ss|oo|[a-z]/g);
// pairs that sound the same or nearly the same when said out loud
const TOO_CLOSE = [['i', 'e'], ['a', 'e'], ['d', 't'], ['th', 'f']];
const nasal = u => u === 'n' || u === 'm';
export function tooClose(a, b) {
  const x = units(a), y = units(b);
  if (x.length !== y.length) return false;
  const d = x.map((u, i) => i).filter(i => x[i] !== y[i]);
  if (d.length !== 1) return false;
  const i = d[0], pair = TOO_CLOSE.findIndex(p => p.includes(x[i]) && p.includes(y[i]));
  if (pair < 0) return false;
  if (pair < 2) return nasal(x[i + 1]);                       // pin/pen, sand/send
  if (pair === 2) return i === x.length - 1 && i > 1;         // bend/bent, mend/meant
  return true;
}
function dist(a, b) {
  const x = units(a), y = units(b), m = Array.from({ length: x.length + 1 }, (_, i) => [i]);
  for (let j = 0; j <= y.length; j++) m[0][j] = j;
  for (let i = 1; i <= x.length; i++) for (let j = 1; j <= y.length; j++) m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (x[i - 1] !== y[j - 1]));
  return m[x.length][y.length];
}
// best first: one sound different, then two sounds different but starting or ending alike
export function nearWords(word, pool) {
  return pool.filter(p => p !== word && !tooClose(word, p)).map(p => {
    const a = units(word), b = units(p), d = dist(word, p);
    const alike = (a[0] === b[0]) + (a.at(-1) === b.at(-1));
    return { p, s: d * 3 - alike + (Math.abs(p.length - word.length) > 1 ? 2 : 0), d };
  }).filter(x => x.d <= 2 || x.s <= 8).sort((a, b) => a.s - b.s).slice(0, 7).map(x => x.p);
}
// words that can only be told apart by reading the two-consonant part: hand / had, stop / top, truck / tuck
const vowelAt = us => us.findIndex(u => u === 'oo' || /^[aeiou]$/.test(u));
export function clusterWords(word, pool) {
  const a = units(word), v = vowelAt(a), out = new Set();
  for (const p of pool) {
    if (p === word || tooClose(word, p)) continue;
    const b = units(p), n = vowelAt(b), eq = (x, y) => x.join() === y.join();
    if (dist(word, p) > 2) continue;
    if (a.length - v > 2 && eq(a.slice(0, v + 1), b.slice(0, n + 1))) out.add(p);                                 // same start, other ending
    if (v > 1 && eq(a.slice(v), b.slice(n)) && b.slice(0, n).some(u => a.slice(0, v).includes(u))) out.add(p);     // same ending, shares part of the start
  }
  return [...out].sort((x, y) => dist(word, x) - dist(word, y)).slice(0, 4);
}
