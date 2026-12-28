import { WORDS, poolOf, swapsOf, swapWords, MIX_PICS, PAIRS, PAIR_PICS, pairOf, U_SWAPS, units, unitClip, wordSounds, SOUND_CLIPS, ZONES, ROBOTS, HAZARDS, CARDS, START_DECK, HEARTS, WORDS_PER_TURN, HAND_SIZE,
  starsFor, clipsFor, poolFor, CLIPS } from './data.js';
import { TOWER, TOWER_WORDS, wordsUpTo } from './levels.js';
import { nearWords, clusterWords, tooClose } from './near.js';
import { BOLT, HEART, STAR, LOCK, botMarkup, CARD_ART, FX_ICON, PICS, heroMarkup, GEAR, SCENES, ITEMS, ITEM, COIN, BLASTERS, itemPic, TRICKS, topOf, LEAF_ATTACK } from './art.js';
import { initAudio, dropAudio, say as speak, stopVoice, sfx, wait as pause } from './audio.js';

const $ = s => document.querySelector(s);
const SVGNS = 'http://www.w3.org/2000/svg';
const params = new URLSearchParams(location.search);
const COMEBACK = 2;   // a missed word comes back this many questions later
const REVIEW_EVERY = 4;   // on the 3rd robot and boss of a floor, every 4th question is an older vowel
const COINS_PER_STAR = 3;

// Leaving a fight: everything that fight was still waiting for simply never continues.
let fightNo = 0;
const live = p => { const n = fightNo; return p.then(v => n === fightNo ? v : new Promise(() => {})); };
const wait = ms => live(pause(ms));
const say = (...a) => live(speak(...a));

// ---------- save (only ever add fields; never rename or drop keys) ----------
const KEY = 'wb-save' + (params.get('save') ? '-' + params.get('save') : '');
function loadSave() {
  for (const k of [KEY, KEY + '-backup']) {
    try { const j = JSON.parse(localStorage.getItem(k)); if (j && j.v) return { gear: [], wear: {}, coins: 0, ...j }; } catch (e) {}
  }
  return { v: 1, stars: {}, deck: START_DECK.slice(), words: {}, sawMap: false, unlocked: false, gear: [], wear: {}, coins: 0 };
}
// Wins are also kept on their own, and only ever go up. If an old copy of the game is still open in another tab
// and writes over the save, the wins are still here.
const WINS = KEY + '-wins';
const readWins = () => { try { return JSON.parse(localStorage.getItem(WINS)) || {}; } catch (e) { return {}; } };
const save = loadSave();
function addWins() {
  for (const [id, n] of Object.entries(readWins())) if (n > (save.stars[id] || 0)) save.stars[id] = n;
}
addWins();
function persist() {
  addWins();
  try { localStorage.setItem(WINS, JSON.stringify(save.stars)); } catch (e) {}
  const j = JSON.stringify(save);
  try { localStorage.setItem(KEY, j); localStorage.setItem(KEY + '-backup', j); } catch (e) {}
}
// Fixing a robot always counts. Stars are a score he can come back and raise, never a gate.
const beaten = r => (save.stars[r.id] || 0) >= 1;
const nextRobot = () => ROBOTS.find(r => !beaten(r));
// what the green button plays: the next new one, or once all are beaten, the one with the fewest stars (not the last one again)
const goRobot = () => nextRobot() || ROBOTS.filter(r => r.id !== save.lastPlayed).sort((a, b) => save.stars[a.id] - save.stars[b.id])[0];
// A fight he leaves is kept, so he picks up where he was. Winning clears it.
const KEEP = ['hearts', 'botHp', 'sparks', 'hazard', 'told', 'phase2', 'turn', 'asked', 'used', 'lastWord', 'stats', 'retry'];
function keepFight() {
  if (S.botHp <= 0) return;
  (save.fights ||= {})[S.robot.id] = JSON.parse(JSON.stringify(Object.fromEntries(KEEP.map(k => [k, S[k]]))));
  persist();
}
// Gear came in after some robots were already fixed: hand over anything he earned but never got.
let gaveOldGear = false;
const giveGear = () => ROBOTS.forEach(r => {
  if (r.gear && beaten(r) && !save.gear.includes(r.gear)) {
    const g = GEAR[r.gear];
    save.gear.push(r.gear); save.wear[g.slot] = g.value; gaveOldGear = true;
  }
});
giveGear();
persist();
if (gaveOldGear) { save.newGear = true; persist(); }
const playable = r => save.unlocked || params.has('unlock') || beaten(r) || r === nextRobot();

// ---------- battle state ----------
const S = {};
let busy = false, firstFind = true, firstCards = true, firstRead = true;

// ---------- rendering ----------
function renderHearts() {
  $('#hearts').innerHTML = Array.from({ length: HEARTS }, (_, i) => HEART(i < S.hearts ? '#E2483D' : '#C6D3E6')).join('');
}
function renderBotHp() { $('#bothp i').style.width = Math.max(0, S.botHp / S.robot.hp * 100) + '%'; }
function renderSparks() {
  $('#sparks').innerHTML = Array.from({ length: WORDS_PER_TURN }, (_, i) => `<span class="slot${i < S.sparks ? ' on' : ''}">${BOLT}</span>`).join('');
}
// a floor's letter, or for a mix, each vowel in its own floor's color
const VCOLOR = Object.fromEntries(ZONES.map(z => [z.id, z.color]));
const badge = (v, id = '') => Array.isArray(v)
  ? v.length === 1 ? `<span class="badge word"${id && ` id="${id}"`} style="background:#0E9AA7">${v[0]}</span>`
    : `<span class="badge multi pairs n${v.length}"${id && ` id="${id}"`}>${v.map(c => `<b style="background:#0E9AA7">${c}</b>`).join('')}</span>`
  : v.length === 1 || v === 'mix'
  ? `<span class="badge${v === 'mix' ? ' word' : ''}"${id && ` id="${id}"`} style="background:${v === 'mix' ? '#8B5CF6' : VCOLOR[v]}">${v}</span>`
  : `<span class="badge multi n${v.length}"${id && ` id="${id}"`}>${[...v].map(c => `<b style="background:${VCOLOR[c]}">${c}</b>`).join('')}</span>`;
