// Word Bolt — game data. Pure module (no DOM) so tools/make-audio.py can import CLIPS.

import { TOWER, TOWER_CLIPS, TOWER_WORDS, BOOK_OO, wordsUpTo } from './levels.js';
import { units } from './near.js';
export { units };

// ---------- words, by short vowel ----------
// first: words in a set share an ending, so the choices differ only at the start.
// last:  words in a set share a start, so the choices differ only at the end.
// pics:  words we have a picture for (boss "read it yourself" questions), grouped so wrong pictures look alike in print.
export const WORDS = {
  // lob, lop, cot and bot were dropped (heard as lab, lap, cut, but); hog and pot were dropped: the voice said them like hug and put.
  o: {
    first: [['mop', 'top', 'hop', 'pop'], ['got', 'hot', 'dot', 'lot', 'not'], ['dog', 'log', 'fog', 'jog']],
    last: [['mop', 'mom', 'mob'], ['job', 'jog', 'jot'], ['rob', 'rod', 'rot'], ['cop', 'cod', 'cog'], ['dog', 'dot', 'doc']],
    pics: [['dog', 'log', 'fog'], ['mop', 'top', 'pop'], ['dot', 'hot']],
  },
  // tin, bin, met and pep were dropped: the voice said tin/bin like ten/Ben, which would be unfair once i and e are mixed.
  i: {
    first: [['sit', 'hit', 'fit', 'bit', 'pit', 'lit'], ['dig', 'big', 'pig', 'fig', 'jig'], ['sip', 'tip', 'hip', 'lip', 'rip'], ['lid', 'hid', 'rid', 'did']],
    last: [['pin', 'pig', 'pit'], ['big', 'bit', 'bid'], ['hip', 'hid', 'him', 'hit'], ['fin', 'fig', 'fit'], ['rip', 'rib', 'rim', 'rid'], ['lip', 'lid', 'lit'], ['dig', 'dip', 'did', 'dim']],
    pics: [['pin', 'fin', 'pig'], ['lid', 'lip', 'dig']],
  },
  a: {
    first: [['cat', 'hat', 'bat', 'rat', 'mat', 'sat'], ['man', 'can', 'fan', 'pan', 'ran', 'tan'], ['map', 'cap', 'nap', 'tap', 'lap'], ['bag', 'tag', 'rag', 'lag'], ['ham', 'jam', 'ram'], ['dad', 'sad', 'mad', 'bad']],
    last: [['cat', 'cap', 'can'], ['map', 'mat', 'man', 'mad'], ['bag', 'bat', 'bad'], ['ham', 'hat', 'had'], ['rat', 'ran', 'rag', 'ram'], ['tap', 'tag', 'tan'], ['sad', 'sat', 'sap'], ['pan', 'pat', 'pal'], ['lap', 'lag', 'lad']],
    pics: [['cat', 'hat', 'bat'], ['can', 'fan', 'pan'], ['map', 'cap']],
  },
  e: {
    first: [['pet', 'net', 'jet', 'get', 'let', 'set'], ['hen', 'men', 'pen', 'ten', 'den'], ['bed', 'red', 'led', 'fed'], ['leg', 'beg', 'peg']],
    last: [['pen', 'pet', 'peg'], ['bed', 'beg', 'bet'], ['let', 'leg', 'led']],
    pics: [['pen', 'hen'], ['net', 'jet'], ['bed', 'leg']],
  },
  u: {
    first: [['bug', 'hug', 'mug', 'rug', 'dug', 'jug', 'tug'], ['run', 'fun', 'sun', 'bun'], ['cut', 'nut', 'hut', 'but'], ['tub', 'rub', 'cub', 'sub']],
    last: [['bug', 'bus', 'but', 'bud'], ['cup', 'cut', 'cub'], ['run', 'rug', 'rub'], ['hug', 'hut', 'hum']],
    pics: [['bug', 'mug', 'rug'], ['sun', 'bus', 'tub'], ['cup', 'nut', 'hut']],
  },
};

