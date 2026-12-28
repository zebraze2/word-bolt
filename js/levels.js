// Word Bolt — the forest floors (words with two consonants together) and the oo floors. Pure data, no DOM.
// Three levels a floor: two that sound words out, then a boss that doesn't.
const w = s => s.split(' ');

// ---------- words ----------
// Dropped because the voice said them unclearly: took, shook, crook, pinch, finch, proof, froth, broth.
// No w, v, x, y or z anywhere: there is no human recording of those letters yet.
const nd = w('hand sand land band bend send pond mend'), nt = w('tent dent bent rent sent hunt mint hint');
const st = w('nest best rest test fast last past list mist fist dust must just rust'), ft = w('gift lift left soft raft mask desk disk task');
const mp = w('jump bump lump dump camp lamp damp ramp limp'), lk = w('milk silk help belt melt felt gulp tilt');
const s1 = w('stop stem step spot spin spit'), s2 = w('snap snug snip sled slip slam slug slid skip skin');
const fl = w('flag flat flap flip clap clip club clam'), pl = w('plug plan plum plot glad blob');
const cr = w('frog crab crib drum drop drip drag'), gr = w('trip trap trot grab grin grid grip brag');
const ck1 = w('truck track trick brick crack stick stuck stack'), ck2 = w('clock block black click slick snack smack');
const sh1 = w('crash crush brush trash fresh'), sh2 = w('flash flush blush smash clash stash');
const ch1 = w('lunch munch bunch punch hunch'), ch2 = w('bench ranch');
const sh3 = w('chest chimp champ shelf shift'), th3 = w('cloth thump');
const five1 = w('stamp stump stand plant plump clamp'), five2 = w('blend blast crust trust frost print spent crisp grand grunt drift craft slept crept');
const moon1 = w('moon noon soon root boot'), moon2 = w('hoot loot toot food mood'), moon3 = w('pool cool tool fool hoop loop'), moon4 = w('room roof goof doom');
const moon5 = w('tooth shoot booth'), moon6 = w('spoon broom stool spool scoop bloom stoop');
const book1 = w('book look cook hook'), book2 = w('nook'), book3 = w('good hood foot'), book4 = w('soot stood'), book5 = w('brook');
export const BOOK_OO = [...book1, ...book2, ...book3, ...book4, ...book5];   // oo as in book, not as in moon
const ends = [...nd, ...nt, ...st, ...ft, ...mp, ...lk], starts = [...s1, ...s2, ...fl, ...pl, ...cr, ...gr];
const long = [...ck1, ...ck2, ...sh1, ...sh2, ...ch1, ...ch2, ...sh3, ...th3, ...five1, ...five2];
const moon = [...moon1, ...moon2, ...moon3, ...moon4, ...moon5, ...moon6];