// the forest and oo floors: "-nd", "st-", or "oo" with a moon or a book to say which oo it is
function zoneBadge(z, id = '') {
  if (!TOWER.includes(z)) return badge(z.tiles || z.label, id);
  const pics = { moon: ['moon'], book: ['book'], both: ['moon', 'book'] }[z.icon] || [];
  return `<span class="badge multi tiles n${z.tiles.length}"${id && ` id="${id}"`}>${z.tiles.map((t, i) => `<b style="background:${z.color}">${t}${t === 'oo' && (z.icon !== 'both' || z.tiles[1] === 'oo') ? `<i>${PICS[pics[i]]}</i>` : ''}</b>`).join('')}</span>`;
}
function renderZoneBar(r) {
  $('#zonebadge').outerHTML = TOWER.includes(r.zone) ? zoneBadge(r.zone, 'zonebadge') : badge(r.pairs || r.vowels || r.zone.label, 'zonebadge');
  $('#dots').innerHTML = r.zone.robots.map(x => `<i class="${x === r ? 'now' : beaten(x) ? 'done' : ''}"></i>`).join('');
  $('#botname').textContent = r.name;
}
function cardHTML(name) {
  const c = CARDS[name];
  const fx = [];
  if (c.dmg) fx.push(`${FX_ICON.dmg}${c.dmg}`);
  if (c.dodge) fx.push(FX_ICON.dodge);
  if (c.heal) fx.push(FX_ICON.heal);
  if (c.stun) fx.push(FX_ICON.stun);
  if (c.clears) fx.push(`<svg viewBox="-30 -30 60 60">${TRICKS[c.clears].icon}<path d="M-22 -22 L22 22" stroke="#1F9D6A" stroke-width="7" stroke-linecap="round"/></svg>`);
  return `<button class="card ${c.kind}" data-card="${name}"><span class="cost">${BOLT.replace('<path', '<path fill="#1D2433"').repeat(c.cost)}</span>
    <span class="pic">${CARD_ART[name]}</span><span class="nm">${name}</span><span class="fx">${fx.join(' ')}</span></button>`;
}
function float(text, x, y, color) {
  const t = document.createElementNS(SVGNS, 'text');
  t.setAttribute('x', x); t.setAttribute('y', y); t.setAttribute('text-anchor', 'middle');
  t.setAttribute('fill', color); t.setAttribute('class', 'floater'); t.textContent = text;
  $('#floaters').appendChild(t); setTimeout(() => t.remove(), 1200);
}
function anim(sel, cls, ms) {
  const el = typeof sel === 'string' ? $(sel) : sel; el.classList.remove(cls); void el.getBBox?.();
  el.classList.add(cls); return live(pause(ms).then(() => el.classList.remove(cls)));
}
function drawBot(r) {
  // tall hats and horns must fit under the top of the scene; bosses stand closer, so they can be bigger
  const tall = r.look.extra || r.look.monster;
  const top = topOf(r.look), feet = r.boss && tall ? 374 : 342;
  const f = Math.min(1.72 * r.look.size, tall ? (feet - 6) / (182 - top) : 9);
  const g = $('#botInner');
  g.innerHTML = botMarkup(r.look);
  g.setAttribute('transform', `translate(${740 - 75 * f},${feet - 182 * f}) scale(${f})`);
}
function renderHero() {
  $('#heroInner').innerHTML = heroMarkup(save.wear);
  $('#blast').setAttribute('stroke', (BLASTERS[save.wear.gauntlet] || BLASTERS.spark).beam);
}
const heroSvg = (w, cls = '') => `<svg class="${cls}" viewBox="-6 -14 150 172">${heroMarkup(w)}</svg>`;
function setScene(r) { $('#bg').innerHTML = SCENES[r.scene].svg; }
// two doors slide shut, the world changes behind them, then they open
async function doorWipe(change) {
  const w = $('#wipe');
  w.className = ''; w.hidden = false; void w.offsetWidth;
  w.className = 'closing'; sfx.whoosh();
  await wait(550);
  change();
  await wait(250);
  w.className = 'opening'; sfx.whoosh();
  await wait(650);
  w.hidden = true; w.className = '';
}
function setBotLook(mode) {
  const happy = mode === 'happy';
  document.querySelectorAll('#bot .pupil, #bot .antenna').forEach(e => e.setAttribute('fill', happy ? '#3BD48B' : '#FF5A4E'));
  document.querySelectorAll('#bot .glitch').forEach(e => e.style.opacity = happy ? 0 : 1);
  document.querySelectorAll('#bot .heart').forEach(e => e.style.opacity = happy ? 1 : 0);
  document.querySelectorAll('#bot .crack').forEach(e => e.style.opacity = !happy && S.phase2 ? 1 : 0);
  $('#intent').style.opacity = happy ? 0 : 1;
}
// put a trick (oil, snow, rat, bugs) in the scene, or take it away with null
function setHazard(h) {
  S.hazard = h;
  if (h) $('#hazard').innerHTML = TRICKS[h].art;
  $('#hazard').style.opacity = h ? 1 : 0;
}
function setIntent() {
  const list = S.phase2 ? S.robot.phase2 : S.robot.intents;
  S.intent = list[(S.turn - 1) % list.length];
  const trick = TRICKS[S.intent];
  $('#intentZap').style.opacity = trick ? 0 : 1;
  $('#intentTrick').innerHTML = trick ? trick.icon : '';
  $('#intent rect').setAttribute('stroke', trick ? trick.edge : '#E2483D');
  $('#intentN').textContent = S.intent === 'z2' ? 2 : 1;
  $('#intent').style.opacity = 1;
}