// ---------- two letters, one sound ----------
// Each word, and the wrong choices that go with it: real words he can read that look or sound close.
// Left out on purpose: thin/fin (too alike to hear), dish, peck, sob, pup, tuck and chick (the voice says them wrong; chick comes out as check), and anything with w (no human w recording yet).
export const PAIRS = {
  sh: {
    ship: ['sip', 'hip', 'chip'], shop: ['hop', 'chop', 'mop'], shut: ['hut', 'cut', 'nut'], shed: ['fed', 'led', 'bed'], shin: ['chin', 'pin', 'ship'],
    fish: ['fit', 'fig', 'fin'], cash: ['cat', 'can', 'mash'], rash: ['rat', 'rag', 'cash'], rush: ['rug', 'run', 'rub'],
    mash: ['mat', 'map', 'math'], hush: ['hut', 'hug', 'rush'], shot: ['hot', 'shop', 'not'], dash: ['dad', 'cash', 'mash'],
  },
  ch: {
    chip: ['ship', 'hip', 'tip'], chop: ['shop', 'hop', 'cop'], chin: ['shin', 'pin', 'chip'], chat: ['cat', 'hat', 'that'], rich: ['rip', 'rid', 'rib'], much: ['mug', 'mud', 'such'], such: ['sun', 'sub', 'much'],
    check: ['neck', 'deck', 'chin'], chug: ['hug', 'mug', 'jug'],
  },
  th: {
    bath: ['bat', 'bag', 'back'], math: ['mat', 'map', 'mash'], path: ['pat', 'pan', 'pack'], moth: ['mop', 'mom', 'mob'], thick: ['sick', 'kick', 'pick'], thud: ['mud', 'bud', 'dug'],
    this: ['hit', 'sit', 'that'], that: ['hat', 'chat', 'cat'], them: ['hem', 'men', 'then'], then: ['ten', 'hen', 'them'],
  },
  ck: {
    duck: ['dug', 'luck', 'deck'], sock: ['rock', 'lock', 'sick'], rock: ['rod', 'rot', 'rob'], lock: ['log', 'lot', 'sock'], back: ['bat', 'bag', 'bath'], pack: ['pat', 'pan', 'path'],
    kick: ['sick', 'pick', 'kiss'], neck: ['net', 'deck', 'pen'], sick: ['sit', 'sip', 'pick'], pick: ['pig', 'pin', 'pit'], tack: ['tag', 'tap', 'tan'], luck: ['duck', 'lug', 'lock'], deck: ['den', 'neck', 'duck'],
  },
};
export const PAIR_PICS = [['ship', 'chip', 'chin'], ['duck', 'sock', 'lock', 'rock'], ['fish', 'bath', 'moth']];
export const pairOf = w => Object.keys(PAIRS).find(k => PAIRS[k][w]);
const pairWords = [...new Set(Object.values(PAIRS).flatMap(g => Object.entries(g).flat(2)))];
// only used when vowels are mixed (job/jab, him/hem)
const MIX_EXTRA = ['jab', 'hem'];
export const poolOf = v => [...new Set([...WORDS[v].first.flat(), ...WORDS[v].last.flat()])];
export const vowelPool = vs => [...vs].flatMap(v => [...poolOf(v), ...MIX_EXTRA.filter(w => w[1] === v)]);
// words that turn into another word when only the middle changes, within these vowels (hot/hit/hat)
export const swapsOf = (w, vs) => vowelPool(vs).filter(x => x !== w && x[0] === w[0] && x[2] === w[2]);
export const swapWords = vs => vowelPool(vs).filter(w => swapsOf(w, vs).length >= (vs.length > 2 ? 2 : 1));
// short u against the other vowels: only the middle changes (cut / cat, bug / big / bag)
export const U_SWAPS = Object.fromEntries(poolOf('u').map(w => [w, swapsOf(w, 'oiae')]).filter(([, s]) => s.length >= 2));
// all-four boss pictures: same word, different middle, where we can
export const MIX_PICS = [['pin', 'pan', 'pen'], ['map', 'mop'], ['hot', 'hat'], ...'oiae'.split('').flatMap(v => WORDS[v].pics)];