// ---------- floors ----------
// [id, name, words, the place, { teach, pics, gear, scene, look }]. look and scene are read by js/forest.js and js/critters.js.
const FLOORS = [
  // two sounds at the end
  { id: 'f1', tiles: ['-nd', '-nt'], rows: [
    ['Land-Leaf', nd, 'the leafy forest', { teach: ['nd', 'hand'], hello: 'The tower goes up into the trees! ' }],
    ['Mint-Sprout', nt, 'the mint garden', { teach: ['nt', 'tent'] }],
    ['Big-Grand', [...nd, ...nt], 'the biggest tree in the forest', { pics: [['hand', 'tent', 'pond']] }]] },
  { id: 'f2', tiles: ['-st', '-ft'], rows: [
    ['Nest-Nut', st, "the squirrel's treetop", { teach: ['st', 'nest'] }],
    ['Soft-Moss', ft, 'the mossy hollow', { teach: ['ft', 'gift'] }],
    ['Big-Frost', [...st, ...ft], 'the frosty pine hill', { pics: [['nest', 'gift', 'desk']] }]] },
  { id: 'f3', tiles: ['-mp', '-lk'], rows: [
    ['Stump-Lump', mp, 'the lumpy stump yard', { teach: ['mp', 'lamp'] }],
    ['Milk-Pod', lk, 'the milkweed field', { teach: ['lk', 'milk'] }],
    ['Big-Damp', [...mp, ...lk], 'the damp river bank', { pics: [['lamp', 'milk', 'belt']] }]] },
  { id: 'f4', tiles: ['-nd', '-st', '-mp', '-lk'], rows: [
    ['Rust-Leaf', [...nd, ...nt, ...st], 'the red leaf park'],
    ['Bent-Twig', [...ft, ...mp, ...lk], 'the crooked woods'],
    ['Big-Dust', ends, 'the dry, dusty plain', { pics: [['hand', 'tent', 'pond'], ['nest', 'gift', 'desk'], ['lamp', 'milk', 'belt']] }]] },
  // two sounds at the start
  { id: 'g1', tiles: ['st-', 'sl-'], rows: [
    ['Stem-Stop', s1, 'the windy hilltop', { teach: ['st', 'stop'] }],
    ['Snap-Snip', s2, 'the pinecone trail', { teach: ['sl', 'sled'] }],
    ['Big-Spin', [...s1, ...s2], 'palm tree island', { pics: [['sled', 'slug', 'sock']] }]] },
  { id: 'g2', tiles: ['fl-', 'pl-'], rows: [
    ['Flip-Flap', fl, 'the butterfly glade', { teach: ['fl', 'flag'] }],
    ['Plum-Plop', pl, 'the berry patch', { teach: ['pl', 'plug'] }],
    ['Big-Clap', [...fl, ...pl], 'the quiet stone garden', { pics: [['flag', 'plug', 'clam']] }]] },
  { id: 'g3', tiles: ['cr-', 'tr-'], rows: [
    ['Crab-Grass', cr, 'the tall, tickly grass', { teach: ['cr', 'crab'] }],
    ['Drip-Drop', gr, 'the rainy mushroom wood', { teach: ['tr', 'trap'] }],
    ['Big-Trunk', [...cr, ...gr], 'the white birch woods', { pics: [['frog', 'crab', 'drum']] }]] },
  { id: 'g4', tiles: ['st-', 'fl-', 'pl-', 'cr-'], rows: [
    ['Slip-Slap', [...s1, ...s2, ...fl], 'the golden road'],
    ['Plump-Plump', [...pl, ...cr, ...gr], 'the pumpkin patch'],
    ['Big-Grump', starts, 'the dark, grumpy woods', { pics: [['sled', 'slug', 'plug'], ['flag', 'frog', 'clam'], ['crab', 'drum', 'plug']] }]] },
  // five letters
  { id: 'h1', tiles: ['tr-ck'], rows: [
    ['Brick-Stick', ck1, 'the log cabin', { teach: ['tr', 'truck'], long: true }],
    ['Black-Bulb', ck2, 'the black lagoon', { teach: ['cl', 'clock'] }],
    ['Big-Crack', [...ck1, ...ck2], 'the rocky cliff', { pics: [['truck', 'clock', 'brick']] }]] },
  { id: 'h2', tiles: ['cr-sh'], rows: [
    ['Crash-Crush', sh1, 'the windy canyon', { teach: ['br', 'brush'] }],
    ['Blush-Bush', sh2, 'the rose garden'],
    ['Big-Flash', [...sh1, ...sh2], 'the twinkling pine woods', { pics: [['brush', 'brick', 'truck'], ['clock', 'fish']] }]] },
  { id: 'h3', tiles: ['l-nch'], rows: [
    ['Munch-Lunch', ch1, 'the picnic park', { teach: ['nch', 'lunch'] }],
    ['Pinch-Pinch', [...ch2, 'lunch', 'munch', 'punch'], 'the prickly desert', { teach: ['nch', 'bench'] }],
    ['Big-Crunch', [...ch1, ...ch2], 'the apple orchard', { pics: [['bench', 'brush', 'nest'], ['chin', 'chip', 'bench']] }]] },
  { id: 'h4', tiles: ['ch-st', 'cl-th'], rows: [
    ['Chest-Nut', sh3, 'the treasure tree', { teach: ['st', 'chest'] }],
    ['Froth-Fern', th3, 'the foamy waterfall', { teach: ['cl', 'cloth'] }],
    ['Big-Shift', [...sh3, ...th3], 'the spooky marsh', { pics: [['chest', 'shelf', 'bench']] }]] },
  { id: 'h5', tiles: ['st-mp', 'bl-nd'], rows: [
    ['Crisp-Leaf', five1, 'the crunchy fall forest', { teach: ['pl', 'plant'] }],
    ['Stamp-Stomp', five2, 'the muddy trail'],
    ['Big-Blast', [...five1, ...five2], 'the hot lava beach', { pics: [['plant', 'stamp', 'chest'], ['plug', 'tent']] }]] },
  { id: 'h6', tiles: ['tr-ck', 'cr-sh', 'l-nch', 'st-mp'], rows: [
    ['Clump-Clump', [...ck1, ...ck2, ...sh1, ...sh2], 'the beaver dam'],
    ['Grand-Plant', [...ch1, ...ch2, ...sh3, ...th3, ...five1], 'the giant greenhouse'],
    ['King-Trunk', long, 'the heart of the forest', { pics: [['truck', 'brush', 'brick'], ['clock', 'clam', 'chest'], ['bench', 'shelf', 'shed'], ['plant', 'stamp', 'plug']] }]] },
  // oo as in moon
  { id: 'm1', tiles: ['oo'], icon: 'moon', rows: [
    ['Moon-Loon', moon1, 'the moon lake', { teach: ['oo', 'moon'], hello: 'You made it past the trees! ' }],
    ['Boot-Toot', moon2, 'the giant boot shop'],
    ['Big-Hoot', [...moon1, ...moon2], 'the midnight barn', { pics: [['moon', 'boot', 'mop']] }]] },
  { id: 'm2', tiles: ['oo'], icon: 'moon', rows: [
    ['Cool-Pool', moon3, 'the swimming pool'],
    ['Loop-Hoop', moon4, 'the roller coaster park'],
    ['Big-Goof', [...moon1, ...moon2, ...moon3, ...moon4], 'the silly fun house', { pics: [['moon', 'boot', 'pool'], ['mop', 'pop']] }]] },
  { id: 'm3', tiles: ['oo', 'sp-'], icon: 'moon', rows: [
    ['Tooth-Toot', [...moon5, ...moon3], 'the toothy cave', { teach: ['oo', 'tooth'] }],
    ['Spoon-Scoop', moon6, 'the ice cream shop', { teach: ['sp', 'spoon'] }],
    ['Big-Broom', [...moon5, ...moon6, ...moon4], "the witch's house", { pics: [['spoon', 'broom', 'tooth'], ['moon', 'boot', 'pool']] }]] },
  // oo as in book
  { id: 'b1', tiles: ['oo'], icon: 'book', rows: [
    ['Book-Nook', book1, 'the cozy book nook', { teach: ['oo', 'book'] }],
    ['Look-Look', [...book1, ...book2], 'the hall of mirrors'],
    ['Big-Cook', [...book1, ...book2], "the cook's cabin", { pics: [['book', 'hook', 'lock']] }]] },
  { id: 'b2', tiles: ['oo'], icon: 'book', rows: [
    ['Good-Hood', book3, "the path to grandma's house", { teach: ['oo', 'foot'] }],
    ['Foot-Soot', [...book3, ...book4], 'the dusty chimney'],
    ['Big-Foot', [...book1, ...book2, ...book3, ...book4], 'the snowy mountain top', { pics: [['book', 'hook', 'foot']] }]] },
  { id: 'b3', tiles: ['oo', 'br-'], icon: 'book', rows: [
    ['Hook-Crook', [...book5, ...book1], 'pirate bay', { teach: ['br', 'brook'] }],
    ['Brook-Fish', [...book5, ...book3, ...book4], 'the bubbling brook'],
    ['Big-Shook', BOOK_OO, 'earthquake valley', { pics: [['book', 'hook', 'foot'], ['fish', 'lock', 'rock']] }]] },
  // all mixed together
  { id: 'y1', tiles: ['oo', 'oo'], icon: 'both', rows: [
    ['Moon-Foot', [...moon1, ...moon2, ...book1, ...book3], 'the purple planet', { hint: ' Watch out! O O can make two sounds now.' }],
    ['Cook-Loop', [...moon3, ...moon4, ...book1, ...book2], 'the gingerbread village'],
    ['Big-Boom', [...moon, ...BOOK_OO], 'the fireworks fair', { pics: [['book', 'boot', 'moon'], ['foot', 'hook', 'tooth'], ['spoon', 'broom', 'pool']] }]] },
  { id: 'y2', tiles: ['oo', 'fl-'], icon: 'both', rows: [
    ['Bloom-Frog', [...moon1, ...moon6, ...s1, ...fl, ...pl], 'the lily pond'],
    ['Snoop-Snap', [...moon5, ...moon6, ...book5, ...s2, ...cr, ...gr], 'the foggy street'],
    ['Big-Scoop', [...moon, ...BOOK_OO, ...starts], 'the dig site', { pics: [['broom', 'spoon', 'plug'], ['book', 'boot', 'crab'], ['frog', 'flag', 'foot'], ['sled', 'slug', 'drum']] }]] },
  { id: 'y3', tiles: ['oo', '-mp', 'tr-ck', 'cr-sh'], icon: 'both', rows: [
    ['Stomp-Chomp', [...moon2, ...moon5, ...ck1, ...sh1, ...mp], 'dinosaur land'],
    ['Flash-Bat', [...book3, ...book5, ...ck2, ...sh2, ...ch1, ...st], 'the crystal sky'],
    ['Big-Brush', [...moon6, ...book1, ...ends, ...long], 'the paint factory', { pics: [['brush', 'broom', 'brick'], ['truck', 'tooth', 'tent'], ['chest', 'nest', 'desk'], ['hand', 'hook', 'lamp']] }]] },
  { id: 'y4', tiles: ['oo', 'st-', 'l-nch', 'pl-'], icon: 'both', rows: [
    ['Spook-Ship', [...moon, ...starts, ...ch1, ...ch2, ...th3], 'the spooky ship'],
    ['Blast-Boot', [...BOOK_OO, ...five1, ...five2, ...ends], 'the rocket base'],
    ['King-Chomp', [...moon, ...BOOK_OO, ...ends, ...starts, ...long], 'the castle at the top of the world', { pics: [['spoon', 'stamp', 'sled'], ['truck', 'tooth', 'tent'], ['book', 'brush', 'broom'], ['plant', 'plug', 'pool'], ['clock', 'clam', 'crab'], ['foot', 'flag', 'frog']] }]] },
];
const FOREST_MOVES = [['z1', 'leaves', 'z2'], ['nuts', 'z1', 'z2'], ['z1', 'leaves', 'z2'], ['z2', 'nuts', 'z2']];
const OTHER_MOVES = [['z1', 'cloud', 'z2'], ['bugs', 'z1', 'z2'], ['z1', 'snow', 'z2'], ['z1', 'oil', 'z2'], ['rat', 'z1', 'z2'], ['z1', 'vines', 'z2']];
// the boss of each floor gives clothes; the other two give a baby version of themselves
export const BOSS_GEAR = {
  f1c: ['leafcrown', 'a leaf crown', 'it'], f2c: ['nesthat', 'a bird nest hat', 'it'], f3c: ['leafsuit', 'a leaf suit', 'it'], f4c: ['leafcape', 'a leaf cape', 'it'],
  g1c: ['acorncap', 'an acorn hat', 'it'], g2c: ['butterfly', 'butterfly wings', 'them'], g3c: ['froghat', 'a frog hat', 'it'], g4c: ['barksuit', 'a tree suit', 'it'],
  h1c: ['logblast', 'a log blaster', 'it'], h2c: ['lightsuit', 'a twinkle light suit', 'it'], h3c: ['applehat', 'an apple hat', 'it'], h4c: ['vinecape', 'a vine cape', 'it'], h5c: ['lavablast', 'a lava blaster', 'it'], h6c: ['kingcape', 'the forest king cape', 'it'],
  m1c: ['moonhat', 'a sleepy moon hat', 'it'], m2c: ['clownsuit', 'a silly clown suit', 'it'], m3c: ['spoonblast', 'a giant spoon blaster', 'it'],
  b1c: ['chefhat', 'a chef hat', 'it'], b2c: ['yetisuit', 'a snow monster suit', 'it'], b3c: ['hookblast', 'a pirate hook', 'it'],
  y1c: ['rockethat', 'a firework hat', 'it'], y2c: ['digblast', 'a drill blaster', 'it'], y3c: ['paintcape', 'a paint cape', 'it'], y4c: ['champsuit', 'the champion suit', 'it'],
};