// ---------- questions ----------
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.random() * a.length | 0];
function freshTarget(pool) {
  let p = pool.filter(w => !S.used.includes(w) && w !== S.lastWord);
  if (!p.length) { S.used = []; p = pool.filter(w => w !== S.lastWord); }
  const t = S.forced && pool.includes(S.forced) ? S.forced : pick(p); S.used.push(t); S.lastWord = t; return t;
}
function fromSets(sets) {
  const target = freshTarget(sets.flat());
  const set = sets.find(s => s.includes(target));
  return { target, choices: shuffle([target, ...shuffle(set.filter(w => w !== target)).slice(0, 2)]) };
}
// one wrong choice changes the start, the other changes the end
function mixed(pool) {
  const target = freshTarget(pool);
  const others = pool.filter(w => w !== target);
  const startDiff = others.filter(w => w.slice(1) === target.slice(1));
  const endDiff = others.filter(w => w.slice(0, 2) === target.slice(0, 2));
  const d = [];
  if (startDiff.length) d.push(pick(startDiff));
  if (endDiff.length) d.push(pick(endDiff));
  while (d.length < 2) { const w = pick(others); if (!d.includes(w)) d.push(w); }
  return { target, choices: shuffle([target, ...d]) };
}
// Only the middle changes (hot / hat). With two vowels, the third choice changes one other letter,
// so he can't win just by spotting the two that match.
function vowelMix(vs) {
  const pool = swapWords(vs);
  const target = freshTarget(pool);
  const d = shuffle(swapsOf(target, vs)).slice(0, 2);
  const near = pool.filter(w => w !== target && !d.includes(w));
  const close = near.filter(w => [0, 1, 2].filter(i => w[i] === target[i] || w[i] === d[0][i]).length === 3 || (w[0] === target[0]) !== (w[2] === target[2]));
  while (d.length < 2) { const w = pick(close.length ? close : near); if (!d.includes(w)) d.push(w); }
  return { target, choices: shuffle([target, ...d]) };
}
// short u against the other vowels (cut / cat, bug / big / bag). Mostly u is the answer, but not always.
function uMix() {
  const all = Object.keys(U_SWAPS), back = S.forced;
  let u = back && (U_SWAPS[back] ? back : all.find(w => U_SWAPS[w].includes(back)));
  if (!u) { const p = all.filter(w => !S.used.includes(w) && w !== S.lastU); u = pick(p.length ? p : all); }
  S.lastU = u; S.used.push(u);
  const others = shuffle([...U_SWAPS[u]]);
  if (back && back !== u) others.sort((a, b) => (b === back) - (a === back));
  const choices = [u, ...others.slice(0, 2)];
  const target = back && choices.includes(back) ? back : Math.random() < .65 ? u : others[0];
  S.lastWord = target;
  return { target, choices: shuffle(choices) };
}
// sh, ch, th, ck: each word has its own wrong choices, picked to look or sound close
function pairQ(pairs, only) {
  const near = Object.assign({}, ...pairs.map(p => PAIRS[p]));
  const target = freshTarget(only || Object.keys(near));
  const others = shuffle([...near[target]]).slice(0, 2);
  // sometimes the plain word is the answer (sip, not ship), so "tap the longest one" never works
  const plain = others.find(w => !pairOf(w) && w !== S.lastPlain);
  if (plain && !S.forced && Math.random() < PLAIN_SHARE) { S.lastWord = S.lastPlain = plain; return { target: plain, choices: shuffle([target, ...others]) }; }
  return { target, choices: shuffle([target, ...others]) };
}
const PLAIN_SHARE = .35;
// The longer words: the wrong choices are real words he can read that are one sound away (nest / net / best).
// About a third of the time one of those is the answer instead, so he can't win by looking for the new spelling.
function nearQ(r, only) {
  const target = freshTarget(only || r.words), near = shuffle(nearWords(target, poolFor(r)).slice(0, 5));
  // one wrong choice always tests the new part (hand / had), when there is such a word
  const d = [pick(clusterWords(target, poolFor(r))) || near[0]];
  for (const w of near) if (d.length < 2 && w !== d[0] && !tooClose(w, d[0])) d.push(w);
  while (d.length < 2) { const w = pick(poolFor(r)); if (w !== target && !d.includes(w) && !tooClose(w, target) && !tooClose(w, d[0])) d.push(w); }
  const choices = shuffle([target, ...d]);
  if (!only && d[0] !== S.lastPlain && Math.random() < PLAIN_SHARE) { S.lastWord = S.lastPlain = d[0]; return { target: d[0], choices }; }
  return { target, choices };
}
// words from earlier new floors, leaning toward the ones he has missed; on the very first, the two-letter sounds
function nearReview(r) {
  const i = TOWER.indexOf(r.zone);
  if (!i) return pairQ([pick(Object.keys(PAIRS))]);
  const score = w => { const s = save.words[w]; return s ? s.ok / s.n : .8; };
  const old = shuffle(wordsUpTo(TOWER[i - 1].id).filter(w => !r.words.includes(w) && !S.used.includes(w))).slice(0, 5).sort((a, b) => score(a) - score(b));
  return old.length ? nearQ(r, [old[0]]) : nearQ(r);
}
// asks a missed word again, whichever floor it came from
const askBack = w => pairOf(w) ? pairQ([pairOf(w)]) : mixed(poolOf(w[1]));
function picture(sets) {
  const all = [...new Set(sets.flat())];
  const target = freshTarget(all);
  const set = sets.find(s => s.includes(target));
  const d = shuffle(set.filter(w => w !== target)).slice(0, 2);
  while (d.length < 2) { const w = pick(all); if (w !== target && !d.includes(w)) d.push(w); }
  return { target, choices: shuffle([target, ...d]), pic: true };
}
// an older vowel, leaning toward the words he has missed most
function review(r) {
  if (r.pairs) {   // the two-letter sounds he has met so far, or short u at the start of the floor
    const met = Object.keys(PAIRS).slice(0, Object.keys(PAIRS).indexOf(r.pairs[0]));
    return met.length ? pairQ([pick(met)]) : mixed(poolOf('u'));
  }
  const old = 'oiaeu'.slice(0, 'oiaeu'.indexOf(r.zone.id));
  const v = pick([...old]);
  const score = w => { const s = save.words[w]; return s ? s.ok / s.n : .8; };
  S.forced = shuffle(poolOf(v).filter(w => !S.used.includes(w))).slice(0, 4).sort((a, b) => score(a) - score(b))[0] || null;
  return mixed(poolOf(v));
}
function nextQuestion() {
  const r = S.robot, m = r.mode, k = S.asked++;
  // a word he missed a little while ago comes back, so he gets to fix it
  const due = S.retry.findIndex(x => x.due <= k);
  const back = due >= 0 ? S.retry.splice(due, 1)[0].word : null;
  S.forced = back;
  let q;
  if (m === 'near' || m === 'nearboss') {
    q = back ? nearQ(r, [back]) : m === 'nearboss' && k % 3 === 2 ? picture(r.pics) : m === 'near' && k % REVIEW_EVERY === 3 ? nearReview(r) : nearQ(r);
  } else if (m === 'vowel' || m === 'final') {
    q = m === 'final' && k % 3 === 2 && !back ? picture(MIX_PICS)
      : back && !swapWords(r.vowels).includes(back) ? mixed(poolOf(back[1])) : vowelMix(r.vowels);
  } else if (m === 'pair' || m === 'pairboss') {
    q = back ? askBack(back) : m === 'pairboss' && k % 3 === 2 ? picture(r.pics)
      : m === 'pair' && k % REVIEW_EVERY === 3 ? review(r) : pairQ(r.pairs, r.only);
  } else if (m === 'umix') q = uMix();
  else if (m === 'boss' && r.zone.id === 'u' && !back && k % 3 === 1) q = uMix();
  else if (m === 'first') q = fromSets(WORDS[r.zone.id].first);
  else if (m === 'last') q = fromSets(WORDS[r.zone.id].last);
  else if (back) q = mixed(poolOf(back[1]));
  else if (m === 'boss' && k % 3 === 2) q = picture(WORDS[r.zone.id].pics);
  else if (r.zone.id !== 'o' && k % REVIEW_EVERY === 1) q = review(r);
  else q = mixed(poolOf(r.zone.id));
  q.again = q.target === back;
  S.forced = null;
  return q;
}

