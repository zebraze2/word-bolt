// Word Bolt — game data. Pure module (no DOM) so tools/make-audio.py can import CLIPS.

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
};
// only used when vowels are mixed (job/jab, him/hem)
const MIX_EXTRA = ['jab', 'hem'];
export const poolOf = v => [...new Set([...WORDS[v].first.flat(), ...WORDS[v].last.flat()])];
export const vowelPool = vs => [...vs].flatMap(v => [...poolOf(v), ...MIX_EXTRA.filter(w => w[1] === v)]);
// words that turn into another word when only the middle changes, within these vowels (hot/hit/hat)
export const swapsOf = (w, vs) => vowelPool(vs).filter(x => x !== w && x[0] === w[0] && x[2] === w[2]);
export const swapWords = vs => vowelPool(vs).filter(w => swapsOf(w, vs).length >= (vs.length > 2 ? 2 : 1));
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
];
for (const z of ZONES) for (const r of z.robots) { r.zone = z; r.intro = 'p_intro_' + r.id; }
export const ROBOTS = ZONES.flatMap(z => z.robots);
// each trick, and the word card that undoes it
export const HAZARDS = {
  oil: { card: 'mop' },    // slip: lose a heart each turn it's there
  snow: { card: 'dig' },   // the robot hides behind it: hits do half
  rat: { card: 'cat' },    // brings the robot its bolts back: it heals a little each turn
  bugs: { card: 'net' },   // sting: lose a heart each turn they're there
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
};
export const START_DECK = ['bop', 'bop', 'bop', 'hop', 'hop', 'pop'];

export const HEARTS = 5;
export const WORDS_PER_TURN = 3;
export const HAND_SIZE = 3;
// stars from words read right: 3 at 90%+, 2 at 75%+. A score only, never a gate.
export const starsFor = (ok, n) => !n ? 1 : ok / n >= .9 ? 3 : ok / n >= .75 ? 2 : 1;

const words = [...new Set([...vowelPool('oiae'), ...Object.keys(CARDS)])];
export const CLIPS = {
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
};
export const LETTERS = [...new Set(words.join(''))];
// Every letter sound is a Sound City Reading recording in audio/phonics (tools/import-scr.py).
export const letterClip = l => 'ph_' + l;
// word clips a robot can ask for (its own vowels, plus earlier ones for review), so each battle loads only what it needs
export const clipsFor = r => vowelPool(r.vowels || 'oiae'.slice(0, 'oiae'.indexOf(r.zone.id) + 1)).map(w => 'w_' + w);