// ---------- robots ----------
// mode: first / last / mixed / boss (one vowel), vowel (only the middle changes; `vowels` says between which), final (vowel + pictures)
// intents cycle each turn: z1/z2 = zap for 1/2; oil, snow, rat, bugs = a trick that one word card undoes (HAZARDS)
export const ZONES = [
  {
    id: 'o', label: 'o', color: '#FF8A3D', rewards: ['hot', 'jog', 'cog'],
    robots: [
      { id: 'o1', name: 'Dot-Bot', mode: 'first', hp: 12, intents: ['z1', 'z1', 'z2'], scene: 'workshop', gear: 'helmet',
        look: { body: '#F6B44B', head: '#FFD27A', accent: '#C98420', eyes: 1, size: .86 } },
      { id: 'o2', name: 'Bob-Bot', mode: 'last', hp: 14, intents: ['z1', 'oil', 'z1', 'z2'], scene: 'refinery', gear: 'blue',
        look: { body: '#8D7BD8', head: '#B3A6F0', accent: '#5E4FB0', eyes: 2, tank: true, size: 1 } },
      { id: 'o3', name: 'Tom-Bot', mode: 'mixed', hp: 15, intents: ['oil', 'z1', 'z2'], scene: 'junkyard', gear: 'laser',
        look: { body: '#4FAE7F', head: '#8FD7AE', accent: '#2F7D57', eyes: 1, box: true, size: 1.04 } },
      { id: 'o4', name: 'Mop-Bot', mode: 'boss', boss: true, hp: 22, intents: ['z1', 'z2', 'oil'], phase2: ['z2', 'oil', 'z2'], scene: 'rooftop', gear: 'cape',
        look: { body: '#6FA8BA', head: '#9CCFDD', accent: '#3F6F80', eyes: 2, boss: true, size: 1.15 } },
    ],
  },
  {
    id: 'i', label: 'i', color: '#2BA6DE', rewards: ['hit', 'sip', 'rip'],
    robots: [
      { id: 'i1', name: 'Tin-Bot', mode: 'first', hp: 16, intents: ['z1', 'z2', 'z1'], scene: 'beach', gear: 'scuba',
        look: { body: '#A9B8C9', head: '#D5DEE8', accent: '#6D7F95', eyes: 2, box: true, extra: 'tin', size: .95 } },
      { id: 'i2', name: 'Fin-Bot', mode: 'last', hp: 17, intents: ['z1', 'snow', 'z2'], scene: 'iceberg', gear: 'penguin',
        look: { body: '#3E8FC4', head: '#7DC4EA', accent: '#22618C', eyes: 1, extra: 'fin', size: 1.02 } },
      { id: 'i3', name: 'Pig-Bot', mode: 'mixed', hp: 18, intents: ['snow', 'z1', 'z2'], scene: 'snowwoods', gear: 'snowsuit',
        look: { body: '#F29BB2', head: '#FFC2D1', accent: '#C9607F', eyes: 2, extra: 'pig', size: 1.05 } },
      { id: 'i4', name: 'Big-Bot', mode: 'boss', boss: true, hp: 26, intents: ['z1', 'snow', 'z2'], phase2: ['z2', 'snow', 'z2'], scene: 'icecave', gear: 'snowball',
        look: { body: '#E9F3FB', head: '#FFFFFF', accent: '#6FA9D6', eyes: 2, extra: 'big', size: 1.24 } },
    ],
  },
  {
    id: 'a', label: 'a', color: '#E2483D', rewards: ['bat', 'nap', 'ram'],
    robots: [
      { id: 'a1', name: 'Can-Bot', mode: 'first', hp: 18, intents: ['z1', 'z2', 'z1'], scene: 'moon', gear: 'space',
        look: { body: '#E2574C', head: '#F2F5F9', accent: '#A8342B', eyes: 1, box: true, extra: 'can', size: .95 } },
      { id: 'a2', name: 'Hat-Bot', mode: 'last', hp: 19, intents: ['z1', 'rat', 'z2'], scene: 'circus', gear: 'tophat',
        look: { body: '#7B4FC9', head: '#F3D27A', accent: '#4F2E8C', eyes: 2, extra: 'hat', size: 1 } },
      { id: 'a3', name: 'Rat-Bot', mode: 'mixed', hp: 20, intents: ['rat', 'z1', 'z2'], scene: 'tunnel', gear: 'kitty',
        look: { body: '#8C93A3', head: '#B4BAC7', accent: '#5F6676', eyes: 2, extra: 'rat', size: 1.04 } },
      { id: 'a4', name: 'Bat-Bot', mode: 'boss', boss: true, hp: 28, intents: ['z1', 'rat', 'z2'], phase2: ['z2', 'rat', 'z2'], scene: 'castle', gear: 'wings',
        look: { body: '#4B3A78', head: '#6D58A6', accent: '#2C2150', eyes: 2, extra: 'bat', size: 1.16 } },
    ],
  },
  {
    id: 'e', label: 'e', color: '#1F9D6A', rewards: ['jet', 'pet', 'ten'],
    robots: [
      { id: 'e1', name: 'Hen-Bot', mode: 'first', hp: 20, intents: ['z1', 'z2', 'z1'], scene: 'farm', gear: 'chick',
        look: { body: '#FFF3DC', head: '#FFFFFF', accent: '#E09B3D', eyes: 2, extra: 'hen', size: .95 } },
      { id: 'e2', name: 'Jet-Bot', mode: 'last', hp: 21, intents: ['z1', 'bugs', 'z2'], scene: 'clouds', gear: 'jetpack',
        look: { body: '#F4F7FB', head: '#5AA9F0', accent: '#E2483D', eyes: 1, extra: 'jet', size: 1 } },
      { id: 'e3', name: 'Web-Bot', mode: 'mixed', hp: 22, intents: ['bugs', 'z1', 'z2'], scene: 'mushrooms', gear: 'star',
        look: { body: '#5B3F8F', head: '#8A66C9', accent: '#38255C', eyes: 2, extra: 'web', size: 1 } },
      { id: 'e4', name: 'Rex-Bot', mode: 'boss', boss: true, hp: 30, intents: ['z1', 'bugs', 'z2'], phase2: ['z2', 'bugs', 'z2'], scene: 'volcano', gear: 'rexsuit',
        look: { body: '#3FA35B', head: '#6CCB85', accent: '#22693A', eyes: 2, extra: 'rex', size: 1.18 } },
    ],
  },
  {
    // every pair of vowels, easiest pair to hear first; i and e sound the most alike, so they come last
    id: 'x', label: 'mix', color: '#8B5CF6',
    robots: [
      { id: 'x1', name: 'Tip-Top', mode: 'vowel', vowels: 'oi', hp: 22, intents: ['z1', 'oil', 'z2'], scene: 'toybox', gear: 'propeller',
        look: { body: '#F25F5C', head: '#FFE066', accent: '#247BA0', eyes: 1, extra: 'top', size: .98 } },
      { id: 'x2', name: 'Hop-Cat', mode: 'vowel', vowels: 'oa', hp: 22, intents: ['z1', 'rat', 'z2'], scene: 'park', gear: 'bunny',
        look: { body: '#F0944D', head: '#FFB878', accent: '#B75F1E', eyes: 2, extra: 'cat', size: 1 } },
      { id: 'x3', name: 'Zig-Zag', mode: 'vowel', vowels: 'ia', hp: 23, intents: ['z2', 'snow', 'z1'], scene: 'desert', gear: 'zigzag',
        look: { body: '#2F3B66', head: '#FFD23F', accent: '#FF8A3D', eyes: 2, box: true, extra: 'zig', size: 1.02 } },
      { id: 'x4', name: 'Pep-Pop', mode: 'vowel', vowels: 'oe', hp: 23, intents: ['z1', 'bugs', 'z2'], scene: 'candy', gear: 'candy',
        look: { body: '#F78FBF', head: '#C8F2E4', accent: '#C94F8C', eyes: 2, extra: 'pop', size: 1 } },
      { id: 'x5', name: 'Red-Ram', mode: 'vowel', vowels: 'ae', hp: 24, intents: ['z2', 'rat', 'z1'], scene: 'mountain', gear: 'viking',
        look: { body: '#C93A32', head: '#EE7B6E', accent: '#7E1F1A', eyes: 2, extra: 'ram', size: 1.05 } },
      { id: 'x6', name: 'Big-Ben', mode: 'vowel', vowels: 'ie', boss: true, hp: 28, intents: ['z1', 'snow', 'z2'], phase2: ['z2', 'bugs', 'z2'], scene: 'clocktower', gear: 'owl',
        look: { body: '#B98A4A', head: '#E8CB93', accent: '#6E4B1F', eyes: 1, box: true, extra: 'clock', size: 1.12 } },
    ],
  },
  {
    id: 'z', label: 'oiae', color: '#FFC531',
    robots: [
      { id: 'z1', name: 'Mega-Bot', mode: 'vowel', vowels: 'oiae', hp: 30, intents: ['z1', 'rat', 'z2', 'oil'], scene: 'station', gear: 'galaxy',
        look: { body: '#39476E', head: '#7F93C9', accent: '#22D3C5', eyes: 2, box: true, extra: 'mega', size: 1.15 } },
      { id: 'z2', name: 'King-Bot', mode: 'final', vowels: 'oiae', boss: true, hp: 38, intents: ['z1', 'snow', 'z2', 'rat'], phase2: ['z2', 'bugs', 'z2', 'oil'], scene: 'throne', gear: 'gold',
        look: { body: '#F2B632', head: '#FFE08A', accent: '#A8231C', eyes: 2, extra: 'king', size: 1.24 } },
    ],
  },
  // ---------- the monster floors: above the robots, in the same tower ----------
  {
    id: 'u', label: 'u', color: '#D9489B', monsters: true, rewards: ['hug', 'tug', 'run', 'mud'],
    robots: [
      { id: 'u1', name: 'Gus', mode: 'first', hp: 22, intents: ['z1', 'z2', 'z1'], scene: 'burrow', gear: 'horns', teach: ['u', 'bug'], look: { monster: 'gus', size: .92 } },
      { id: 'u2', name: 'Bud', mode: 'last', hp: 23, intents: ['z1', 'cloud', 'z2'], scene: 'garden', gear: 'flower', look: { monster: 'bud', size: .98 } },
      { id: 'u3', name: 'Mud-Pup', mode: 'mixed', hp: 24, intents: ['cloud', 'z1', 'z2'], scene: 'swamp', gear: 'fuzzy', look: { monster: 'mudpup', size: 1 } },
      { id: 'u4', name: 'Tub-Tub', mode: 'umix', hp: 25, intents: ['z1', 'oil', 'z2'], scene: 'bubbles', gear: 'duck', look: { monster: 'tubtub', size: 1.02 } },
      { id: 'u5', name: 'Big-Lug', mode: 'boss', boss: true, hp: 34, intents: ['z1', 'cloud', 'z2'], phase2: ['z2', 'bugs', 'z2'], scene: 'jungle', gear: 'fur', look: { monster: 'biglug', size: 1.22 } },
    ],
  },
  // sh, ch, th and ck each get a floor of their own, then one floor mixes all four. `only` narrows a level to some of its words.
  {
    id: 'sh', label: 'sh', tiles: ['sh'], color: '#0E9AA7', monsters: true, rewards: ['shut', 'rush'],
    robots: [
      { id: 's1', name: 'Mish-Mash', mode: 'pair', pairs: ['sh'], only: ['ship', 'shop', 'shut', 'shed', 'shin', 'shot'], hp: 20, intents: ['z1', 'z2', 'z1'], scene: 'shipwreck', gear: 'octopus', teach: ['sh', 'ship'], look: { monster: 'mishmash', size: .96 } },
      { id: 's6', name: 'Cash-Dash', mode: 'pair', pairs: ['sh'], only: ['fish', 'cash', 'rash', 'rush', 'mash', 'hush', 'dash'], hp: 22, intents: ['z1', 'cloud', 'z2'], scene: 'treasure', gear: 'crab', look: { monster: 'cashdash', size: 1 } },
      { id: 'sh3', name: 'Big-Hush', mode: 'pairboss', pairs: ['sh'], pics: [['ship', 'fish', 'shed']], boss: true, hp: 26, intents: ['z1', 'cloud', 'z2'], phase2: ['z2', 'rat', 'z2'], scene: 'library', gear: 'ghost', look: { monster: 'bighush', size: 1.16 } },
    ],
  },
  {
    id: 'ch', label: 'ch', tiles: ['ch'], color: '#0E9AA7', monsters: true, rewards: ['hug', 'tug', 'run', 'mud'],
    robots: [
      { id: 's2', name: 'Chip-Chop', mode: 'pair', pairs: ['ch'], only: ['chip', 'chop', 'chin', 'chat', 'check', 'chug'], hp: 22, intents: ['z1', 'vines', 'z2'], scene: 'mill', gear: 'chomp', teach: ['ch', 'chip'], look: { monster: 'chipchop', size: 1 } },
      { id: 'ch2', name: 'Chit-Chat', mode: 'pair', pairs: ['ch'], hp: 24, intents: ['z1', 'bugs', 'z2'], scene: 'city', gear: 'parrot', look: { monster: 'chitchat', size: 1 } },
      { id: 's8', name: 'Big-Munch', mode: 'pairboss', pairs: ['ch'], pics: [['chip', 'chin', 'ship'], ['fish', 'shed']], boss: true, hp: 28, intents: ['z1', 'oil', 'z2'], phase2: ['z2', 'vines', 'z2'], scene: 'kitchen', gear: 'burger', look: { monster: 'bigmunch', size: 1.2 } },
    ],
  },
  {
    id: 'th', label: 'th', tiles: ['th'], color: '#0E9AA7', monsters: true, rewards: ['tug', 'mud', 'run', 'hug'],
    robots: [
      { id: 's3', name: 'Moth-Moth', mode: 'pair', pairs: ['th'], only: ['bath', 'math', 'path', 'moth', 'thick', 'thud'], hp: 23, intents: ['z1', 'cloud', 'z2'], scene: 'meadow', gear: 'moth', teach: ['th', 'moth'], look: { monster: 'mothmoth', size: 1 } },
      { id: 't2', name: 'Thud-Thud', mode: 'pair', pairs: ['th'], hp: 24, intents: ['cloud', 'z1', 'z2'], scene: 'storm', gear: 'storm', teach: ['th', 'that'], look: { monster: 'thudthud', size: 1.04 } },
      { id: 'th3', name: 'Big-Thump', mode: 'pairboss', pairs: ['th'], pics: [['bath', 'moth', 'path'], ['bat', 'mop', 'bath']], boss: true, hp: 28, intents: ['z1', 'cloud', 'z2'], phase2: ['z2', 'bugs', 'z2'], scene: 'stage', gear: 'rock', look: { monster: 'bigthump', size: 1.18 } },
    ],
  },
  {
    id: 'ck', label: 'ck', tiles: ['ck'], color: '#0E9AA7', monsters: true, rewards: ['kick', 'lock'],
    robots: [
      { id: 's4', name: 'Sock-Rock', mode: 'pair', pairs: ['ck'], only: ['sock', 'rock', 'lock', 'duck', 'luck', 'kick', 'sick', 'pick'], hp: 24, intents: ['vines', 'z1', 'z2'], scene: 'canyon', gear: 'sock', teach: ['ck', 'sock'], look: { monster: 'sockrock', size: 1.04 } },
      { id: 'ck2', name: 'Yuck-Yuck', mode: 'pair', pairs: ['ck'], hp: 25, intents: ['z1', 'oil', 'z2'], scene: 'slime', gear: 'slime', look: { monster: 'yuckyuck', size: 1 } },
      { id: 'ck3', name: 'Big-Truck', mode: 'pairboss', pairs: ['ck'], pics: [['duck', 'sock', 'lock', 'rock']], boss: true, hp: 30, intents: ['z1', 'oil', 'z2'], phase2: ['z2', 'vines', 'z2'], scene: 'racetrack', gear: 'racer', look: { monster: 'bigtruck', size: 1.18 } },
    ],
  },
  {
    id: 's', label: 'sh ch th ck', tiles: ['sh', 'ch', 'th', 'ck'], color: '#0E9AA7', monsters: true, rewards: [],
    robots: [
      { id: 's7', name: 'Chin-Shin', mode: 'pair', pairs: ['sh', 'ch'], only: ['ship', 'chip', 'shop', 'chop', 'shin', 'chin', 'mash', 'rush', 'much', 'such', 'chat', 'cash'], hp: 26, intents: ['vines', 'z1', 'z2'], scene: 'savanna', gear: 'spots', look: { monster: 'chinshin', size: 1 } },
      { id: 't4', name: 'Back-Pack', mode: 'pair', pairs: ['th', 'ck'], only: ['bath', 'back', 'path', 'pack', 'math', 'moth', 'thick', 'sick', 'pick', 'kick', 'sock', 'lock', 'duck', 'that'], hp: 27, intents: ['z1', 'bugs', 'z2'], scene: 'camp', gear: 'lantern', look: { monster: 'backpack', size: 1 } },
      { id: 's5', name: 'Big-Chuck', mode: 'pairboss', pairs: ['sh', 'ch', 'th', 'ck'], pics: PAIR_PICS, boss: true, hp: 34, intents: ['z1', 'vines', 'z2'], phase2: ['z2', 'cloud', 'z2'], scene: 'lair', gear: 'dragon', look: { monster: 'bigchuck', size: 1.24 } },
    ],
  },
  // the forest and the oo floors: js/levels.js
  ...TOWER,
];
// Only the first two on each floor sound words out for him. After that he just hears the word (and still gets it sounded out after a miss).
const SOUND_OUT = 2;
for (const z of ZONES) z.robots.forEach((r, i) => { r.zone = z; r.intro = 'p_intro_' + r.id; r.soundsOut = i < SOUND_OUT; });
export const ROBOTS = ZONES.flatMap(z => z.robots);
// each trick, and the word card that undoes it. hide: hits do half. sting: lose a heart each turn. mend: he heals a little each turn.
export const HAZARDS = {
  oil: { card: 'mop', does: 'sting' },
  snow: { card: 'dig', does: 'hide' },
  rat: { card: 'cat', does: 'mend' },
  bugs: { card: 'net', does: 'sting' },
  cloud: { card: 'sun', does: 'hide' },
  vines: { card: 'chop', does: 'sting' },
  leaves: { card: 'fan', does: 'hide' },
  nuts: { card: 'lid', does: 'sting' },
};