function flySpark(fromEl) {
  const slot = $('#sparks').children[S.sparks];
  if (!slot) return wait(0);
  const a = fromEl.getBoundingClientRect(), b = slot.getBoundingClientRect();
  const f = document.createElement('div');
  f.className = 'flyer'; f.innerHTML = BOLT.replace('<path', '<path fill="#FFC531" stroke="#C98D00" stroke-width="1"');
  f.style.left = (a.left + a.width / 2 - 17) + 'px'; f.style.top = (a.top + a.height / 2 - 21) + 'px';
  document.body.appendChild(f);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  const an = f.animate([{ transform: 'translate(0,0) scale(1)' }, { transform: `translate(${dx * .5}px,${dy - 120}px) scale(1.6)` }, { transform: `translate(${dx}px,${dy}px) scale(1)` }],
    { duration: 650, easing: 'ease-in-out' });
  return live(new Promise(r => { an.onfinish = () => { f.remove(); r(); }; setTimeout(() => { f.remove(); r(); }, 900); }));
}

const letters = w => units(w).map(ch => `<span class="l">${ch}</span>`).join('');
async function soundOut(el, word) {
  await live(initAudio(['w_' + word]));
  el.classList.add('teach');
  await say('p_sound');
  const ls = el.querySelectorAll('.l');
  const us = units(word);
  for (let i = 0; i < us.length; i++) {
    ls.forEach(l => l.classList.remove('lit')); ls[i].classList.add('lit');
    await say(unitClip(us[i], word));
    await wait(380);
  }
  ls.forEach(l => l.classList.add('lit'));
  await say('w_' + word);
  ls.forEach(l => l.classList.remove('lit'));
}

// The first two on each floor model the word: "mop … m … o … p … mop". No letters light up, so he still has to
// match the sounds to the letters himself. After that he only hears the word; a miss still gets sounded out (soundOut).
const sayWord = async word => { await live(initAudio(['w_' + word])); return S.robot.soundsOut ? say('w_' + word, 800, ...wordSounds(word), 800, 'w_' + word, { gap: 450 }) : say('w_' + word); };
// a brand new sound: show it big, hear it, then hear it in a word
async function teachSound(r) {
  const [u, word] = r.teach;
  if (r.words) return teachBlend(u, word, r.longTalk);
  const box = $('#newsound');
  box.innerHTML = `<b>${u}</b>${PICS[word] ? `<span class="pic">${PICS[word]}</span>` : ''}<span class="w">${letters(word)}</span>`;
  box.hidden = false; sfx.boing();
  const lit = on => box.querySelectorAll('.w .l').forEach((l, i) => l.classList.toggle('lit', on && units(word)[i] === u));
  await say(unitClip(u, word) === 'ph_th-voiced' ? 'p_new_way' : u.length > 1 ? 'p_new_pair' : 'p_new');
  await say(unitClip(u, word), 700, unitClip(u, word));
  await wait(400);
  box.classList.add('word'); lit(true);
  await say('w_' + word, 700, unitClip(u, word), 700, 'w_' + word);
  await wait(500);
  box.hidden = true; box.classList.remove('word');
}

// two sounds that go together: show them, say each one, then hear them in a word. oo is still one sound, said its own way.
async function teachBlend(u, word, long) {
  const box = $('#newsound'), us = units(u), all = units(word), at = all.findIndex((_, i) => us.every((x, k) => all[i + k] === x));
  box.innerHTML = `<b>${letters(u)}</b>${PICS[word] ? `<span class="pic">${PICS[word]}</span>` : ''}<span class="w">${letters(word)}</span>`;
  box.hidden = false; sfx.boing();
  await live(initAudio(['w_' + word]));
  const big = box.querySelectorAll('b .l'), small = box.querySelectorAll('.w .l');
  if (long) await say('p_new_long');
  const oo = u === 'oo';
  await say(!oo ? 'p_new_blend' : unitClip(u, word) === 'ph_oo-book' && word === 'book' ? 'p_new_way' : 'p_new_pair');
  for (let turn = 0; turn < 2; turn++) {
    for (let i = 0; i < us.length; i++) { big[i].classList.add('on'); await say(unitClip(us[i], word)); await wait(oo ? 500 : 180); big[i].classList.remove('on'); }
    await wait(350);
  }
  box.classList.add('word'); us.forEach((_, k) => small[at + k].classList.add('lit'));
  await say('w_' + word, 700, ...us.map(x => unitClip(x, word)), 700, 'w_' + word, { gap: 250 });
  await wait(500);
  box.hidden = true; box.classList.remove('word');
}

function recordAnswer(word, first, again) {
  if (again) {
    // a comeback word: reading it right this time fixes the earlier miss for his stars
    const old = S.stats.find(s => s.word === word && !s.first && !s.fixed);
    if (old && first) old.fixed = true;
  } else S.stats.push({ word, first });
  if (!first && !S.retry.some(x => x.word === word)) S.retry.push({ word, due: S.asked + COMEBACK - 1 });
  const w = save.words[word] ||= { n: 0, ok: 0 };
  w.n++; if (first) w.ok++;
  keepFight();
}

function ask({ target, choices, pic, again }) {
  const box = $('#choices'), rw = $('#readword');
  box.innerHTML = choices.map(w => `<button class="choice${pic ? ' pic' : choices.some(c => c.length > 4) ? ' long xl' : choices.some(c => c.length > 3) ? ' long' : ''}" data-w="${w}">${pic ? PICS[w] : letters(w)}</button>`).join('');
  rw.hidden = !pic; $('#say').hidden = !!pic;
  rw.classList.remove('teach'); rw.classList.toggle('long', target.length > 3); rw.classList.toggle('xl', target.length > 4);
  const ready = initAudio(choices.map(w => 'w_' + w));   // the longer words load as they come up
  if (pic) rw.innerHTML = letters(target);
  $('#charge').classList.remove('enter'); void box.offsetWidth; $('#charge').classList.add('enter');
  let missed = false;
  (async () => {
    await live(ready);
    if (pic) { if (firstRead) { firstRead = false; await say('p_read'); } return; }
    if (firstFind) { firstFind = false; if (!await say('p_find')) return; await wait(200); }
    await sayWord(target);
  })();
  $('#say').onclick = () => { if (!busy) sayWord(target); };
  return new Promise(resolve => {
    box.onclick = async e => {
      const b = e.target.closest('.choice');
      if (!b || busy || b.disabled) return;
      if (b.dataset.w === target) {
        busy = true; stopVoice();
        b.classList.remove('teach'); b.classList.add('hit'); sfx.chime();
        if (pic) say('w_' + target);
        await flySpark(b); sfx.spark();
        S.sparks++; renderSparks();
        recordAnswer(target, !missed, again);
        if (again && !missed) { float('Fixed it!', 260, 90, '#3BD48B'); await say('p_fixed'); }
        await wait(pic ? 700 : 350);
        busy = false; box.onclick = null; resolve(!missed);
      } else {
        busy = true; missed = true;
        b.classList.add('miss'); b.disabled = true; sfx.buzz();
        await wait(250);
        const right = box.querySelector(`[data-w="${target}"]`);
        if (pic) { await soundOut(rw, target); right.classList.add('teach'); }
        else await soundOut(right, target);
        busy = false;
      }
    };
  });
}