const REWARDS = { f1: ['jump', 'help'], g1: ['sled', 'flag'], g3: ['frog', 'drum'], h1: ['truck', 'snack'], h2: ['brush'], m1: ['boot'], m3: ['spoon'], b1: ['book', 'hook'] };
const COLOR = { f: '#3E9E4F', g: '#2F8F7A', h: '#8A6A1F', m: '#4B5BD6', b: '#B5652A', y: '#C0408F' };
export const TOWER = [];          // zones, in the same shape as ZONES in data.js
export const TOWER_CLIPS = {};    // spoken lines
FLOORS.forEach((f, fi) => {
  const forest = 'fgh'.includes(f.id[0]);
  const zone = { id: f.id, label: f.tiles.join(' '), tiles: f.tiles, icon: f.icon, color: COLOR[f.id[0]], monsters: true, forest, rewards: REWARDS[f.id] || [], robots: [] };
  f.rows.forEach(([name, words, place, o = {}], i) => {
    const id = f.id + 'abc'[i], boss = i === 2;
    const moves = forest ? FOREST_MOVES[(fi + i) % 4] : OTHER_MOVES[(fi * 3 + i) % 6];
    zone.robots.push({ id, name, mode: boss ? 'nearboss' : 'near', words, pics: o.pics, teach: o.teach, longTalk: o.long, boss, tiles: f.tiles, icon: f.icon, forest,
      hp: 22 + Math.round(fi * .22) + i + (boss ? 4 : 0), intents: moves, phase2: boss ? ['z2', forest ? (moves.includes('nuts') ? 'leaves' : 'nuts') : 'vines', 'z2'] : undefined,
      scene: id, gear: boss ? BOSS_GEAR[id][0] : 'baby_' + id, look: { monster: id, size: boss ? 1.18 : 1 } });
    TOWER_CLIPS['p_intro_' + id] = boss
      ? `Welcome to ${place}... Uh oh! It's the big boss, ${name}! ${fi === FLOORS.length - 1 ? "This is the very top! Use everything you've learned!" : "Use everything you've learned!"}`
      : `${o.hello || (i ? '' : 'Another new floor! ')}Welcome to ${place}! Here comes ${name}!${o.hint || ''}`;
    if (boss) { const [g, what, it] = BOSS_GEAR[id]; TOWER_CLIPS['p_gear_' + g] = `You won ${what}! Now you are wearing ${it}.`; }
    else TOWER_CLIPS['p_gear_baby_' + id] = `You won a baby ${name}! It will follow you everywhere.`;
  });
  TOWER.push(zone);
});
Object.assign(TOWER_CLIPS, {
  p_forest: 'Whoa! The tower grew way up into the trees! There are leaf monsters up there!',
  p_new_blend: 'Listen closely. These two sounds go together.',
  p_new_long: 'Wow, these words are really long! Look at every letter.',
  p_leaves: 'He is hiding in the leaves! Tap your fan card to blow them away.',
  p_nuts: 'Nuts are falling from the tree! Tap your lid card to stop them.',
  p_ouch_nuts: 'Ouch! Bonk!',
});
export const TOWER_WORDS = [...new Set([...ends, ...starts, ...long, ...moon, ...BOOK_OO])];
// words he has met by the time he reaches this floor, so wrong choices are never brand new patterns
export const wordsUpTo = zone => { const out = new Set(); for (const z of TOWER) { z.robots.forEach(r => r.words.forEach(x => out.add(x))); if (z.id === zone) break; } return [...out]; };