// ---------- cards ----------
// kind: atk (red), def (blue), trick (green). cost = sparks.
export const CARDS = {
  bop: { cost: 1, kind: 'atk', dmg: 2 },
  hop: { cost: 1, kind: 'def', dodge: true },
  pop: { cost: 2, kind: 'atk', dmg: 5 },
  mop: { cost: 1, kind: 'trick', dmg: 1, clears: 'oil' },
  hot: { cost: 2, kind: 'atk', dmg: 6 },
  jog: { cost: 1, kind: 'def', dodge: true, heal: 1 },
  cog: { cost: 1, kind: 'trick', dmg: 1, stun: true },
  dig: { cost: 1, kind: 'trick', dmg: 1, clears: 'snow' },
  hit: { cost: 1, kind: 'atk', dmg: 3 },
  sip: { cost: 1, kind: 'def', heal: 2 },
  rip: { cost: 2, kind: 'atk', dmg: 7 },
  cat: { cost: 1, kind: 'trick', dmg: 1, clears: 'rat' },
  bat: { cost: 1, kind: 'atk', dmg: 3 },
  nap: { cost: 1, kind: 'trick', dmg: 2, stun: true },
  ram: { cost: 3, kind: 'atk', dmg: 10 },
  net: { cost: 1, kind: 'trick', dmg: 1, clears: 'bugs' },
  jet: { cost: 2, kind: 'atk', dmg: 6, dodge: true },
  pet: { cost: 1, kind: 'def', dodge: true, heal: 2 },
  ten: { cost: 3, kind: 'atk', dmg: 10, heal: 1 },
  sun: { cost: 1, kind: 'trick', dmg: 2, clears: 'cloud' },
  hug: { cost: 1, kind: 'def', heal: 3 },
  tug: { cost: 1, kind: 'atk', dmg: 4 },
  run: { cost: 1, kind: 'def', dmg: 2, dodge: true },
  mud: { cost: 2, kind: 'trick', dmg: 6, stun: true },
  chop: { cost: 1, kind: 'trick', dmg: 2, clears: 'vines' },
  kick: { cost: 1, kind: 'atk', dmg: 5 },
  shut: { cost: 1, kind: 'def', dodge: true, stun: true },
  lock: { cost: 2, kind: 'trick', dmg: 7, stun: true },
  rush: { cost: 3, kind: 'atk', dmg: 13 },
  fan: { cost: 1, kind: 'trick', dmg: 3, clears: 'leaves' },
  lid: { cost: 1, kind: 'trick', dodge: true, clears: 'nuts' },
  jump: { cost: 1, kind: 'def', dmg: 3, dodge: true },
  help: { cost: 1, kind: 'def', heal: 4 },
  frog: { cost: 1, kind: 'atk', dmg: 5 },
  drum: { cost: 2, kind: 'trick', dmg: 8, stun: true },
  flag: { cost: 1, kind: 'def', dodge: true, heal: 2 },
  sled: { cost: 2, kind: 'atk', dmg: 10 },
  truck: { cost: 3, kind: 'atk', dmg: 16 },
  brush: { cost: 1, kind: 'atk', dmg: 6 },
  snack: { cost: 1, kind: 'def', heal: 3, dodge: true },
  boot: { cost: 1, kind: 'atk', dmg: 6 },
  spoon: { cost: 2, kind: 'trick', dmg: 9, stun: true },
  hook: { cost: 1, kind: 'trick', dmg: 4, stun: true },
  book: { cost: 2, kind: 'def', dmg: 8, heal: 2 },
};
export const START_DECK = ['bop', 'bop', 'bop', 'hop', 'hop', 'pop'];