// ---------- phases ----------
async function chargePhase() {
  $('#cards').hidden = true; $('#charge').hidden = false;
  renderSparks();
  while (S.sparks < WORDS_PER_TURN) await ask(nextQuestion());
  $('#charge').hidden = true;
}

function drawHand() {
  S.hand = [];
  for (let i = 0; i < HAND_SIZE; i++) {
    if (!S.draw.length) { S.draw = shuffle(S.discard); S.discard = []; }
    if (S.draw.length) S.hand.push(S.draw.pop());
  }
  // always at least one attack he can afford, and the card that undoes a trick whenever there is one.
  // Swap the card in from the piles (never copy it) so the deck stays the same size.
  const swapIn = (want, slot) => {
    for (const pile of [S.draw, S.discard]) {
      const i = pile.findIndex(want);
      if (i >= 0) { const [c] = pile.splice(i, 1); pile.push(S.hand[slot]); S.hand[slot] = c; return; }
    }
  };
  const isAttack = n => CARDS[n].dmg >= 2 && CARDS[n].cost <= 2;
  if (!S.hand.some(isAttack)) swapIn(isAttack, 0);
  const fix = S.hazard && HAZARDS[S.hazard].card;
  if (fix && !S.hand.includes(fix)) swapIn(n => n === fix, S.hand.length - 1);
}

function markAffordable() {
  let any = false;
  document.querySelectorAll('#hand .card:not(.used)').forEach(el => {
    const ok = CARDS[el.dataset.card].cost <= S.sparks;
    el.classList.toggle('cant', !ok); any ||= ok;
  });
  return any;
}

async function useCard(name) {
  const c = CARDS[name];
  S.sparks -= c.cost; renderSparks();
  say('w_' + name);
  if (c.clears && S.hazard === c.clears) {
    setHazard(null); sfx.heal();
    await wait(700); say('p_clean'); await wait(500);
  }
  if (c.dmg) {
    anim('#hero', 'lunge', 450);
    await wait(150);
    anim('#blast', 'on', 400);
    await wait(250);
    sfx.hit(); anim('#bot', 'shake', 450);
    const dmg = HAZARDS[S.hazard]?.does === 'hide' ? Math.ceil(c.dmg / 2) : c.dmg;
    S.botHp -= dmg; renderBotHp();
    float('-' + dmg, 760, 120, '#E2483D');
    await wait(500);
  }
  if (c.dodge) { S.dodge = true; $('#hero .shield').style.opacity = 1; sfx.boing(); await wait(400); }
  if (c.heal && S.hearts < HEARTS) { S.hearts = Math.min(HEARTS, S.hearts + c.heal); renderHearts(); sfx.heal(); float('+' + c.heal, 260, 110, '#E2483D'); await wait(400); }
  if (c.stun && S.botHp > 0) { S.stun = true; $('#bot').classList.add('dizzy'); $('#intent').style.opacity = .3; await wait(400); }
  // boss gets angry at half health
  if (S.robot.phase2 && !S.phase2 && S.botHp > 0 && S.botHp <= S.robot.hp / 2) {
    S.phase2 = true; setBotLook('glitch');
    sfx.zap(); await anim('#bot', 'shake', 450);
    await say('p_angry');
  }
}

function cardPhase() {
  drawHand();
  $('#charge').hidden = true; $('#cards').hidden = false;
  const hand = $('#hand');
  hand.innerHTML = S.hand.map(cardHTML).join('');
  hand.querySelectorAll('.card').forEach((el, i) => { el.classList.add('deal'); el.style.animationDelay = i * .08 + 's'; });
  markAffordable();
  if (firstCards) { firstCards = false; say('p_cards'); }
  return new Promise(resolve => {
    const finish = won => { hand.onclick = null; $('#done').onclick = null; S.discard.push(...S.hand); resolve(won); };
    $('#done').onclick = () => { if (!busy) { stopVoice(); finish(false); } };
    hand.onclick = async e => {
      const el = e.target.closest('.card');
      if (!el || busy || el.classList.contains('used')) return;
      const name = el.dataset.card;
      if (CARDS[name].cost > S.sparks) { sfx.nope(); el.classList.remove('nope'); void el.offsetWidth; el.classList.add('nope'); return; }
      busy = true;
      el.classList.add('used');
      await useCard(name);
      busy = false; keepFight();
      if (S.botHp <= 0) return finish(true);
      if (!markAffordable()) { await wait(500); finish(false); }
    };
  });
}

async function loseHearts(n) {
  anim('#hero', 'hurt', 500);
  S.hearts -= n; renderHearts();
  float('-' + n, 260, 110, '#E2483D');
  await wait(800);
}

async function robotPhase() {
  $('#cards').hidden = true;
  await wait(400);
  const had = S.hazard;
  if (S.stun) {
    S.stun = false;
    await wait(900);
    $('#bot').classList.remove('dizzy');
  } else if (HAZARDS[S.intent]) {
    await anim('#bot', 'windup', 500);
    sfx.splat(); setHazard(S.intent);
    await wait(500);
    if (!S.told[S.intent]) { S.told[S.intent] = true; await say('p_' + S.intent); }
  } else {
    const n = S.intent === 'z2' ? 2 : 1;
    await anim('#bot', 'windup', 500);
    if (S.robot.zone.forest) { sfx.whoosh(); anim('#leafzap', 'on', 1000); await wait(550); sfx.splat(); }
    else { sfx.zap(); anim('#zap', 'on', 400); await wait(300); }
    if (S.dodge) {
      await anim('#hero', 'hop', 700);
      say('p_dodged');
      await wait(1600);
    } else await loseHearts(n);
  }
  // a trick he left alone from an earlier turn does its work
  if (had && S.hazard === had) {
    const does = HAZARDS[had].does;
    if (does === 'mend' && S.botHp < S.robot.hp) {
      S.botHp = Math.min(S.robot.hp, S.botHp + 2); renderBotHp(); sfx.heal(); float('+2', 760, 120, '#1F9D6A'); await wait(800);
    } else if (does === 'sting') {
      if (!S.told.ouch) { S.told.ouch = true; say({ oil: 'p_slip', bugs: 'p_sting', vines: 'p_ouch_vines', nuts: 'p_ouch_nuts' }[had]); }
      await loseHearts(1);
    }
  }
  if (S.hearts <= 0) {
    S.hearts = HEARTS; renderHearts(); sfx.heal();
    await say('p_recharge');
  }
  S.dodge = false; $('#hero .shield').style.opacity = 0;
}

