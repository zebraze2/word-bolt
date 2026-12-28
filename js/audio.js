// Voice clips (pre-recorded) + tiny synth sound effects, all through one AudioContext.
const GAP_MS = 650;          // clear pause between spoken pieces
const TEST = new URLSearchParams(location.search).has('test');
let ctx, master;
const buffers = {};
let seq = 0, current = null;

export const wait = ms => new Promise(r => setTimeout(r, TEST ? Math.min(ms, 30) : ms));

// the iPad pauses sound when he leaves the app; wake it when he comes back or taps
const wake = () => { if (ctx && ctx.state !== 'running' && !document.hidden) ctx.resume().catch(() => {}); };
document.addEventListener('visibilitychange', wake);
document.addEventListener('pointerdown', wake, true);

// decoded sound takes a lot of memory on an iPad, so each fight lets go of the words the last one used
export function dropAudio(keep) {
  for (const id of Object.keys(buffers)) if (/^(w_|p_(intro|gear|buy)_)/.test(id) && !keep.includes(id)) delete buffers[id];
}
export async function initAudio(ids) {
  ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
  // Waking the sound can hang (another app has the speaker, or the page is hidden). Loading doesn't need it, so never wait long.
  if (ctx.state !== 'running') await Promise.race([ctx.resume().catch(() => {}), wait(400)]);
  if (!master) { master = ctx.createGain(); master.connect(ctx.destination); }
  // a few at a time: asking for hundreds at once can make the browser drop some
  const todo = ids.filter(id => !buffers[id]);
  await Promise.all(Array.from({ length: AT_ONCE }, async () => {
    while (todo.length) { const id = todo.shift(); await (loading[id] ||= load(id).finally(() => delete loading[id])); }
  }));
}
const AT_ONCE = 10, loading = {};
async function load(id) {
  if (buffers[id]) return;
  const url = id.startsWith('ph_') ? `audio/phonics/${id.slice(3)}.m4a` : `audio/${id}.m4a`;
  for (let tries = 0; tries < 3 && !buffers[id]; tries++) {   // retry: a dropped request shouldn't silence a word
    try {
      const r = await fetch(url);
      if (r.ok) buffers[id] = await ctx.decodeAudioData(await r.arrayBuffer());
      else break;
    } catch (e) { await wait(200); }
  }
}

function playOne(id) {
  return new Promise(res => {
    const b = buffers[id];
    (window.__voiceLog ||= []).push(id + (b ? '' : ' (missing)'));
    if (!b || TEST) { setTimeout(res, TEST ? 10 : 300); return; }
    const s = ctx.createBufferSource();
    s.buffer = b; s.connect(master);
    // Always finish, even if the voice is cut off or the iPad pauses sound: the game waits on this.
    const done = () => { clearTimeout(late); if (current?.done === done) current = null; res(); };
    const late = setTimeout(done, b.duration * 1000 + 1500);
    s.onended = done;
    current = { s, done }; s.start();
  });
}

export function stopVoice() {
  seq++;
  if (current) { const { s, done } = current; try { s.onended = null; s.stop(); } catch (e) {} done(); }
}

// say('p_intro') or say('ph_m', 'ph_o', 'ph_p', 'w_mop', {gap: 450})
export async function say(...ids) {
  const opt = ids.length && typeof ids[ids.length - 1] === 'object' ? ids.pop() : {};
  stopVoice();
  const my = seq;
  // a number in the list is a pause of that many ms instead of the usual gap
  for (let i = 0; i < ids.length; i++) {
    if (my !== seq) return false;
    if (typeof ids[i] === 'number') { await wait(ids[i]); continue; }
    await playOne(ids[i]);
    if (i < ids.length - 1 && typeof ids[i + 1] !== 'number') await wait(opt.gap ?? GAP_MS);
  }
  return my === seq;
}

// ---- sound effects ----
function tone(type, f0, f1, dur, vol = .2, delay = 0) {
  if (!ctx || TEST) return;
  const t = ctx.currentTime + delay;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + .02);
}
function noise(dur, vol = .25) {
  if (!ctx || TEST) return;
  const n = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate), d = n.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
  const s = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter();
  f.type = 'lowpass'; f.frequency.value = 1400; g.gain.value = vol;
  s.buffer = n; s.connect(f); f.connect(g); g.connect(master); s.start();
}
export const sfx = {
  chime() { tone('sine', 660, 660, .14, .18); tone('sine', 880, 880, .14, .18, .09); tone('sine', 1320, 1320, .25, .16, .18); },
  spark() { tone('triangle', 500, 1600, .25, .15); },
  buzz() { tone('square', 180, 140, .22, .08); },
  nope() { tone('square', 220, 200, .1, .06); tone('square', 180, 170, .12, .06, .11); },
  hit() { noise(.25, .35); tone('sawtooth', 300, 60, .25, .12); },
  zap() { tone('sawtooth', 1200, 200, .45, .1); tone('square', 900, 150, .45, .05, .05); },
  whoosh() { noise(.4, .18); tone('sine', 300, 120, .4, .08); },
  splat() { noise(.35, .3); tone('sine', 160, 60, .3, .2); },
  boing() { tone('sine', 200, 700, .3, .2); },
  heal() { tone('sine', 523, 1046, .4, .15); },
  win() { [523, 659, 784, 1046].forEach((f, i) => tone('triangle', f, f, .3, .15, i * .13)); },
};