export const HEARTS = 5;
export const WORDS_PER_TURN = 3;
export const HAND_SIZE = 3;
// stars from words read right: 3 at 90%+, 2 at 75%+. A score only, never a gate.
export const starsFor = (ok, n) => !n ? 1 : ok / n >= .9 ? 3 : ok / n >= .75 ? 2 : 1;

const words = [...new Set([...vowelPool('oiaeu'), ...pairWords, ...Object.keys(CARDS), ...TOWER_WORDS])];
export const CLIPS = {
  ...TOWER_CLIPS,
  ...Object.fromEntries(words.map(w => ['w_' + w, w])),
  p_find: 'Listen, and tap the word you hear.',
  p_sound: "Let's sound it out.",
  p_cards: 'Now tap a card to use your power!',
  p_dodged: 'You hopped out of the way!',
  p_recharge: 'Recharge!',
  p_win: "You did it! The robot is fixed, and now it's your friend!",
  p_pick: 'Pick a new card for your deck.',
  p_map: 'Tap the glowing robot to start!',
  p_intro_o1: 'Welcome to the robot workshop! Here comes Dot-Bot! Read words to charge up your power.',
  p_intro_o2: 'Welcome to the oil factory! Here comes Bob-Bot! He sprays oil, so here is a mop card to clean it up. This time, listen to the end of each word.',
  p_intro_o3: 'Welcome to the junkyard! Here comes Tom-Bot! Now the start or the end can change. Look at every letter!',
  p_intro_o4: "Up on the rooftop at night... Uh oh! It's the big boss, Mop-Bot! Use everything you've learned!",
  p_intro_i1: 'A brand new floor! Welcome to the sunny beach! Here comes Tin-Bot! These words all have a new sound in the middle.',
  p_intro_i2: 'Brrr! Welcome to the icy sea! Here comes Fin-Bot! He hides behind snow, so here is a dig card to dig him out. Listen to the end of each word.',
  p_intro_i3: 'Welcome to the snowy woods! Here comes Pig-Bot! The start or the end can change. Look at every letter!',
  p_intro_i4: "Deep inside the ice cave... Uh oh! It's the big boss, Big-Bot! He is huge! Use everything you've learned!",
  p_intro_a1: 'Another new floor! Three, two, one, blast off! Welcome to the moon! Here comes Can-Bot! Listen for the new sound in the middle.',
  p_intro_a2: 'Welcome to the circus! Here comes Hat-Bot! He has a sneaky rat, so here is a cat card to chase it away. Listen to the end of each word.',
  p_intro_a3: 'Welcome to the secret tunnels! Here comes Rat-Bot! The start or the end can change. Look at every letter!',
  p_intro_a4: "Welcome to the spooky castle... Uh oh! It's the big boss, Bat-Bot! Use everything you've learned!",
  p_intro_e1: 'Another new floor! Welcome to the farm! Here comes Hen-Bot! Listen for the new sound in the middle.',
  p_intro_e2: 'Welcome to the sky, way up in the clouds! Here comes Jet-Bot! He sends out buzzing bugs, so here is a net card to catch them. Listen to the end of each word.',
  p_intro_e3: 'Welcome to the giant mushroom forest! Here comes Web-Bot! The start or the end can change. Look at every letter!',
  p_intro_e4: "Welcome to the volcano! Uh oh! It's the big boss, Rex-Bot! Use everything you've learned!",
  p_intro_x1: 'Welcome to the mix-up floor! This is the giant toy box, and here comes Tip-Top! Now only the middle sound changes. Look at the middle letter!',
  p_intro_x2: 'Welcome to the park! Here comes Hop-Cat! Look at the middle letter!',
  p_intro_x3: 'Welcome to the hot desert! Here comes Zig-Zag! Look at the middle letter!',
  p_intro_x4: 'Welcome to candy land! Here comes Pep-Pop! Look at the middle letter!',
  p_intro_x5: 'Welcome to the tall mountains! Here comes Red-Ram! Look at the middle letter!',
  p_intro_x6: 'Welcome to the clock tower! Uh oh, here comes the big boss, Big-Ben! These two sounds are very tricky. Listen carefully to the middle!',
  p_intro_z1: 'You made it to the very top floor! Welcome to the space station! Here comes Mega-Bot! Now the middle can be any sound you know!',
  p_intro_z2: 'Welcome to the golden palace... Here comes King-Bot, the biggest boss of them all! You are ready for this!',
  p_read: 'Read this word all by yourself, then tap its picture.',
  p_oil: 'Oil! Tap your mop card to clean it up.',
  p_snow: 'He is hiding behind the snow! Tap your dig card to dig him out.',
  p_rat: 'A sneaky rat is fixing the robot! Tap your cat card to chase it away.',
  p_bugs: 'Buzzing bugs! Tap your net card to catch them.',
  p_sting: 'Ouch! The bugs got you!',
  p_slip: 'Whoa, slippery!',
  p_clean: 'All clean!',
  p_angry: "Uh oh, it's getting angry!",
  p_stars3: 'Wow! Three stars!',
  p_stars2: 'Great job! Two stars!',
  p_stars1: 'You fixed it! Play again any time to win more stars.',
  p_fixed: 'You got it this time!',
  p_gear_helmet: 'You won a rocket helmet! Now you are wearing it.',
  p_gear_blue: 'You won a blue power suit! Now you are wearing it.',
  p_gear_laser: 'You won a laser blaster! Now you are wearing it.',
  p_gear_cape: 'You won a hero cape! Now you are wearing it.',
  p_gear_scuba: 'You won a scuba mask! Now you are wearing it.',
  p_gear_penguin: 'You won a baby penguin! It will follow you everywhere.',
  p_gear_snowsuit: 'You won a cozy snow suit! Now you are wearing it.',
  p_gear_snowball: 'You won a snowball blaster! Now you are wearing it.',
  p_gear_space: 'You won a space helmet! Now you are wearing it.',
  p_gear_tophat: 'You won a magic top hat! Now you are wearing it.',
  p_gear_kitty: 'You won a robot kitty! It will follow you everywhere.',
  p_gear_wings: 'You won bat wings! Now you are wearing them.',
  p_gear_chick: 'You won a baby chick! It will follow you everywhere.',
  p_gear_jetpack: 'You won a jet pack! Now you are wearing it.',
  p_gear_star: 'You won a star blaster! Now you are wearing it.',
  p_gear_rexsuit: 'You won a dinosaur suit! Now you are wearing it.',
  p_gear_propeller: 'You won a propeller hat! Now you are wearing it.',
  p_gear_bunny: 'You won bunny ears! Now you are wearing them.',
  p_gear_zigzag: 'You won a lightning suit! Now you are wearing it.',
  p_gear_candy: 'You won a candy blaster! Now you are wearing it.',
  p_gear_viking: 'You won a helmet with horns! Now you are wearing it.',
  p_gear_owl: 'You won a baby owl! It will follow you everywhere.',
  p_gear_galaxy: 'You won a galaxy suit! Now you are wearing it.',
  p_gear_gold: 'You won the golden suit! You are the champion of Word Bolt!',
  p_closet: 'Tap clothes to put them on. Use your coins to get new ones!',
  p_coins: 'You won coins!',
  p_poor: 'You need more coins. Read words and fix robots to win more!',
  p_robotgear: 'Fix a robot to win this one!',
  p_newclothes: 'You have new clothes! Tap your closet to see them.',
  p_canbuy: 'You have enough coins for new clothes! Tap your closet.',
  p_buy_crown: 'You got the crown! Now you are wearing it.',
  p_buy_cap: 'You got the baseball cap! Now you are wearing it.',
  p_buy_cowboy: 'You got the cowboy hat! Now you are wearing it.',
  p_buy_pirate: 'You got the pirate hat! Now you are wearing it.',
  p_buy_wizard: 'You got the wizard hat! Now you are wearing it.',
  p_buy_red: 'You got the red star suit! Now you are wearing it.',
  p_buy_green: 'You got the green leaf suit! Now you are wearing it.',
  p_buy_purple: 'You got the purple moon suit! Now you are wearing it.',
  p_buy_pink: 'You got the pink heart suit! Now you are wearing it.',
  p_buy_ice: 'You got the ice blaster! Now you are wearing it.',
  p_buy_fire: 'You got the fire blaster! Now you are wearing it.',
  p_buy_bubble: 'You got the bubble blaster! Now you are wearing it.',
  p_buy_bluecape: 'You got the blue cape! Now you are wearing it.',
  p_buy_starcape: 'You got the starry cape! Now you are wearing it.',
  p_buy_rainbow: 'You got the rainbow cape! Now you are wearing it.',
  p_buy_pup: 'You got a robot puppy! It will follow you everywhere.',
  p_buy_dino: 'You got a baby dinosaur! It will follow you everywhere.',
  p_floor: 'You fixed every robot on this floor! A new floor is open!',
  p_allfloors: 'You fixed every robot in the whole factory! You are a reading champion!',
  p_monsters: 'Look! A secret door opened at the top of the tower! There are monsters up there!',
  p_new: 'Here is a new sound.',
  p_new_pair: 'Look! These two letters team up to make just one sound.',
  p_win_m: "You did it! The monster isn't grumpy any more, and now it's your friend!",
  p_stars1_m: 'You made a new friend! Play again any time to win more stars.',
  p_floor_m: 'You made friends with every monster on this floor! A new floor is open!',
  p_allfloors_m: 'You made friends with every monster in the whole tower! You are a reading champion!',
  p_monstergear: 'Make friends with a monster to win this one!',
  p_cloud: 'He is hiding in a dark cloud! Tap your sun card to chase it away.',
  p_vines: 'Pokey vines! Tap your chop card to cut them down.',
  p_ouch_vines: 'Ouch! Pokey!',
  p_intro_u1: 'Welcome to the monster cave! Here comes Gus! He is very grumpy. Read words to cheer him up!',
  p_intro_u2: 'Welcome to the midnight garden! Here comes Bud! He hides in a dark cloud, so here is a sun card to chase it away. Listen to the end of each word.',
  p_intro_u3: 'Welcome to the muddy swamp! Here comes Mud-Pup! From now on, no more sounding out. Just listen to the word, and look at every letter!',
  p_intro_u4: 'Welcome to bubble land! Here comes Tub-Tub! Now the middle sound changes. Look at the middle letter!',
  p_intro_u5: "Deep in the jungle... Uh oh! It's the big boss monster, Big-Lug! Use everything you've learned!",
  p_intro_sh3: "Shhh... Welcome to the midnight library. Uh oh! It's the big boss, Big-Hush, and he wants everyone to be quiet! Use everything you've learned!",
  p_intro_ch2: 'Welcome to the big city! Here comes Chit-Chat! He never, ever stops talking! Look at the start and the end of each word.',
  p_intro_th3: "Welcome to the giant concert... Uh oh! It's the big boss, Big-Thump, and he is so loud! Use everything you've learned!",
  p_intro_ck2: 'Eww! Welcome to the slime lab! Here comes Yuck-Yuck! He is very, very sticky!',
  p_intro_ck3: "Vroom, vroom! Welcome to the race track... Uh oh! It's the big boss, Big-Truck! Use everything you've learned!",
  p_gear_ghost: 'You won a baby ghost! It will follow you everywhere.',
  p_gear_parrot: 'You won parrot wings! Now you are wearing them.',
  p_gear_rock: 'You won a rock star suit! Now you are wearing it.',
  p_gear_slime: 'You won a slime blaster! Now you are wearing it.',
  p_gear_racer: 'You won a racing helmet! Now you are wearing it.',
  p_new_way: 'Look! The same two letters can make another sound, too.',
  p_intro_s6: 'Welcome to treasure island! Here comes Cash-Dash! Listen to the end of each word.',
  p_intro_s7: 'You made it to the mix-up floor! Welcome to the grassland, where the sun is going down! Here comes Chin-Shin! These two sounds are very close. Listen carefully!',
  p_intro_s8: "Welcome to the giant kitchen... Uh oh! It's the big boss, Big-Munch, and he is hungry! Use everything you've learned!",
  p_intro_t2: 'Boom! Welcome to thunder mountain! Here comes Thud-Thud! Stomp, stomp, stomp!',
  p_intro_t4: 'Welcome to the campsite! Here comes Back-Pack! Look closely at the end of each word.',
  p_gear_crab: 'You won a baby crab! It will follow you everywhere.',
  p_gear_spots: 'You won a spotty giraffe suit! Now you are wearing it.',
  p_gear_burger: 'You won a burger hat! Now you are wearing it.',
  p_gear_storm: 'You won a thunder cape! Now you are wearing it.',
  p_gear_lantern: 'You won a lantern blaster! Now you are wearing it.',
  p_intro_s1: 'Another new floor! Welcome to the sunken ship! Here comes Mish-Mash!',
  p_intro_s2: 'Another new floor! Welcome to the chopping mill! Here comes Chip-Chop! He grows pokey vines, so here is a chop card to cut them down.',
  p_intro_s3: 'Another new floor! Welcome to the moonlight meadow! Here comes Moth-Moth!',
  p_intro_s4: 'Another new floor! Welcome to the rocky canyon! Here comes Sock-Rock! Why is he wearing a sock on his head?',
  p_intro_s5: "Welcome to the dragon's lair... Uh oh! It's the biggest monster of them all, Big-Chuck! Look for the letters that team up!",
  p_gear_horns: 'You won a furry monster hat! Now you are wearing it.',
  p_gear_flower: 'You won a flower crown! Now you are wearing it.',
  p_gear_fuzzy: 'You won a fuzzy monster suit! Now you are wearing it.',
  p_gear_duck: 'You won a rubber duck! It will follow you everywhere.',
  p_gear_fur: 'You won a shaggy monster cape! Now you are wearing it.',
  p_gear_octopus: 'You won a baby octopus! It will follow you everywhere.',
  p_gear_chomp: 'You won a chomping blaster! Now you are wearing it.',
  p_gear_moth: 'You won moth wings! Now you are wearing them.',
  p_gear_sock: 'You won a silly sock hat! Now you are wearing it.',
  p_gear_dragon: 'You won the dragon suit! You are the monster champion!',
};
// Every sound is a Sound City Reading recording in audio/phonics (tools/import-scr.py). c, k and ck share one; ss is s.
const SAME_SOUND = { k: 'c', ck: 'c', ss: 's' };
const VOICED_TH = ['this', 'that', 'then', 'them'];   // th as in this, not as in bath
export const unitClip = (u, word) => 'ph_' + (u === 'th' && VOICED_TH.includes(word) ? 'th-voiced' : u === 'oo' && BOOK_OO.includes(word) ? 'oo-book' : SAME_SOUND[u] || u);
export const wordSounds = w => units(w).map(u => unitClip(u, w));
export const SOUND_CLIPS = [...new Set(words.flatMap(wordSounds))];
// word clips a robot can ask for (its own sounds, plus earlier ones for review), so each battle loads only what it needs
// (js/levels.js floors: every word met so far on the new floors, plus the short words the wrong choices come from)
const oldWords = [...new Set([...vowelPool('oiaeu'), ...pairWords])];
const pools = {};
export const poolFor = r => pools[r.zone.id] ||= [...new Set([...oldWords, ...wordsUpTo(r.zone.id)])];
export const clipsFor = r => (r.words ? [...new Set([...r.words, ...(r.pics || []).flat(), ...(r.teach ? [r.teach[1]] : [])])] : r.pairs ? [...new Set([...pairWords, ...vowelPool('u')])]
  : vowelPool(r.vowels || { o: 'o', i: 'oi', a: 'oia', e: 'oiae', u: 'oiaeu' }[r.zone.id])).map(w => 'w_' + w);