async function winSeq() {
  $('#cards').hidden = true; $('#charge').hidden = true;
  $('#bot').classList.remove('dizzy');
  S.phase2 = false;
  setBotLook('happy'); sfx.win();
  anim('#bot', 'happy', 1800);
  await say(S.robot.zone.monsters ? 'p_win_m' : 'p_win');
  await wait(300);
}

async function battle(r) {
  // he always has the card that undoes this robot's tricks
  for (const i of new Set([...r.intents, ...(r.phase2 || [])])) {
    const c = HAZARDS[i]?.card;
    if (c && !save.deck.includes(c)) { save.deck.push(c); persist(); }
  }
  const need = [r.intro, ...clipsFor(r), ...Object.keys(CARDS).map(c => 'w_' + c)];
  dropAudio(need);
  const loaded = initAudio(need);
  Object.assign(S, { robot: r, hearts: HEARTS, botHp: r.hp, sparks: 0, deck: save.deck.slice(), draw: shuffle(save.deck.slice()), discard: [], hand: [],
    dodge: false, stun: false, hazard: null, told: {}, phase2: false, turn: 1, asked: 0, used: [], lastWord: null, stats: [], retry: [], forced: null });
  busy = false; $('#back').hidden = true;
  save.lastPlayed = r.id; persist();
  const kept = save.fights?.[r.id];
  if (kept) Object.assign(S, JSON.parse(JSON.stringify(kept)), { botHp: Math.min(kept.botHp, r.hp) });
  setHazard(S.hazard); $('#hero .shield').style.opacity = 0;
  $('#charge').hidden = true; $('#cards').hidden = true;
  await doorWipe(() => {
    setScene(r); renderHero();
    drawBot(r); setBotLook('glitch'); renderZoneBar(r);
    renderHearts(); renderBotHp(); renderSparks(); setIntent();
  });
  $('#back').hidden = false;
  await anim('#bot', 'enter', 1000);
  await live(initAudio([r.intro]));
  await say(r.intro);
  await live(loaded);
  if (r.teach && !kept) await teachSound(r);
  while (true) {
    await chargePhase();
    if (await cardPhase()) break;
    await robotPhase();
    S.turn++; S.sparks = 0; setIntent(); keepFight();
  }
  // the win counts right away, before any cheering, so closing the game can't lose it
  $('#back').hidden = true;
  const wasBeaten = beaten(r), ok = S.stats.filter(s => s.first || s.fixed).length, stars = starsFor(ok, S.stats.length);
  save.stars[r.id] = Math.max(save.stars[r.id] || 0, stars);
  if (save.fights) delete save.fights[r.id];
  persist();
  await winSeq();
  await result(r, { ok, stars, wasBeaten });
}

// the back arrow: leave the fight (it is kept) and show the map
function leaveFight() {
  fightNo++; stopVoice(); busy = false;
  $('#back').hidden = true; $('#newsound').hidden = true; $('#newsound').classList.remove('word');
  $('#choices').onclick = $('#hand').onclick = $('#done').onclick = $('#say').onclick = null;
  $('#charge').hidden = true; $('#cards').hidden = true;
  $('#bot').classList.remove('dizzy');
  document.querySelectorAll('.flyer').forEach(f => f.remove());
  sfx.whoosh();
  openMap();
}
$('#back').onclick = leaveFight;

// ---------- after a battle: stars, maybe a new card ----------
async function result(r, { ok, stars, wasBeaten }) {
  const box = $('#stars');
  box.innerHTML = [0, 1, 2].map(() => `<span>${STAR('#FFC531')}</span>`).join('');
  $('#rewardCards').innerHTML = ''; $('#coinsWon').hidden = true; $('#again').hidden = true; $('#reward').hidden = false;
  await wait(400);
  for (let i = 0; i < stars; i++) { box.children[i].classList.add('on'); sfx.spark(); await wait(450); }
  const m = r.zone.monsters ? '_m' : '';
  await say('p_stars' + stars + (stars === 1 ? m : ''));
  await coinsWon(ok + stars * COINS_PER_STAR);
  if (!wasBeaten) {
    if (r.gear && !save.gear.includes(r.gear)) await gearPrize(r.gear);
    if (r === r.zone.robots.at(-1)) await say((ROBOTS.every(beaten) ? 'p_allfloors' : 'p_floor') + m);
    const opts = (r.zone.rewards || []).filter(n => !save.deck.includes(n));
    if (opts.length && !r.boss) await rewardPick(opts.slice(0, 3));
  }
  $('#again').hidden = false;
  await new Promise(res => { $('#again').onclick = () => { $('#reward').hidden = true; res(); }; });
}

// a coin for every word read right (a fixed miss counts), plus a few for each star
async function coinsWon(n) {
  const box = $('#coinsWon');
  box.innerHTML = `${COIN}<b>+0</b>`; box.hidden = false;
  say('p_coins');
  for (let i = 1; i <= n; i++) { box.querySelector('b').textContent = '+' + i; if (i % 2) sfx.spark(); await wait(70); }
  save.coins += n; persist();
  await wait(700);
}

async function gearPrize(id) {
  const g = GEAR[id];
  save.gear.push(id); save.wear[g.slot] = g.value; persist();
  const box = $('#gearNew');
  box.innerHTML = heroSvg(save.wear, 'gearhero');
  box.hidden = false; sfx.win();
  renderHero();
  await initAudio([g.clip]);
  await say(g.clip);
  await wait(400);
  box.hidden = true;
}

function rewardPick(show) {
  const box = $('#rewardCards');
  box.innerHTML = show.map(cardHTML).join('');
  say('p_pick');
  return new Promise(resolve => {
    box.onclick = async e => {
      const el = e.target.closest('.card');
      if (!el || busy) return;
      busy = true;
      box.querySelectorAll('.card').forEach(c => c.classList.toggle('faded', c !== el));
      el.classList.add('picked'); sfx.chime();
      save.deck.push(el.dataset.card); persist();
      await say('w_' + el.dataset.card);
      box.onclick = null; busy = false;
      resolve();
    };
  });
}

// ---------- the Robot Factory map ----------
function miniBot(r, state) {
  let m = botMarkup(r.look);
  if (state === 'done') m = m.replaceAll('#FF5A4E', '#3BD48B').replace('class="glitch"', 'class="glitch" opacity="0"').replace('fill="#FF7BA0" opacity="0"', 'fill="#FF7BA0"').replace('class="heart" opacity="0"', 'class="heart"');
  return `<svg class="mini" viewBox="${r.look.monster ? '-30 -18 210 212' : '-12 -4 174 196'}">${m}</svg>`;
}
let openFloor = null;   // the floor he tapped on; otherwise the one with the next robot
function renderMap() {
  const now = nextRobot();
  const big = openFloor || (now || ROBOTS.at(-1)).zone;
  $('#floors').innerHTML = ZONES.slice().reverse().map(z => {
    const open = z.robots.some(playable);
    if (z !== big) return `<button class="floor small${open ? '' : ' locked'}${TOWER.includes(z) ? ' tower' : ''}" style="--zc:${z.color}" data-zone="${z.id}" aria-label="floor ${z.label}">${zoneBadge(z)}
      <span class="minis">${z.robots.map(r => `<span class="${playable(r) ? '' : 'dark'}">${miniBot(r, beaten(r) ? 'done' : '')}</span>`).join('')}</span>${open ? '' : `<span class="lock">${LOCK}</span>`}</button>`;
    const slots = z.robots.map(r => {
      const state = beaten(r) ? 'done' : r === now ? 'now' : playable(r) ? 'open' : 'locked';
      const st = save.stars[r.id] || 0;
      return `<button class="slot-bot ${state}${r.boss ? ' boss' : ''}" data-id="${r.id}" aria-label="${r.name}" style="--world:${SCENES[r.scene].map}">
        ${miniBot(r, state)}${state === 'locked' ? `<span class="lk">${LOCK}</span>` : ''}${r.vowels && z.id === 'x' ? badge(r.vowels) : r.mode === 'pair' ? badge(r.pairs) : ''}
        <span class="st">${[0, 1, 2].map(i => STAR(i < st ? '#FFC531' : 'rgba(255,255,255,.25)')).join('')}</span></button>`;
    }).join('');
    return `<div class="floor cur n${z.robots.length}${z.monsters ? ' monsters' : ''}${TOWER.includes(z) ? ' tower' : ''}" style="--zc:${z.color}">${zoneBadge(z)}<div class="slots">${slots}</div></div>`;
  }).join('');
  $('#closetBtn').innerHTML = `<span class="face">${heroSvg(save.wear)}</span>` + (shopReady() ? '<span class="new">★</span>' : '');
  $('#closetBtn').classList.toggle('ready', shopReady());
  $('#coinBadge').innerHTML = `${COIN}<b>${save.coins}</b>`;
  $('#floors .cur').scrollIntoView({ block: openFloor ? 'nearest' : 'center' });
}
let onMap = null;
async function openMap() {
  openFloor = null;
  $('#map').hidden = false;   // shown first, so it can scroll to his floor
  renderMap();
  if (!save.sawMap) { save.sawMap = true; persist(); say('p_map'); }
  else if (nextRobot()?.id === 'u1' && !save.sawMonsters) { save.sawMonsters = true; persist(); say('p_monsters'); }
  else if (nextRobot()?.id === TOWER[0].robots[0].id && !save.sawForest) { save.sawForest = true; persist(); say('p_forest'); }
  else if (save.newGear) say('p_newclothes');
  else if (shopReady() && !S.toldShop) { S.toldShop = true; say('p_canbuy'); }
  const r = await new Promise(res => { onMap = res; });
  onMap = null;
  $('#map').hidden = true;
  stopVoice();
  await battle(r);
  openMap();
}
$('#floors').addEventListener('click', e => {
  const f = e.target.closest('.floor.small');
  if (f) { openFloor = ZONES.find(z => z.id === f.dataset.zone); sfx.boing(); renderMap(); return; }
  const b = e.target.closest('.slot-bot');
  if (!b || !onMap) return;
  const r = ROBOTS.find(x => x.id === b.dataset.id);
  if (!playable(r)) { sfx.nope(); return; }
  onMap(r);
});
$('#go').onclick = () => { if (onMap) onMap(goRobot()); };

// ---------- closet + shop: wear what he has, buy new clothes with coins ----------
const owns = it => save.gear.includes(it.id);
const wearing = it => save.wear[it.slot] === it.value || (it.value === true && save.wear[it.slot] === true);
const shopReady = () => save.newGear || ITEMS.some(it => it.price && !owns(it) && it.price <= save.coins);
const SLOT_ROWS = ['helmet', 'suit', 'gauntlet', 'cape', 'pet'];
let tab = 'helmet';
const TOWER_IDS = new Set(TOWER.flatMap(z => z.robots.map(r => r.id)));
function renderCloset() {
  $('#closetTabs').innerHTML = SLOT_ROWS.map(slot => {
    const its = ITEMS.filter(it => it.slot === slot);
    const fresh = its.some(it => !owns(it) && it.price && it.price <= save.coins);
    return `<button class="tab${slot === tab ? ' on' : ''}" data-slot="${slot}" aria-label="${slot}">${itemPic(its.find(owns) || its[0])}${fresh ? '<i></i>' : ''}</button>`;
  }).join('');
  $('#closetHero').innerHTML = heroSvg(save.wear);
  $('#closetCoins').innerHTML = `${COIN}<b>${save.coins}</b>`;
  // prizes from the new floors: only the next few he can win, or there would be dozens of locks
  const ahead = ITEMS.filter(it => it.slot === tab && !owns(it) && TOWER_IDS.has(it.robot)).slice(3);
  $('#closetItems').innerHTML = ITEMS.filter(it => it.slot === tab && !ahead.includes(it)).sort((a, b) => owns(b) - owns(a)).map(it => {
    const has = owns(it), can = it.price && it.price <= save.coins;
    const pic = itemPic(it);
    const cls = has ? (wearing(it) ? ' on' : '') : it.robot ? ' locked' : can ? ' buy' : ' poor';
    const tag = !has && it.price ? `<span class="price">${COIN}${it.price}</span>` : '';
    const mini = !has && it.robot ? `<span class="lk">${LOCK}</span>` : '';
    return `<button class="item${cls}" data-id="${it.id}" aria-label="${it.id}">${pic}${tag}${mini}</button>`;
  }).join('');
}
$('#closetTabs').addEventListener('click', e => {
  const b = e.target.closest('.tab');
  if (b) { tab = b.dataset.slot; sfx.boing(); renderCloset(); }
});
$('#closetBtn').onclick = () => {
  if (!onMap) return;
  save.newGear = false; persist();
  renderCloset(); $('#closet').hidden = false; say('p_closet');
};
$('#closetItems').addEventListener('click', async e => {
  const b = e.target.closest('.item');
  if (!b || busy) return;
  const it = ITEM[b.dataset.id];
  if (owns(it)) {
    save.wear[it.slot] = wearing(it) ? it.off : it.value;
    persist(); sfx.boing(); renderCloset(); return;
  }
  if (it.robot) { sfx.nope(); anim(b, 'wiggle', 500); say(ROBOTS.find(r => r.id === it.robot).zone.monsters ? 'p_monstergear' : 'p_robotgear'); return; }
  if (it.price > save.coins) { sfx.nope(); anim(b, 'wiggle', 500); say('p_poor'); return; }
  busy = true;
  save.coins -= it.price; save.gear.push(it.id); save.wear[it.slot] = it.value; persist();
  sfx.win(); renderCloset();
  $(`#closetItems [data-id="${it.id}"]`)?.classList.add('bought');
  $('#closetHero svg')?.classList.add('gearhero');
  await initAudio([it.clip]);
  await say(it.clip);
  busy = false;
});
$('#closetDone').onclick = () => { stopVoice(); $('#closet').hidden = true; renderHero(); renderMap(); };

// ---------- parent corner: hold the logo for 3 seconds ----------
let holdTimer;
$('#logo').addEventListener('pointerdown', () => { holdTimer = setTimeout(openParent, 3000); });
['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => $('#logo').addEventListener(ev, () => clearTimeout(holdTimer)));
$('#logo').addEventListener('contextmenu', e => e.preventDefault());
function openParent() {
  const rows = ROBOTS.map(r => {
    const st = save.stars[r.id] || 0;
    const what = { first: 'First sound changes', last: 'Last sound changes', mixed: 'First or last changes', boss: 'Boss: mixed + read it yourself', vowel: 'Middle sound changes', final: 'Middle sound changes + read it yourself', umix: 'Middle sound changes: u against the others', pair: 'Two letters, one sound', pairboss: 'Boss: all of them + read it yourself', near: 'Longer words: one sound changes', nearboss: 'Boss: all of them + read it yourself' }[r.mode];
    return `<tr><td>${r.name}</td><td>${[...(r.tiles || r.pairs || r.vowels || r.zone.id)].join(' · ')}</td><td>${what}</td><td>${st ? '★'.repeat(st) : '–'}</td><td>${beaten(r) ? 'Beaten' : `<button class="pwin" data-id="${r.id}">He beat this</button>`}</td></tr>`;
  }).join('');
  const words = Object.entries(save.words).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n);
  const wrows = words.map(([w, s]) => {
    const pct = Math.round(s.ok / s.n * 100);
    return `<tr><td class="w">${w}</td><td>${s.n}</td><td class="${pct < 75 ? 'low' : ''}">${pct}%</td></tr>`;
  }).join('') || '<tr><td colspan="3">No words read yet.</td></tr>';
  $('#pbody').innerHTML = `
    <p>Fixing a robot always opens the next one. If the game ever loses a win, tap “He beat this” to give it back, with everything before it. Stars are a score he can replay to raise: 3★ at 90%+ read right, 2★ at 75%+. A missed word comes back two questions later; reading it right then counts toward his stars. The word table below only counts first tries, so it shows what to practise. From the short i floor on, the third robot and the boss also ask older vowels, mostly words he has missed. The first two on each floor sound each word out for him; after that he just hears the word, and it is sounded out only if he misses it.</p>
    <table><tr><th>Name</th><th>Sound</th><th>Practice</th><th>Best</th><th>Status</th></tr>${rows}</table>
    <table><tr><th>Word</th><th>Times</th><th>First try</th></tr>${wrows}</table>
    <div class="acts"><button id="punlock">${save.unlocked ? 'Lock robots again' : 'Unlock every robot'}</button><button id="preset" class="warn">Erase progress</button></div>`;
  // for a win the game lost: gives him that one and everything before it (three stars, plus the prizes)
  document.querySelectorAll('#pbody .pwin').forEach(b => { b.onclick = () => {
    if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Tap again to mark it'; return; }
    ROBOTS.slice(0, ROBOTS.findIndex(r => r.id === b.dataset.id) + 1).forEach(r => { if (!beaten(r)) save.stars[r.id] = 3; if (save.fights) delete save.fights[r.id]; });
    gaveOldGear = false; giveGear(); if (gaveOldGear) save.newGear = true;
    persist(); openFloor = null; renderHero(); renderMap(); openParent();
  }; });
  $('#punlock').onclick = () => { save.unlocked = !save.unlocked; persist(); renderMap(); openParent(); };
  $('#preset').onclick = e => {
    if (e.target.dataset.sure) {
      localStorage.removeItem(WINS);
      Object.assign(save, { stars: {}, deck: START_DECK.slice(), words: {}, unlocked: false, gear: [], wear: {}, coins: 0, newGear: false, fights: {} });
      persist(); renderMap(); openParent();
    } else { e.target.dataset.sure = 1; e.target.textContent = 'Tap again to erase everything'; }
  };
  $('#parent').hidden = false;
}
$('#pclose').onclick = () => { $('#parent').hidden = true; };

// ---------- start ----------
$('#leafzap').innerHTML = LEAF_ATTACK;
S.hearts = HEARTS; S.robot = goRobot(); S.botHp = S.robot.hp; S.turn = 1;
setScene(S.robot); renderHero(); drawBot(S.robot); setBotLook('glitch'); renderZoneBar(S.robot); renderHearts(); renderBotHp(); renderSparks(); setIntent();
$('#play').onclick = async () => {
  $('#play').disabled = true;
  // the talking and the letter sounds first; each robot's words load while its doors open
  await initAudio([...Object.keys(CLIPS).filter(c => c.startsWith('p_') && !/^p_(gear|buy|intro)_/.test(c)), ...Object.keys(CARDS).map(c => 'w_' + c), ...SOUND_CLIPS]);
  $('#overlay').hidden = true;
  const direct = ROBOTS.find(r => r.id === params.get('robot'));
  if (direct) { await battle(direct); }
  openMap();
};
// An iPad can keep the game open for days. When he comes back to it and there is a newer version, load it
// (only from the title or the map, never in the middle of a fight).
const FILES = ['js/game.js', 'js/data.js', 'js/levels.js', 'index.html'];
const version = async () => (await Promise.all(FILES.map(async f => {
  const r = await fetch(f, { method: 'HEAD', cache: 'no-store' });
  if (!r.ok) throw 0;
  return r.headers.get('etag') || r.headers.get('last-modified');
}))).join();
const mine = version().catch(() => null);
document.addEventListener('visibilitychange', async () => {
  if (document.hidden) return;
  try { const [a, b] = [await mine, await version()]; if (a && a !== b && (onMap || !$('#overlay').hidden) && $('#closet').hidden && $('#parent').hidden) location.reload(); } catch (e) {}
});
window.__wb = { S, save, CARDS, ROBOTS };
