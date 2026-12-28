// Word Bolt — drawings for the monster floors (u, then sh/ch/th/ck): monsters, worlds, tricks, prizes, pictures.
import { grad, floor, many, dots, cloud } from './worlds.js';

// ---------- monsters ----------
// Same 150 x 190 box as the robots, feet at y = 182. Each one has its own outline, so none of them look like a robot in a costume.
// .glitch is the grumpy face and .heart the happy one; the game fades between them.
export const mirror = s => `${s}<g transform="translate(150,0) scale(-1,1)">${s}</g>`;
export const eye = (x, y, r, look = -2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x + look}" cy="${y + 1}" r="${r * .52}" fill="#1D2433"/><circle cx="${x + look + r * .2}" cy="${y - r * .2}" r="${r * .18}" fill="#fff"/>`;
export const brow = (x1, y1, x2, y2, c) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`;
// grumpy: frown (or `sad`); happy: big smile and pink cheeks
export const face = (x, y, w, { brows = '', sad = '', happy = '', cheeks = w + 10 } = {}) => `
  <g class="glitch">${brows}${sad || `<path d="M${x - w} ${y + 9} Q${x} ${y - 9} ${x + w} ${y + 9}" stroke="#1D2433" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${x - w * .5} ${y + 2} l4 -11 6 9z" fill="#fff"/>`}</g>
  <g class="heart" opacity="0">${happy || `<path d="M${x - w} ${y - 4} Q${x} ${y + 2} ${x + w} ${y - 4} Q${x + w * .8} ${y + 20} ${x} ${y + 21} Q${x - w * .8} ${y + 20} ${x - w} ${y - 4}Z" fill="#7A1F3D"/><path d="M${x - w * .5} ${y + 15} Q${x} ${y + 5} ${x + w * .5} ${y + 15} Q${x} ${y + 24} ${x - w * .5} ${y + 15}Z" fill="#FF7BA0"/>`}
    <circle cx="${x - cheeks}" cy="${y - 5}" r="6.5" fill="#FF7BA0" opacity=".6"/><circle cx="${x + cheeks}" cy="${y - 5}" r="6.5" fill="#FF7BA0" opacity=".6"/></g>`;
// a round, tufty outline
export const fluff = (cx, cy, rx, ry, n, d, c) => {
  const p = i => [cx + Math.cos(i / n * Math.PI * 2) * rx, cy + Math.sin(i / n * Math.PI * 2) * ry];
  let s = '';
  for (let i = 0; i < n; i++) {
    const [x, y] = p(i), [x2, y2] = p(i + 1), a = (i + .65) / n * Math.PI * 2;
    s += `${i ? '' : `M${x.toFixed(1)} ${y.toFixed(1)}`}Q${(cx + Math.cos(a) * (rx + d * 2)).toFixed(1)} ${(cy + Math.sin(a) * (ry + d * 2)).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }
  return `<path d="${s}Z" fill="${c}"/>`;
};
export const ground = (rx = 58) => `<ellipse cx="75" cy="182" rx="${rx}" ry="8" fill="#000" opacity=".14"/>`;

const MONSTERS = {
  // one-eyed pink furball
  gus: { top: -8, art: `${ground()}
    ${mirror('<path d="M50 160 V178 M38 180 H56" stroke="#A82F74" stroke-width="11" stroke-linecap="round"/><path d="M22 112 Q2 118 -2 138" stroke="#D9489B" stroke-width="13" stroke-linecap="round" fill="none"/>')}
    ${mirror('<path d="M46 48 Q34 24 40 -4 Q58 14 64 38Z" fill="#FFD23F"/><path d="M42 14 l13 6 M43 27 l15 5" stroke="#E0A800" stroke-width="4"/>')}
    ${fluff(75, 104, 58, 62, 17, 7, '#E85BAA')}<ellipse cx="75" cy="132" rx="34" ry="27" fill="#F9A8D4"/>
    ${eye(75, 82, 25)}${face(75, 126, 18, { brows: brow(48, 54, 100, 60, '#A82F74') })}` },
  // a grumpy flower in a pot of leaves
  bud: { top: 0, art: `${ground(50)}
    ${many(9, i => `<ellipse cx="75" cy="22" rx="17" ry="25" fill="${i % 2 ? '#A78BFA' : '#8B5CF6'}" transform="rotate(${i * 40} 75 62)"/>`)}
    <path d="M75 100 V160" stroke="#2F8F52" stroke-width="16"/>${mirror('<path d="M72 132 C40 100 10 108 -2 128 C22 144 52 146 72 138Z" fill="#4CBF6B"/><path d="M66 134 Q36 120 8 127" stroke="#2F8F52" stroke-width="3.5" fill="none"/>')}
    <path d="M22 160 Q75 138 128 160 L118 180 H32Z" fill="#8A5A34"/><path d="M22 160 Q75 146 128 160 Q75 172 22 160Z" fill="#A9743F"/>
    <circle cx="75" cy="62" r="38" fill="#FFD84D"/><circle cx="75" cy="62" r="38" fill="none" stroke="#F2B632" stroke-width="4"/>
    ${eye(60, 54, 11)}${eye(90, 54, 11)}${face(75, 78, 13, { brows: brow(47, 38, 67, 45, '#B07800') + brow(103, 38, 83, 45, '#B07800'), cheeks: 25 })}` },
  // dripping mud hound
  mudpup: { top: 12, art: `${ground(66)}
    <path d="M128 130 Q160 122 156 92 Q148 104 128 104Z" fill="#6E4526"/>
    <path d="M12 182 C8 120 20 88 40 80 H110 C132 90 142 122 138 182 Q126 170 116 182 Q104 168 92 182 Q78 168 64 182 Q50 168 38 182 Q24 170 12 182Z" fill="#8A5A34"/>
    ${mirror('<path d="M34 34 C4 16 -8 48 0 92 C16 98 30 84 38 62Z" fill="#5E3A1E"/>')}
    <path d="M26 62 C26 22 124 22 124 62 C126 102 110 114 75 114 C40 114 24 102 26 62Z" fill="#A9743F"/>
    <ellipse cx="75" cy="86" rx="33" ry="23" fill="#C99A66"/><ellipse cx="75" cy="72" rx="12" ry="8" fill="#1D2433"/>
    ${eye(54, 52, 12)}${eye(96, 52, 12)}<path d="M44 28 q-4 16 4 20 q8 -4 4 -21z M96 26 q0 10 6 12 q6 -2 4 -10z M52 126 q-4 18 5 20 q8 -4 5 -20z M98 128 q-2 14 6 16 q7 -4 4 -16z" fill="#5E3A1E"/>
    ${face(75, 93, 15, { brows: brow(40, 35, 64, 42, '#5E3A1E') + brow(110, 35, 86, 42, '#5E3A1E'), cheeks: 36 })}` },
  // a bubbly blue blob in a bathtub
  tubtub: { top: 6, art: `${ground(66)}
    <path d="M30 120 C24 60 40 16 75 16 C110 16 126 60 120 120Z" fill="#3BB3E4"/><path d="M42 64 Q46 36 66 28" stroke="#BDEBFF" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${mirror('<path d="M32 96 Q6 88 2 66" stroke="#3BB3E4" stroke-width="15" fill="none" stroke-linecap="round"/>')}
    <circle cx="58" cy="16" r="11" fill="#fff" stroke="#BDEBFF" stroke-width="2.5"/><circle cx="76" cy="10" r="14" fill="#fff" stroke="#BDEBFF" stroke-width="2.5"/><circle cx="94" cy="17" r="10" fill="#fff" stroke="#BDEBFF" stroke-width="2.5"/>
    ${eye(75, 42, 11)}${eye(54, 60, 10)}${eye(96, 60, 10)}${face(75, 87, 17, { brows: brow(40, 45, 62, 50, '#1B7FAE') + brow(110, 45, 88, 50, '#1B7FAE') })}
    <path d="M6 116 H144 C144 158 130 172 108 172 H42 C20 172 6 158 6 116Z" fill="#fff"/><path d="M20 150 Q75 164 130 150 Q122 172 108 172 H42 Q28 172 20 150Z" fill="#DCE8F3"/><rect x="-2" y="108" width="154" height="14" rx="7" fill="#EAF2FA" stroke="#C9D8E8" stroke-width="2.5"/>
    <path d="M36 171 L28 182 M114 171 L122 182" stroke="#FFC531" stroke-width="10" stroke-linecap="round"/>
    ${[[20, 104, 9], [40, 100, 12], [62, 104, 9], [90, 103, 11], [112, 99, 12], [132, 104, 8]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#BDEBFF" stroke-width="2.5"/>`).join('')}` },
  // boss: huge and shaggy
  biglug: { top: -10, art: `${ground(74)}
    ${mirror('<path d="M46 34 C12 30 4 8 14 -10 C22 6 36 10 58 16Z" fill="#F6E7D0"/><path d="M14 94 C-16 110 -22 142 -8 164" stroke="#2F8F6B" stroke-width="27" fill="none" stroke-linecap="round"/><path d="M-18 164 l-3 12 M-8 168 l0 12 M2 165 l4 11" stroke="#F6E7D0" stroke-width="6" stroke-linecap="round"/><path d="M34 168 H60" stroke="#226E52" stroke-width="25" stroke-linecap="round"/>')}
    ${fluff(75, 98, 66, 76, 21, 7, '#3BAF83')}
    <path d="M36 122 l9 13 9 -13 9 13 12 -13 9 13 9 -13 9 13 9 -13 Q118 162 75 164 Q32 162 36 122Z" fill="#8FE0BF"/>
    ${eye(50, 58, 14)}${eye(100, 58, 14)}<path d="M66 66 h18 l-9 11z" fill="#226E52"/>
    ${face(75, 95, 28, { brows: brow(30, 36, 64, 47, '#1B5842') + brow(120, 36, 86, 47, '#1B5842'), sad: '<path d="M44 106 Q75 82 106 106 Q75 100 44 106Z" fill="#1D2433" stroke="#1D2433" stroke-width="4" stroke-linejoin="round"/><path d="M50 103 L55 82 L62 98Z M100 103 L95 82 L88 98Z" fill="#fff"/>' })}` },
  // patchwork octopus
  mishmash: { top: 4, art: `${ground(66)}
    ${mirror('<path d="M56 128 C48 160 22 150 8 172" stroke="#7C4DBC" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M40 116 C14 126 4 112 -8 126" stroke="#F0944D" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M66 134 C66 158 56 162 50 178" stroke="#2FB5A8" stroke-width="16" fill="none" stroke-linecap="round"/><g fill="#fff" opacity=".6"><circle cx="30" cy="155" r="3"/><circle cx="17" cy="162" r="3"/><circle cx="14" cy="120" r="3"/><circle cx="60" cy="160" r="3"/></g>')}
    <path d="M22 88 C16 30 46 8 75 8 C104 8 134 30 128 88 C128 126 110 140 75 140 C40 140 22 126 22 88Z" fill="#9B6BDB"/>
    <path d="M75 8 C104 8 134 30 129 76 L96 66 L82 38Z" fill="#FFB84D"/><path d="M22 96 L52 104 L58 138 C36 134 23 120 22 96Z" fill="#4FD1C0"/><path d="M80 38 L96 67 L128 77 M22 96 L52 104 L58 138" stroke="#fff" stroke-width="3.5" stroke-dasharray="7 6" fill="none"/>
    ${eye(52, 70, 17)}${eye(98, 76, 12)}${face(75, 109, 17, { brows: brow(31, 46, 64, 54, '#5B2F97') + brow(115, 58, 89, 62, '#5B2F97'), cheeks: 34 })}` },
  // a treasure chest that runs away with the coins
  cashdash: { top: 0, art: `${ground(66)}
    ${mirror('<path d="M52 150 V174 M36 177 H56" stroke="#8A5A34" stroke-width="12" stroke-linecap="round"/><path d="M14 118 Q-8 112 -10 90" stroke="#8A5A34" stroke-width="13" fill="none" stroke-linecap="round"/>')}
    <path d="M10 62 C6 14 30 2 75 2 C120 2 144 14 140 62Z" fill="#B9753C"/><path d="M36 60 V8 M114 60 V8" stroke="#FFC531" stroke-width="10"/><path d="M10 62 C6 14 30 2 75 2 C120 2 144 14 140 62" fill="none" stroke="#7A4A24" stroke-width="5"/>
    <path d="M14 60 H136 V96 H14Z" fill="#3A2115"/>${many(12, i => `<circle cx="${22 + i * 9.6}" cy="${84 + (i % 3) * 4}" r="10" fill="#FFD84D" stroke="#C98D00" stroke-width="2.5"/>`)}<path d="M40 82 l9 -13 9 13 -9 12z" fill="#E2483D"/><path d="M98 80 l8 -11 8 11 -8 11z" fill="#34B3E8"/>
    <path d="M8 92 H142 V152 Q142 160 134 160 H16 Q8 160 8 152Z" fill="#A0622F"/><path d="M8 124 H142" stroke="#7A4A24" stroke-width="3"/><path d="M8 95 H142" stroke="#FFC531" stroke-width="9"/><path d="M22 96 V158 M128 96 V158" stroke="#FFC531" stroke-width="10"/>
    ${eye(54, 36, 15)}${eye(96, 36, 15)}${face(75, 128, 21, { brows: brow(34, 13, 65, 24, '#5A3418') + brow(116, 13, 85, 24, '#5A3418'), cheeks: 35 })}` },
  // beaver-toothed chopper
  chipchop: { top: 6, art: `${ground(64)}
    <path d="M116 150 C150 160 172 134 166 98 C150 92 134 106 124 128Z" fill="#7A4A24"/><path d="M130 146 L158 104 M140 150 L164 118 M126 134 L148 102" stroke="#5A3418" stroke-width="3"/>
    ${mirror('<circle cx="36" cy="26" r="15" fill="#E07B2A"/><circle cx="36" cy="26" r="8" fill="#FFC99A"/><ellipse cx="46" cy="176" rx="22" ry="8" fill="#5A3418"/><path d="M22 108 Q4 118 10 138" stroke="#E07B2A" stroke-width="16" fill="none" stroke-linecap="round"/>')}
    <path d="M18 104 C14 50 28 18 75 18 C122 18 136 50 132 104 C140 158 118 176 75 176 C32 176 10 158 18 104Z" fill="#F0944D"/><path d="M40 176 C30 140 46 122 75 122 C104 122 120 140 110 176Z" fill="#FFD9B5"/>
    <path d="M62 20 L58 6 L72 14 L78 2 L84 15 L96 8 L90 21Z" fill="#B7551A"/>
    ${eye(54, 54, 13)}${eye(96, 54, 13)}<ellipse cx="75" cy="74" rx="12" ry="8" fill="#5A3418"/><ellipse cx="75" cy="92" rx="36" ry="15" fill="#FFC99A"/>
    <path d="M59 92 H74 V121 Q66 125 59 121Z M76 92 H91 V121 Q84 125 76 121Z" fill="#fff" stroke="#E3D3BC" stroke-width="2.5"/>
    <g class="glitch">${brow(36, 33, 64, 43, '#7A3A0E')}${brow(114, 33, 86, 43, '#7A3A0E')}<path d="M42 97 Q75 80 108 97" stroke="#7A3A0E" stroke-width="5" fill="none" stroke-linecap="round"/></g>
    <g class="heart" opacity="0"><path d="M42 86 Q75 104 108 86" stroke="#7A3A0E" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="34" cy="76" r="8" fill="#FF7BA0" opacity=".6"/><circle cx="116" cy="76" r="8" fill="#FF7BA0" opacity=".6"/></g>` },
  // tall and spotty, all chin and shins
  chinshin: { top: -14, art: `${ground(50)}
    ${mirror('<path d="M56 112 L48 150 L54 178" stroke="#F2B544" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="48" cy="149" r="8" fill="#B8702A"/><path d="M40 180 H58" stroke="#7A4A24" stroke-width="10" stroke-linecap="round"/><path d="M34 88 Q6 100 12 128" stroke="#F2B544" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M56 14 V-6" stroke="#B8702A" stroke-width="7" stroke-linecap="round"/><circle cx="56" cy="-7" r="7" fill="#7A4A24"/><path d="M38 28 Q12 14 8 32 Q18 44 38 40Z" fill="#E09C2E"/>')}
    <rect x="34" y="72" width="82" height="50" rx="22" fill="#F2B544"/><path d="M34 34 C34 4 116 4 116 34 L122 84 C122 112 100 118 75 118 C50 118 28 112 28 84Z" fill="#FFCB5C"/>
    <g fill="#C98235"><circle cx="75" cy="17" r="7"/><circle cx="40" cy="60" r="7"/><circle cx="111" cy="62" r="7"/><circle cx="97" cy="20" r="4.5"/><circle cx="52" cy="22" r="4.500"/></g>
    <path d="M32 80 C38 66 112 66 118 80 C120 110 98 116 75 116 C52 116 30 110 32 80Z" fill="#FFE3A3"/><path d="M75 104 v9" stroke="#E0B45E" stroke-width="4" stroke-linecap="round"/><circle cx="66" cy="71" r="3" fill="#7A4A24"/><circle cx="84" cy="71" r="3" fill="#7A4A24"/>
    ${eye(56, 45, 13)}${eye(94, 45, 13)}${face(75, 86, 19, { brows: brow(38, 24, 65, 33, '#7A4A24') + brow(112, 24, 85, 33, '#7A4A24'), cheeks: 34 })}` },
  // boss: a giant hungry burger
  bigmunch: { top: 2, art: `${ground(76)}
    ${mirror('<path d="M46 160 V176" stroke="#B8702A" stroke-width="22" stroke-linecap="round"/><path d="M34 180 H56" stroke="#7A4A24" stroke-width="10" stroke-linecap="round"/><path d="M6 104 C-20 104 -28 80 -22 62" stroke="#E09C4A" stroke-width="18" fill="none" stroke-linecap="round"/>')}
    <path d="M-22 66 V24 M-32 22 V38 Q-22 48 -12 38 V22" stroke="#B9C4D6" stroke-width="5.5" fill="none" stroke-linecap="round"/><path d="M172 66 V38" stroke="#7A4A24" stroke-width="8" stroke-linecap="round"/><path d="M168 42 C160 18 168 6 180 4 V42Z" fill="#DCE3EE"/>
    <path d="M4 136 H146 C146 160 126 168 75 168 C24 168 4 160 4 136Z" fill="#E09C4A"/>
    <path d="M0 126 q0 -10 10 -10 H140 q10 0 10 10 q0 12 -10 12 H10 q-10 0 -10 -12z" fill="#7A3F1F"/><path d="M4 114 H146 L128 128 L112 116 L92 134 L74 116 L50 130 L34 116 L18 126Z" fill="#FFC531"/>
    <path d="M-4 104 q10 -10 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t18 0 q4 14 -8 14 H4 q-12 0 -8 -14z" fill="#5CC25A"/><rect x="6" y="94" width="138" height="12" rx="6" fill="#E2483D"/>
    <path d="M2 96 C-2 34 30 4 75 4 C120 4 152 34 148 96Z" fill="#F0AE5A"/><g fill="#FFF1D0"><ellipse cx="40" cy="25" rx="5" ry="3" transform="rotate(-30 40 25)"/><ellipse cx="75" cy="13" rx="5" ry="3"/><ellipse cx="108" cy="24" rx="5" ry="3" transform="rotate(30 108 24)"/><ellipse cx="18" cy="56" rx="5" ry="3" transform="rotate(-60 18 56)"/><ellipse cx="132" cy="56" rx="5" ry="3" transform="rotate(60 132 56)"/></g>
    ${eye(50, 48, 14)}${eye(100, 48, 14)}${face(75, 77, 24, { brows: brow(30, 27, 64, 37, '#8A4F1E') + brow(120, 27, 86, 37, '#8A4F1E'), cheeks: 43 })}` },
  // fuzzy moth with big patterned wings
  mothmoth: { top: -14, art: `${ground(44)}
    ${mirror('<path d="M66 90 C40 14 -34 18 -40 62 C-40 100 14 116 62 112Z" fill="#6C7BE0"/><path d="M64 110 C22 108 -14 134 0 162 C24 178 56 152 68 130Z" fill="#8E9BF2"/><circle cx="-4" cy="66" r="19" fill="#FFE27A"/><circle cx="-4" cy="66" r="9" fill="#3A3F8F"/><circle cx="24" cy="142" r="10" fill="#FFB3D1"/>')}
    ${mirror('<path d="M60 30 Q50 4 28 -6" stroke="#F2E2C4" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M52 14 l-13 5 M42 4 l-12 7 M54 13 l-3 -13 M43 3 l1 -13" stroke="#F2E2C4" stroke-width="4" stroke-linecap="round"/><path d="M62 164 V180" stroke="#8D7A5C" stroke-width="8" stroke-linecap="round"/>')}
    ${fluff(75, 130, 30, 38, 12, 5, '#E8D3AC')}<path d="M48 124 Q75 136 102 124 M47 142 Q75 154 103 142" stroke="#C9AE80" stroke-width="6" fill="none"/>${fluff(75, 62, 40, 36, 15, 5, '#FFF1D6')}
    ${eye(57, 58, 16)}${eye(93, 58, 16)}${face(75, 84, 12, { brows: brow(37, 34, 66, 43, '#8D7A5C') + brow(113, 34, 84, 43, '#8D7A5C'), cheeks: 31 })}` },
  // a stomping thunder elephant
  thudthud: { top: -4, art: `${ground(72)}
    <path d="M22 128 C22 98 128 98 128 128 V150 H22Z" fill="#6F86B8"/>${mirror('<path d="M24 128 H62 V170 Q62 182 50 182 H22 Q10 182 12 168Z" fill="#7F97CA"/><g fill="#E8EEF9"><ellipse cx="22" cy="178" rx="6" ry="5"/><ellipse cx="37" cy="179" rx="6" ry="5"/><ellipse cx="52" cy="178" rx="6" ry="5"/></g><path d="M42 26 C-2 -4 -34 34 -20 78 C-10 104 24 104 40 84Z" fill="#6F86B8"/><path d="M34 40 C6 22 -16 44 -8 74 C0 90 20 90 34 76Z" fill="#F3B6CC"/>')}
    <path d="M28 60 C28 14 122 14 122 60 C124 104 106 118 75 118 C44 118 26 104 28 60Z" fill="#8FA7DA"/>
    <path d="M66 -2 L56 16 H70 L62 34 L88 10 H74 L84 -2Z" fill="#FFD23F" stroke="#C98D00" stroke-width="2.5" stroke-linejoin="round"/>
    ${mirror('<path d="M48 98 Q38 124 54 128 Q56 112 62 102Z" fill="#fff"/>')}
    ${eye(50, 58, 13)}${eye(100, 58, 13)}${face(75, 98, 17, { brows: brow(32, 37, 63, 47, '#40537F') + brow(118, 37, 87, 47, '#40537F'), cheeks: 34 })}<path d="M64 66 C64 58 86 58 86 66 V84 C86 100 108 96 104 82" stroke="#7F97CA" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M68 74 H82 M69 84 H83" stroke="#5F77AC" stroke-width="3" stroke-linecap="round"/>` },
  // a boulder with a sock on its head
  sockrock: { top: -16, art: `${ground(68)}
    ${mirror('<path d="M8 104 L-10 122 L-4 146 L16 148 L24 122Z" fill="#7C8799"/><path d="M30 162 H62 L64 182 H26Z" fill="#5F6A7D"/>')}
    <path d="M12 112 L22 62 L48 36 L104 34 L130 64 L140 114 L126 160 L92 172 L44 170 L20 154Z" fill="#9AA5B8"/><path d="M104 34 L130 64 L140 114 L126 160 L92 172 L112 118Z" fill="#7C8799"/><path d="M22 62 L48 36 L60 58 L34 82Z" fill="#B7C1D1"/>
    <path d="M26 130 l12 10 -4 12 M112 134 l-10 8 6 12" stroke="#5F6A7D" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M96 170 q10 -14 24 -12 l6 2 -34 12z M22 98 q10 -4 14 6 q-8 8 -20 2z" fill="#6FBF5A"/>
    <path d="M36 46 C34 20 46 -2 66 -4 L124 -14 C144 -14 146 14 126 18 L108 22 L114 44 Q75 58 36 46Z" fill="#E2483D"/><path d="M58 -2 L74 48 M84 -8 L94 46" stroke="#fff" stroke-width="9"/><path d="M122 -14 C144 -14 146 14 126 18 Q116 2 122 -14Z" fill="#FFC531"/><path d="M32 42 Q75 60 116 40 L118 52 Q75 70 34 54Z" fill="#fff"/>
    ${eye(54, 84, 13)}${eye(98, 84, 13)}${face(75, 121, 20, { brows: brow(36, 66, 64, 74, '#414B5C') + brow(116, 66, 88, 74, '#414B5C') })}` },
  // a sticky pile of slime
  yuckyuck: { top: 0, art: `${ground(74)}
    <path d="M-2 182 C-8 164 10 160 14 142 C10 84 26 12 75 12 C124 12 140 84 136 142 C140 160 158 164 152 182Z" fill="#8FD93A"/>
    ${mirror('<path d="M20 98 C-8 96 -18 74 -14 56 C-2 52 4 66 12 74 C20 80 28 80 30 88Z" fill="#8FD93A"/>')}
    <path d="M124 60 C134 96 132 140 134 160 C138 172 148 176 152 182 H104 C120 150 126 100 124 60Z" fill="#6DB822"/>
    <path d="M36 14 C40 0 58 -4 75 -2 C94 -4 112 2 114 16 V34 q-6 12 -12 0 V28 q-6 -8 -11 0 V46 q-7 12 -13 0 V30 q-6 -8 -12 0 V38 q-6 11 -12 0 V28 q-6 -6 -10 2 q-8 8 -8 -4z" fill="#C6F26E"/>
    <g fill="#C6F26E" opacity=".8"><circle cx="34" cy="126" r="8"/><circle cx="112" cy="140" r="10"/><circle cx="48" cy="156" r="5"/><circle cx="96" cy="164" r="5"/></g><g transform="translate(88,152) rotate(20)"><path d="M-16 0 H16" stroke="#F3F6E4" stroke-width="6"/><path d="M-10 -8 V8 M0 -8 V8 M9 -8 V8" stroke="#F3F6E4" stroke-width="3.500"/><path d="M18 -8 L30 0 L18 8Z" fill="#F3F6E4"/></g>
    ${eye(46, 66, 11)}${eye(76, 56, 15)}${eye(108, 68, 10)}${face(75, 104, 21, { brows: brow(30, 48, 58, 52, '#457A12') + brow(120, 50, 94, 54, '#457A12'), cheeks: 38, sad: '<path d="M52 110 Q75 90 98 110" stroke="#1D2433" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M68 101 h18 v14 q-9 12 -18 0z" fill="#FF7BA0"/>' })}` },
  // boss: a monster truck
  bigtruck: { top: 4, art: `${ground(82)}
    <path d="M112 46 V10 M126 50 V16" stroke="#A9BCD2" stroke-width="9" stroke-linecap="round"/><g fill="#8796B0" opacity=".7"><circle cx="116" cy="4" r="7"/><circle cx="130" cy="8" r="6"/></g>
    <path d="M30 58 L40 20 H104 L118 58Z" fill="#2563EB"/><path d="M36 60 L44 28 H100 L112 60Z" fill="#CFF0FF"/>
    <path d="M-4 66 Q-4 54 10 54 H140 Q154 54 154 66 V126 H-4Z" fill="#2F6BF0"/><path d="M-4 90 C10 70 20 100 34 78 C44 96 56 82 60 96 L56 126 H-4Z" fill="#FF8A1F"/><path d="M154 90 C140 70 130 100 116 78 C106 96 94 82 90 96 L94 126 H154Z" fill="#FF8A1F"/>
    <rect x="24" y="112" width="102" height="16" rx="7" fill="#DCE3EE" stroke="#8796B0" stroke-width="3"/>
    ${mirror(`<circle cx="22" cy="146" r="37" fill="#262D3D"/>${many(10, i => `<rect x="17" y="106" width="10" height="13" rx="3" fill="#262D3D" transform="rotate(${i * 36} 22 146)"/>`)}<circle cx="22" cy="146" r="19" fill="#FFC531"/><circle cx="22" cy="146" r="8" fill="#C98D00"/>`)}
    ${eye(55, 45, 14)}${eye(93, 45, 14)}${face(75, 92, 24, { brows: brow(34, 22, 66, 32, '#163F9E') + brow(114, 22, 82, 32, '#163F9E'), cheeks: 42 })}` },
  // a stuffed camping backpack
  backpack: { top: -8, art: `${ground(62)}
    <rect x="16" y="-6" width="118" height="28" rx="14" fill="#F0944D"/><circle cx="24" cy="8" r="14" fill="#FFC99A"/><circle cx="24" cy="8" r="7" fill="none" stroke="#E07B2A" stroke-width="3"/><path d="M52 -6 V22 M104 -6 V22" stroke="#7A4A24" stroke-width="7"/>
    ${mirror('<path d="M52 166 V176 M38 179 H56" stroke="#24603F" stroke-width="13" stroke-linecap="round"/><path d="M20 78 C-14 86 -14 128 8 138" stroke="#24603F" stroke-width="13" fill="none" stroke-linecap="round"/><rect x="2" y="112" width="24" height="42" rx="9" fill="#2F8F5C"/>')}
    <path d="M18 60 C18 26 40 18 75 18 C110 18 132 26 132 60 V148 Q132 170 110 170 H40 Q18 170 18 148Z" fill="#3FAF72"/>
    <path d="M18 64 C18 26 40 18 75 18 C110 18 132 26 132 64 V88 Q75 104 18 88Z" fill="#5CC98C"/><path d="M18 88 Q75 104 132 88" stroke="#24603F" stroke-width="5" fill="none"/>
    <rect x="36" y="106" width="78" height="52" rx="12" fill="#2F8F5C"/><path d="M36 142 H114" stroke="#FFC531" stroke-width="4" stroke-dasharray="6 4"/><circle cx="104" cy="150" r="5" fill="#FFC531"/>
    <circle cx="122" cy="78" r="9" fill="#E2483D"/><path d="M122 72 l2 4 4 1 -3 3 1 4 -4 -2 -4 2 1 -4 -3 -3 4 -1z" fill="#fff"/>
    ${eye(53, 58, 14)}${eye(95, 58, 14)}${face(75, 123, 20, { brows: brow(34, 35, 65, 45, '#1B4A30') + brow(114, 35, 84, 45, '#1B4A30'), cheeks: 31 })}` },
  // boss: a giant ghost in a nightcap who wants quiet
  bighush: { top: -8, art: `${ground(60)}
    <path d="M12 176 C2 110 8 26 75 26 C142 26 148 110 138 176 Q126 160 114 176 Q101 190 88 174 Q75 160 62 174 Q49 190 36 176 Q24 160 12 176Z" fill="#E9ECFF"/><path d="M118 56 C134 90 134 130 128 166 Q121 164 114 176 Q108 182 101 181 C114 140 122 96 118 56Z" fill="#C4CBF2"/>
    ${mirror('<path d="M20 106 C-10 100 -20 118 -14 134 C-6 146 12 140 24 130Z" fill="#E9ECFF"/>')}
    <path d="M28 46 C34 4 88 -14 128 6 C146 14 154 36 150 54 C140 36 128 34 116 46Z" fill="#6C5BD0"/><path d="M46 20 L62 46 M82 2 L96 44" stroke="#FFE27A" stroke-width="7"/><circle cx="150" cy="58" r="11" fill="#FFE27A"/><path d="M22 50 Q72 30 124 50" stroke="#fff" stroke-width="14" stroke-linecap="round" fill="none"/>
    ${eye(52, 78, 14)}${eye(98, 78, 14)}<g fill="none" stroke="#C98D00" stroke-width="4"><circle cx="52" cy="78" r="20"/><circle cx="98" cy="78" r="20"/><path d="M72 76 q3 -4 6 0"/></g>
    ${face(75, 117, 17, { brows: brow(30, 56, 62, 63, '#6A72A8') + brow(120, 56, 88, 63, '#6A72A8'), cheeks: 38 })}` },
  // a parrot who never stops talking
  chitchat: { top: -8, art: `${ground(50)}
    <path d="M98 140 L142 182 L120 180 L112 186 L84 158Z" fill="#2563EB"/><path d="M100 150 L128 182" stroke="#FFC531" stroke-width="7"/>
    ${mirror('<path d="M56 164 V178 M44 181 H64" stroke="#F0944D" stroke-width="8" stroke-linecap="round"/><path d="M36 86 C-6 78 -26 104 -26 134 L-10 126 L-8 146 L8 134 L16 150 L42 128Z" fill="#2563EB"/><path d="M34 92 C8 88 -6 104 -10 122 M36 104 C20 104 10 114 8 128" stroke="#FFC531" stroke-width="6" fill="none"/>')}
    <path d="M28 66 C24 20 46 8 75 8 C104 8 126 20 122 66 C134 116 118 168 75 168 C32 168 16 116 28 66Z" fill="#E2483D"/><path d="M44 118 C44 98 106 98 106 118 C108 148 94 160 75 160 C56 160 42 148 44 118Z" fill="#FFC531"/><path d="M52 122 q8 9 15 0 q8 9 15 0 q8 9 15 0 M58 138 q8 9 17 0 q8 9 17 0" stroke="#F0944D" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M62 12 Q48 -4 36 -4 Q46 4 52 16Z M72 10 Q66 -10 54 -16 Q58 -2 62 12Z M84 10 Q88 -8 102 -14 Q96 0 92 14Z" fill="#34B36B"/>
    ${mirror('<ellipse cx="51" cy="50" rx="20" ry="23" fill="#fff"/>')}${eye(54, 47, 12)}${eye(96, 47, 12)}
    <path d="M58 66 C58 52 92 52 92 66 C92 84 84 92 72 96 C74 86 60 82 58 66Z" fill="#3A4256"/>
    <g class="glitch">${brow(34, 25, 65, 36, '#8E1F18')}${brow(116, 25, 85, 36, '#8E1F18')}</g><g class="heart" opacity="0"><path d="M62 88 Q75 108 90 86 Q84 98 72 96Z" fill="#7A1F3D"/><circle cx="36" cy="78" r="8" fill="#FF9DB8"/><circle cx="114" cy="78" r="8" fill="#FF9DB8"/></g>
    <path d="M136 34 h34 q8 0 8 8 v14 q0 8 -8 8 h-20 l-12 11 v-11 q-8 -2 -8 -8 v-14 q0 -8 6 -8z" fill="#fff"/><g fill="#5C6B85"><circle cx="142" cy="49" r="3.500"/><circle cx="154" cy="49" r="3.500"/><circle cx="166" cy="49" r="3.500"/></g>` },
  // boss: a big bass drum with cymbal hats
  bigthump: { top: -2, art: `${ground(74)}
    ${mirror('<path d="M46 158 V174 M32 179 H54" stroke="#2A2440" stroke-width="13" stroke-linecap="round"/><path d="M8 104 C-18 104 -26 82 -20 60" stroke="#8B5CF6" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-20 62 L4 20" stroke="#E8C08A" stroke-width="7" stroke-linecap="round"/><circle cx="5" cy="17" r="9" fill="#F6E7D0"/><path d="M42 40 V14" stroke="#8796B0" stroke-width="6"/><ellipse cx="42" cy="12" rx="30" ry="7" fill="#FFD23F" stroke="#C98D00" stroke-width="2.5" transform="rotate(-10 42 12)"/>')}
    <circle cx="75" cy="100" r="71" fill="#8B5CF6"/><g fill="#FFD23F">${many(10, i => `<rect x="70" y="26" width="10" height="17" rx="4" transform="rotate(${i * 36 + 18} 75 100)"/>`)}</g><circle cx="75" cy="100" r="58" fill="#FFF7E6"/><circle cx="75" cy="100" r="58" fill="none" stroke="#5B33B8" stroke-width="5"/>
    <path d="M75 48 l5 10 11 2 -8 8 2 11 -10 -5 -10 5 2 -11 -8 -8 11 -2z" fill="#FF7BA0" opacity=".5"/>
    ${eye(53, 88, 14)}${eye(97, 88, 14)}${face(75, 124, 22, { brows: brow(34, 65, 65, 75, '#5B33B8') + brow(116, 65, 85, 75, '#5B33B8'), cheeks: 34 })}` },
  // final boss: a round purple dragon
  bigchuck: { top: -14, art: `${ground(76)}
    ${mirror('<path d="M34 92 C4 34 -38 36 -56 58 C-40 66 -40 82 -44 98 C-28 92 -18 100 -16 116 C-2 106 12 114 22 128Z" fill="#E2483D"/><path d="M30 100 L-56 58 M26 114 L-44 98" stroke="#A8231C" stroke-width="4"/>')}
    <path d="M118 158 C160 170 178 142 168 116 L182 112 L164 92 L152 116 L162 118 C162 136 142 142 122 132Z" fill="#5B3F9E"/>
    ${mirror('<path d="M46 26 C34 14 34 0 42 -14 C50 -2 60 6 66 18Z" fill="#FFC531"/><path d="M28 168 H58" stroke="#4B3288" stroke-width="26" stroke-linecap="round"/><path d="M20 178 l0 4 M34 179 l0 3 M48 179 l0 3" stroke="#FFC531" stroke-width="6" stroke-linecap="round"/>')}
    <path d="M10 120 C10 86 30 74 75 74 C120 74 140 86 140 120 C142 162 118 176 75 176 C32 176 8 162 10 120Z" fill="#7C5AC9"/><path d="M36 128 C36 104 114 104 114 128 C116 164 100 172 75 172 C50 172 34 164 36 128Z" fill="#FFE2A8"/><path d="M37 128 H113 M38 144 H112 M46 159 H104" stroke="#E9BE6B" stroke-width="4"/>
    <path d="M24 56 C22 14 128 14 126 56 C138 84 116 104 75 104 C34 104 12 84 24 56Z" fill="#8F6BDD"/><path d="M62 18 L68 2 L75 16 L82 2 L88 18Z" fill="#E2483D"/>
    <ellipse cx="75" cy="80" rx="43" ry="20" fill="#AE90EE"/><circle cx="58" cy="70" r="4" fill="#4B3288"/><circle cx="92" cy="70" r="4" fill="#4B3288"/>${eye(50, 46, 14)}${eye(100, 46, 14)}
    ${mirror('<path d="M22 112 Q6 124 14 142" stroke="#7C5AC9" stroke-width="17" fill="none" stroke-linecap="round"/>')}
    ${face(75, 84, 27, { brows: brow(30, 25, 64, 36, '#4B3288') + brow(120, 25, 86, 36, '#4B3288'), sad: '<path d="M42 92 Q75 74 108 92" stroke="#1D2433" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M50 88 l4 13 8 -17z M100 88 l-4 13 -8 -17z" fill="#fff"/>', cheeks: 46 })}` },
};
export const monsterMarkup = L => MONSTERS[L.monster].art;
export const monsterTop = L => MONSTERS[L.monster].top;

// ---------- worlds (1000 x 400, floor at y = 338) ----------
const crystal = (x, y, s, c) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-24 0 L-14 -72 L0 -96 L14 -72 L24 0Z" fill="${c}"/><path d="M0 -96 L14 -72 L24 0 H4Z" fill="#fff" opacity=".35"/></g>`;
const flower = (x, y, s, c) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0 0 Q6 -40 0 -76" stroke="#3E9E63" stroke-width="7" fill="none"/><path d="M2 -26 q24 -18 34 -2 q-18 14 -34 2z" fill="#3E9E63"/>${many(6, i => `<ellipse cy="-98" rx="11" ry="18" fill="${c}" transform="rotate(${i * 60} 0 -80)"/>`)}<circle cy="-80" r="11" fill="#FFE27A"/></g>`;
const bubble = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".28"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/><path d="M${x - r * .55} ${y - r * .2} Q${x - r * .4} ${y - r * .6} ${x} ${y - r * .65}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`;
const palm = (x, s) => `<g transform="translate(${x},338) scale(${s})"><path d="M0 4 Q14 -90 -4 -170" stroke="#5E4128" stroke-width="22" fill="none"/>${[-70, -30, 10, 50, 100, 150, 200].map(a => `<path d="M-4 -170 q50 -34 108 6 q-60 0 -108 -6z" fill="${a % 100 ? '#2E8B57' : '#3FA76B'}" transform="rotate(${a} -4 -170)"/>`).join('')}</g>`;
const logEnd = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#8A5A34"/><circle cx="${x}" cy="${y}" r="${r * .82}" fill="#E2B37A"/><circle cx="${x}" cy="${y}" r="${r * .5}" fill="none" stroke="#B57E42" stroke-width="3"/><circle cx="${x}" cy="${y}" r="3" fill="#B57E42"/>`;
export const MONSTER_SCENES = {
  burrow: { map: 'linear-gradient(#3B1D54,#B0508F)', svg: `${grad('bu', '#2A1440', '#7A3A78')}
    <ellipse cx="500" cy="300" rx="420" ry="230" fill="#A34E8E" opacity=".45"/><ellipse cx="500" cy="320" rx="250" ry="150" fill="#E07BB5" opacity=".35"/>
    <path d="M0 0 H1000 V90 Q940 30 880 120 Q820 40 740 80 Q660 20 580 96 Q500 26 420 88 Q330 26 270 110 Q200 30 120 104 Q60 40 0 130Z" fill="#1E0E30"/>
    ${crystal(60, 338, 1.5, '#5CE0E6')}${crystal(112, 338, .9, '#8FF0D0')}${crystal(440, 338, 1, '#FF8AD0')}${crystal(486, 338, 1.5, '#C08BFF')}${crystal(536, 338, .8, '#5CE0E6')}${crystal(930, 338, 1.7, '#FF8AD0')}${crystal(984, 338, 1, '#8FF0D0')}
    <g fill="#FFE27A"><circle cx="330" cy="180" r="6"/><circle cx="350" cy="180" r="6"/><circle cx="600" cy="150" r="5"/><circle cx="616" cy="150" r="5"/></g>
    ${floor('#4A2560', '#7E4694', 7)}<ellipse cx="420" cy="374" rx="70" ry="9" fill="#38194B"/><ellipse cx="900" cy="380" rx="60" ry="8" fill="#38194B"/>` },
  garden: { map: 'linear-gradient(#1D2A5E,#4E9E8E)', svg: `${grad('gn', '#141D4A', '#3C6E8F')}${dots(50, '#fff', 2.4, 230)}
    <circle cx="500" cy="90" r="46" fill="#FFF4C2"/><circle cx="484" cy="78" r="8" fill="#F0DFA0"/><circle cx="516" cy="104" r="11" fill="#F0DFA0"/>
    <path d="M0 338 Q160 220 340 300 T700 280 T1000 260 V338Z" fill="#245A5E"/>
    ${many(12, i => `<g transform="translate(${i * 90},338)"><path d="M0 0 V-62 L14 -80 L28 -62 V0Z" fill="#E8EEF7" opacity=".85"/></g>`)}<path d="M0 306 H1000" stroke="#E8EEF7" stroke-width="10" opacity=".85"/>
    ${flower(60, 342, 1.7, '#FF8AD0')}${flower(420, 344, 1.3, '#8FD0FF')}${flower(500, 342, 1.8, '#FFB35C')}${flower(576, 344, 1.1, '#FF8AD0')}${flower(950, 342, 1.9, '#8FD0FF')}
    ${floor('#2F7A5B', '#5CB488', 7)}${many(16, i => `<path d="M${i * 66 + 12} 372 l6 -16 6 16" stroke="#5CB488" stroke-width="5" fill="none" stroke-linecap="round"/>`)}<g fill="#FFF07A"><circle cx="380" cy="150" r="5"/><circle cx="620" cy="190" r="5"/><circle cx="300" cy="90" r="4"/><circle cx="560" cy="230" r="4"/></g>` },
  swamp: { map: 'linear-gradient(#6C7F3A,#C9C77A)', svg: `${grad('sp', '#5E7038', '#D6D08A')}
    <circle cx="500" cy="150" r="70" fill="#FFF3B0" opacity=".6"/><path d="M0 338 V220 Q120 180 240 230 T520 220 T800 220 T1000 200 V338Z" fill="#7C8C46"/>
    <g fill="none" stroke="#4A3A24" stroke-linecap="round"><path d="M70 342 C90 240 60 160 84 40 M78 190 Q30 160 10 100 M80 140 Q130 110 150 50" stroke-width="26"/><path d="M950 342 C930 250 960 170 930 60 M940 180 Q980 150 996 100" stroke-width="24"/></g>
    <path d="M0 0 H260 Q250 60 210 40 Q200 100 160 60 Q140 120 100 70 Q60 110 0 60Z M1000 0 H790 Q800 60 850 40 Q870 96 910 56 Q950 110 1000 70Z" fill="#4F7A3A"/>
    ${floor('#6B4A2C', '#8A6540', 8)}<ellipse cx="480" cy="366" rx="190" ry="20" fill="#4C321B"/><ellipse cx="450" cy="362" rx="60" ry="5" fill="#8A6540" opacity=".7"/><circle cx="560" cy="362" r="12" fill="#5E3F24"/><circle cx="400" cy="372" r="9" fill="#5E3F24"/>
    ${[410, 440, 580].map((x, i) => `<path d="M${x} 342 V${250 - i * 12}" stroke="#4F7A3A" stroke-width="6"/><rect x="${x - 9}" y="${220 - i * 12}" width="18" height="50" rx="9" fill="#6E4526"/>`).join('')}
    <g transform="translate(500,340)"><ellipse rx="34" ry="8" fill="#4F9E4A"/><path d="M-18 -4 C-20 -32 20 -32 18 -4Z" fill="#6CC75E"/><circle cx="-10" cy="-26" r="7" fill="#6CC75E"/><circle cx="10" cy="-26" r="7" fill="#6CC75E"/><circle cx="-10" cy="-27" r="3" fill="#1D2433"/><circle cx="10" cy="-27" r="3" fill="#1D2433"/></g>` },
  bubbles: { map: 'linear-gradient(#7FD8F2,#F7C9E4)', svg: `${grad('bb', '#8FE0F5', '#F9D3EA')}
    ${many(10, i => many(6, r => `<rect x="${i * 100 + 3}" y="${r * 56 + 3}" width="94" height="50" rx="9" fill="#fff" opacity="${(i + r) % 2 ? .22 : .36}"/>`))}
    <path d="M430 338 V210 Q430 150 480 150 H520 Q556 150 556 186" stroke="#C9D8E8" stroke-width="26" fill="none"/><path d="M530 186 H582 L590 208 H522Z" fill="#A9BCD2"/><path d="M536 214 v26 M556 218 v34 M576 214 v26" stroke="#5CC8FF" stroke-width="7" stroke-linecap="round"/>
    ${bubble(90, 120, 54)}${bubble(330, 70, 34)}${bubble(400, 260, 28)}${bubble(620, 90, 46)}${bubble(930, 180, 50)}${bubble(560, 300, 20)}${bubble(20, 270, 36)}
    ${floor('#BFE9F7', '#fff', 9)}${many(18, i => `<circle cx="${i * 60}" cy="${392 - (i % 3) * 6}" r="${26 + (i % 4) * 5}" fill="#fff" opacity=".9"/>`)}` },
  jungle: { map: 'linear-gradient(#0E3B3A,#5FAE4E)', svg: `${grad('jg', '#0C3336', '#6DB85A')}
    <path d="M500 0 L380 338 H640Z" fill="#FFF7B0" opacity=".2"/><path d="M700 0 L640 338 H820Z" fill="#FFF7B0" opacity=".14"/>
    <path d="M400 338 L430 210 H570 L600 338Z" fill="#6E7F72"/><path d="M445 210 L460 150 H540 L555 210Z" fill="#7F9183"/><rect x="474" y="262" width="52" height="76" rx="24" fill="#1D2B26"/><circle cx="484" cy="180" r="7" fill="#FFE27A"/><circle cx="516" cy="180" r="7" fill="#FFE27A"/><path d="M410 296 H590 M420 252 H580" stroke="#55655A" stroke-width="5"/>
    ${palm(60, 1.45)}${palm(350, 1)}${palm(640, 1.05)}${palm(950, 1.5)}
    <path d="M0 0 H1000 V40 Q930 90 870 34 Q800 84 720 30 Q640 80 560 26 Q470 78 390 28 Q300 86 220 30 Q120 96 0 44Z" fill="#1E5E3F"/><g stroke="#3FA76B" stroke-width="7" fill="none" stroke-linecap="round"><path d="M280 40 Q290 110 270 170"/><path d="M590 30 Q580 80 596 130"/></g><circle cx="270" cy="172" r="10" fill="#FF8AD0"/><circle cx="596" cy="134" r="10" fill="#FFB35C"/>
    ${floor('#2E6B3E', '#58A65A', 8)}${many(14, i => `<path d="M${i * 76} 400 q10 -40 30 -44 q-4 26 -8 44 q18 -30 34 -30 q-12 18 -20 30z" fill="#3F8F4C"/>`)}` },
  shipwreck: { map: 'linear-gradient(#0C5C86,#4FC3C9)', svg: `${grad('sh', '#0B4F78', '#3FB0BF')}
    <path d="M120 0 L20 338 H200Z M560 0 L470 338 H700Z" fill="#fff" opacity=".1"/>
    <g transform="translate(330,338) rotate(-9)"><path d="M0 0 L-26 -96 H290 L250 0Z" fill="#7A4F2E"/><path d="M-20 -72 H284 M-12 -46 H274 M-6 -20 H262" stroke="#5E3A1E" stroke-width="5"/><path d="M100 -96 V-250 M196 -96 V-190" stroke="#5E3A1E" stroke-width="13"/><path d="M106 -240 Q176 -214 170 -130 L106 -122Z" fill="#E9E2CF" opacity=".9"/><circle cx="60" cy="-60" r="13" fill="#123B52" stroke="#C98D00" stroke-width="5"/><circle cx="130" cy="-60" r="13" fill="#123B52" stroke="#C98D00" stroke-width="5"/><circle cx="200" cy="-60" r="13" fill="#123B52" stroke="#C98D00" stroke-width="5"/></g>
    ${[[90, 110, 1, '#FFB35C'], [640, 70, .8, '#FF8AD0'], [930, 140, 1.1, '#FFE27A']].map(([x, y, s, c]) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M22 0 L46 -18 V18Z" fill="${c}"/><ellipse rx="30" ry="18" fill="${c}"/><circle cx="-14" cy="-4" r="4" fill="#1D2433"/></g>`).join('')}
    <g fill="none" stroke-linecap="round"><path d="M40 342 q-20 -40 0 -80 t0 -80 M70 342 q18 -34 0 -66" stroke="#2F9E6B" stroke-width="13"/><path d="M960 342 q-20 -40 0 -80 t0 -70 M990 342 q14 -30 0 -60" stroke="#2F9E6B" stroke-width="13"/></g>
    ${bubble(300, 90, 13)}${bubble(320, 50, 8)}${bubble(600, 210, 11)}${bubble(880, 60, 10)}
    ${floor('#E3CB93', '#F4E2B5', 7)}<path d="M460 384 l5 -12 5 12 13 1 -10 8 4 7 h-24 l4 -7 -10 -8z" fill="#FF8A5C"/><path d="M640 392 a16 13 0 0 1 32 0z" fill="#F7A8C4"/>` },
  treasure: { map: 'linear-gradient(#FFB87A,#2FA8CF)', svg: `${grad('tr', '#FF9E6B', '#FFE3A8')}
    <circle cx="500" cy="190" r="62" fill="#FFF1B8"/><rect y="236" width="1000" height="104" fill="#2A93B8"/><path d="M410 256 h180 M440 280 h120 M470 304 h60" stroke="#FFE3A8" stroke-width="7" stroke-linecap="round" opacity=".8"/>
    <g transform="translate(380,238)"><path d="M-54 0 H54 L38 30 H-40Z" fill="#5A3418"/><path d="M0 0 V-112" stroke="#5A3418" stroke-width="7"/><path d="M4 -100 Q58 -76 46 -18 H4Z M-4 -92 Q-46 -66 -38 -18 H-4Z" fill="#2A2440"/><circle cx="22" cy="-54" r="9" fill="#fff"/><path d="M0 -112 l26 8 -26 9z" fill="#E2483D"/></g>
    ${palm(56, 1.35)}${palm(946, 1.4)}
    ${floor('#F5D58E', '#E0B566', 7)}<path d="M430 352 l40 30 M470 352 l-40 30" stroke="#E2483D" stroke-width="12" stroke-linecap="round"/><path d="M300 372 h26 M344 374 h26 M388 370 h20" stroke="#B98A3E" stroke-width="6" stroke-linecap="round"/>
    <g transform="translate(540,344)"><path d="M0 0 V-58" stroke="#8A5A34" stroke-width="7"/><path d="M-13 0 h26 l-5 22 h-16z" fill="#A9BCD2"/><path d="M-12 -58 h24" stroke="#8A5A34" stroke-width="7" stroke-linecap="round"/></g>${many(6, i => `<circle cx="${570 + i * 17}" cy="${366 + (i % 3) * 8}" r="8" fill="#FFD84D" stroke="#C98D00" stroke-width="2"/>`)}` },
  savanna: { map: 'linear-gradient(#F0603C,#FFD36B)', svg: `${grad('sv', '#D9455A', '#FFCF6B')}
    <circle cx="500" cy="250" r="96" fill="#FFF0A8"/><circle cx="500" cy="250" r="128" fill="#FFF0A8" opacity=".25"/>
    <path d="M0 338 V286 Q160 240 330 286 T700 280 T1000 270 V338Z" fill="#A8503A"/>
    ${[[70, 1.1], [940, 1.2], [590, .6]].map(([x, k]) => `<g transform="translate(${x},340) scale(${k})"><path d="M0 0 C6 -70 -8 -110 -40 -160 M0 -80 Q20 -120 52 -156" stroke="#4A2233" stroke-width="14" fill="none" stroke-linecap="round"/><ellipse cx="-44" cy="-168" rx="76" ry="20" fill="#5A2A3A"/><ellipse cx="50" cy="-172" rx="70" ry="18" fill="#4A2233"/><ellipse cx="4" cy="-190" rx="66" ry="17" fill="#5A2A3A"/></g>`).join('')}
    <g fill="#4A2233"><path d="M400 338 l3 -52 10 -8 h38 l10 10 v50 h-8 v-30 h-36 l-4 30z"/><path d="M404 290 L390 226 h12 l16 56z"/><path d="M400 220 h-26 q-4 10 8 12 h20z"/></g>
    <path d="M300 90 q10 -12 20 0 q10 -12 20 0 M620 70 q10 -12 20 0 q10 -12 20 0 M690 110 q8 -10 16 0 q8 -10 16 0" stroke="#4A2233" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${floor('#C98235', '#E8A84A', 7)}${many(17, i => `<path d="M${i * 62 + 8} 374 l-6 -20 M${i * 62 + 12} 374 v-26 M${i * 62 + 16} 374 l7 -18" stroke="#F0BE62" stroke-width="4" stroke-linecap="round"/>`)}` },
  kitchen: { map: 'linear-gradient(#FFE3A8,#E2685A)', svg: `${grad('kt', '#FFF0CC', '#FFD79A')}
    ${many(11, i => many(4, r => `<rect x="${i * 94 + 2}" y="${r * 50 + 152}" width="90" height="46" rx="5" fill="${(i + r) % 2 ? '#fff' : '#FFC7B8'}" opacity=".75"/>`))}
    <rect y="112" width="1000" height="18" fill="#A9643A"/>${[[40, '#E2483D'], [110, '#34B36B'], [330, '#2563EB'], [560, '#FFC531'], [900, '#8B5CF6']].map(([x, c]) => `<rect x="${x}" y="52" width="50" height="60" rx="9" fill="${c}"/><rect x="${x + 4}" y="42" width="42" height="14" rx="5" fill="#fff"/><rect x="${x + 8}" y="70" width="34" height="22" rx="4" fill="#fff" opacity=".8"/>`).join('')}
    <g transform="translate(470,338)"><rect x="-104" y="-150" width="208" height="150" rx="10" fill="#E8EEF7"/><rect x="-80" y="-104" width="160" height="78" rx="9" fill="#3A2B3E"/><path d="M-60 -34 q14 -46 30 -14 q14 -40 32 -4 q18 -36 30 2 q10 -24 24 16z" fill="#FF8A1F"/><path d="M-80 -118 H80" stroke="#A9BCD2" stroke-width="8" stroke-linecap="round"/><path d="M-60 -154 h120 v-46 q0 -8 -8 -8 h-104 q-8 0 -8 8z" fill="#8796B0"/><path d="M-60 -184 h-26 M60 -184 h26" stroke="#5C6B85" stroke-width="9" stroke-linecap="round"/><path d="M-26 -222 q-14 -16 0 -32 t0 -30 M22 -222 q-14 -16 0 -32 t0 -30" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity=".85"/></g>
    ${floor('#D9574A', '#A83A32', 7)}${many(10, i => `<path d="M${i * 100} 342 h50 v29 h-50z M${i * 100 + 50} 371 h50 v29 h-50z" fill="#FFF0E0"/>`)}` },
  library: { map: 'linear-gradient(#2A2350,#8B6BB8)', svg: `${grad('lb', '#2B2450', '#5A4684')}
    ${[[10, 5], [270, 4], [610, 4], [800, 5]].map(([x, n], k) => `<rect x="${x}" y="40" width="${n * 38}" height="298" fill="#5A3418"/>${many(4, r => `<rect x="${x + 8}" y="${50 + r * 72}" width="${n * 38 - 16}" height="62" fill="#3A2115"/>${many(n * 2 - 1, i => { const h = 38 + (i * 13 + r * 7 + k * 5) % 20; return `<rect x="${x + 11 + i * 18}" y="${112 + r * 72 - h}" width="15" height="${h}" rx="2" fill="${['#E2483D', '#FFC531', '#34B36B', '#5CB5E5', '#F472B6', '#F0944D'][(i * 5 + r * 3 + k) % 6]}"/>`; })}`)}`).join('')}
    <rect x="446" y="60" width="140" height="170" rx="70" fill="#141D4A" stroke="#7A4A24" stroke-width="10"/><circle cx="526" cy="120" r="26" fill="#FFF4C2"/><path d="M516 66 V228 M450 150 H582" stroke="#7A4A24" stroke-width="6"/><g fill="#fff"><circle cx="476" cy="110" r="3"/><circle cx="490" cy="180" r="3"/><circle cx="552" cy="184" r="3"/></g>
    <rect x="430" y="276" width="170" height="14" rx="5" fill="#A9643A"/><path d="M448 290 V340 M582 290 V340" stroke="#7A4A24" stroke-width="12"/><path d="M464 274 h52 v-10 h-52z" fill="#E2483D"/><path d="M470 263 h42 v-9 h-42z" fill="#34B36B"/><path d="M560 276 V236" stroke="#C98D00" stroke-width="6"/><path d="M534 238 L546 208 H574 L586 238Z" fill="#34B36B"/><circle cx="560" cy="246" r="44" fill="#FFE27A" opacity=".25"/>
    ${floor('#6E3F2A', '#8F5638', 7)}<ellipse cx="480" cy="374" rx="250" ry="18" fill="#A33B4E"/><ellipse cx="480" cy="374" rx="214" ry="12" fill="none" stroke="#FFC531" stroke-width="4"/>` },
  city: { map: 'linear-gradient(#8FD3F7,#F7D27A)', svg: `${grad('ct', '#7CC8F2', '#FFF0C9')}${cloud(200, 60, .8)}${cloud(610, 46, .7)}
    ${[[0, 120, 150, '#C08BFF'], [118, 190, 90, '#8E9BF2'], [300, 100, 110, '#F7A35C'], [404, 170, 96, '#5CC9B8'], [560, 80, 104, '#F48FB1'], [880, 140, 130, '#8E9BF2'], [800, 200, 90, '#5CC9B8']].map(([x, y, w, c], k) => `<rect x="${x}" y="${y}" width="${w}" height="${340 - y}" fill="${c}"/>${many(Math.floor((320 - y) / 40), r => many(Math.floor(w / 32), i => `<rect x="${x + 10 + i * 31}" y="${y + 14 + r * 40}" width="18" height="23" rx="3" fill="${(i + r + k) % 3 ? '#FFF7D6' : '#5B6FA8'}"/>`))}`).join('')}
    <path d="M612 80 V44" stroke="#5C6B85" stroke-width="6"/><circle cx="612" cy="42" r="7" fill="#E2483D"/>
    <g transform="translate(500,338)"><path d="M0 0 V-128" stroke="#3A4256" stroke-width="9"/><rect x="-17" y="-186" width="34" height="76" rx="9" fill="#3A4256"/><circle cy="-168" r="9" fill="#E2483D"/><circle cy="-148" r="9" fill="#FFC531"/><circle cy="-128" r="9" fill="#34D17A"/></g>
    <g transform="translate(400,338)"><path d="M-46 -8 V-34 q0 -8 8 -8 h12 l12 -24 h38 l16 24 h10 q10 0 10 10 v24z" fill="#FFD23F"/><path d="M-20 -42 l9 -17 h15 v17z M10 -42 v-17 h11 l11 17z" fill="#CFF0FF"/><circle cx="-24" cy="-6" r="11" fill="#1D2433"/><circle cx="36" cy="-6" r="11" fill="#1D2433"/></g>
    ${floor('#6B7488', '#C9D3DE', 10)}${many(9, i => `<rect x="${i * 120 + 10}" y="370" width="62" height="9" rx="3" fill="#FFE27A"/>`)}` },
  mill: { map: 'linear-gradient(#FFC27A,#7FB069)', svg: `${grad('ml', '#FFB870', '#FFE9C2')}
    <circle cx="500" cy="110" r="50" fill="#FFF3C4"/><path d="M0 338 L90 190 L190 300 L300 170 L430 310 L560 200 L700 310 L840 170 L1000 320 V338Z" fill="#8FB573"/>
    ${[30, 110, 580, 900, 975].map((x, i) => `<path d="M${x} 340 V${200 - (i % 2) * 24}" stroke="#7A4F2E" stroke-width="16"/><path d="M${x - 52} 290 L${x} ${150 - (i % 2) * 24} L${x + 52} 290Z" fill="#4E8A54"/><path d="M${x - 40} 232 L${x} ${108 - (i % 2) * 24} L${x + 40} 232Z" fill="#5FA065"/>`).join('')}
    <g transform="translate(470,220)"><circle r="68" fill="#C9D3DE"/>${many(14, i => `<path d="M-9 -64 L4 -84 L10 -64Z" fill="#C9D3DE" transform="rotate(${i * 360 / 14})"/>`)}<circle r="50" fill="none" stroke="#A9B6C6" stroke-width="5"/><circle r="13" fill="#5C6B85"/></g>
    <rect x="376" y="276" width="190" height="20" rx="5" fill="#8A5A34"/><path d="M396 296 V340 M546 296 V340" stroke="#6E4526" stroke-width="16"/>
    ${floor('#C9A36B', '#A9814C')}${logEnd(620, 350, 26)}${logEnd(672, 350, 26)}${logEnd(646, 306, 26)}<g fill="#F3D9A8"><rect x="300" y="372" width="30" height="8" rx="3" transform="rotate(14 300 372)"/><rect x="420" y="380" width="26" height="8" rx="3" transform="rotate(-18 420 380)"/><rect x="520" y="368" width="24" height="7" rx="3"/><rect x="880" y="378" width="30" height="8" rx="3" transform="rotate(10 880 378)"/></g>` },
  meadow: { map: 'linear-gradient(#2B2F74,#B79BE8)', svg: `${grad('md', '#232762', '#A78BE0')}${dots(46, '#fff', 2.6, 220)}
    <circle cx="500" cy="120" r="78" fill="#FFF8DC"/><circle cx="500" cy="120" r="104" fill="#FFF8DC" opacity=".16"/><circle cx="474" cy="100" r="12" fill="#EADFB4"/><circle cx="526" cy="146" r="17" fill="#EADFB4"/>
    <path d="M0 338 Q180 210 420 300 T1000 250 V338Z" fill="#5E56A8"/><path d="M0 338 Q300 270 560 320 T1000 300 V338Z" fill="#4A4590"/>
    <g transform="translate(470,338)"><path d="M0 0 V-120" stroke="#2A2660" stroke-width="10"/><path d="M-20 -120 H20 L14 -166 H-14Z" fill="#FFE27A"/><path d="M-26 -166 H26 L0 -190Z" fill="#2A2660"/><circle cy="-143" r="54" fill="#FFE27A" opacity=".25"/></g>
    ${flower(70, 342, 1.1, '#C9B6FF')}${flower(390, 344, .9, '#FFB3D1')}${flower(560, 344, 1, '#C9B6FF')}${flower(940, 342, 1.2, '#FFB3D1')}
    ${[[320, 110], [620, 210], [90, 180], [900, 90]].map(([x, y]) => `<path d="M${x} ${y} q-16 -20 -22 -2 q4 12 22 2 q16 -20 22 -2 q-4 12 -22 2z" fill="#E6DBFF"/>`).join('')}
    ${floor('#3F6E86', '#6FA5B8', 7)}${many(16, i => `<path d="M${i * 66 + 20} 374 l6 -16 6 16" stroke="#6FA5B8" stroke-width="5" fill="none" stroke-linecap="round"/>`)}` },
  storm: { map: 'linear-gradient(#2E3560,#8A94C4)', svg: `${grad('st', '#262B52', '#8792C6')}
    <path d="M0 338 L110 170 L200 280 L330 120 L450 300 L540 190 L660 320 L820 130 L1000 330 V338Z" fill="#4A527F"/><path d="M330 120 L374 186 L340 176 L312 200 L290 176Z M820 130 L868 190 L826 180 L790 200 L782 174Z" fill="#DCE3F7"/>
    ${cloud(140, 80, 1.7, '#5A6390')}${cloud(480, 64, 1.9, '#6B75A6')}${cloud(880, 76, 1.8, '#5A6390')}${cloud(320, 46, 1.2, '#7A84B4')}
    <path d="M470 92 L436 170 H466 L430 262 L510 150 H476 L508 92Z M70 108 L48 164 H70 L48 226 L104 148 H80 L100 108Z M944 104 L924 158 H944 L926 214 L974 142 H952 L970 104Z" fill="#FFE04A"/>
    ${many(26, i => `<path d="M${(i * 97) % 1000} ${130 + (i * 53) % 180} l-9 26" stroke="#BFD0F5" stroke-width="4" stroke-linecap="round" opacity=".6"/>`)}
    ${floor('#3B4268', '#6E78A8', 8)}<path d="M400 344 l22 22 -14 12 26 20 M560 344 l-18 20 20 10 -10 24" stroke="#262B4A" stroke-width="6" fill="none"/><ellipse cx="480" cy="380" rx="40" ry="7" fill="#6E8CC8"/>` },
  stage: { map: 'linear-gradient(#2A0F4A,#E0459B)', svg: `${grad('sg', '#1C0B38', '#7A2A8F')}
    <path d="M200 0 L60 338 H300Z" fill="#5CE0E6" opacity=".28"/><path d="M420 0 L360 338 H620Z" fill="#FFE27A" opacity=".26"/><path d="M620 0 L560 338 H820Z" fill="#FF8AD0" opacity=".28"/><path d="M840 0 L800 338 H1000Z" fill="#8FF0D0" opacity=".25"/>
    <rect y="0" width="1000" height="22" fill="#0F0720"/>${[200, 420, 620, 840].map((x, i) => `<rect x="${x - 22}" y="12" width="44" height="28" rx="7" fill="#3A2B5E"/><ellipse cx="${x}" cy="41" rx="17" ry="6" fill="${['#5CE0E6', '#FFE27A', '#FF8AD0', '#8FF0D0'][i]}"/>`).join('')}
    ${[[20, 1], [96, .8], [906, 1], [830, .8]].map(([x, k]) => `<g transform="translate(${x},338) scale(${k})"><rect y="-210" width="78" height="210" rx="7" fill="#1A1030"/><circle cx="39" cy="-162" r="22" fill="#4A3A78"/><circle cx="39" cy="-162" r="9" fill="#120A24"/><circle cx="39" cy="-72" r="32" fill="#4A3A78"/><circle cx="39" cy="-72" r="14" fill="#120A24"/></g>`).join('')}
    <g transform="translate(470,336)"><path d="M-30 0 L0 -60 L30 0" stroke="#8796B0" stroke-width="6" fill="none"/><path d="M-34 -40 C-46 -76 -16 -84 -10 -104 L10 -104 C16 -84 46 -76 34 -40 C24 -14 -24 -14 -34 -40Z" fill="#E2483D"/><circle cy="-56" r="11" fill="#2A0F1E"/><rect x="-6" y="-196" width="12" height="100" fill="#7A4A24"/><rect x="-11" y="-216" width="22" height="26" rx="5" fill="#1D2433"/></g>
    <g fill="#FFE27A"><path d="M330 120 v-40 l24 -7 v38 M330 80 l24 -7" stroke="#FFE27A" stroke-width="5" fill="none"/><ellipse cx="323" cy="121" rx="9" ry="7"/><ellipse cx="347" cy="112" rx="9" ry="7"/></g><path d="M566 170 v-42" stroke="#8FF0D0" stroke-width="5"/><ellipse cx="559" cy="171" rx="9" ry="7" fill="#8FF0D0"/><path d="M566 128 q16 6 12 22" stroke="#8FF0D0" stroke-width="5" fill="none"/>
    ${floor('#3A1D5E', '#FF8AD0', 8)}${many(15, i => `<circle cx="${i * 72 + 10}" cy="410" r="30" fill="#150A28"/><path d="M${i * 72 - 12} 400 l-8 -26 M${i * 72 + 32} 400 l8 -26" stroke="#150A28" stroke-width="9" stroke-linecap="round"/>`)}` },
  slime: { map: 'linear-gradient(#1F4A45,#A6E04A)', svg: `${grad('sl', '#1B3F48', '#4F8F6A')}
    ${many(10, i => many(5, r => `<rect x="${i * 100 + 2}" y="${r * 68 + 2}" width="96" height="64" rx="4" fill="#fff" opacity="${(i + r) % 2 ? .05 : .09}"/>`))}
    <path d="M0 50 H250 V120 M1000 70 H640 V30 M0 90 H180" stroke="#7F97A8" stroke-width="22" fill="none" stroke-linejoin="round"/><path d="M238 120 h24 v36 q-12 26 -24 0z" fill="#A6E04A"/>
    <path d="M0 0 H1000 V20 q-24 34 -48 0 q-20 66 -44 0 q-30 20 -60 0 q-20 44 -40 0 H420 q-18 52 -38 0 q-24 26 -50 0 q-20 72 -42 0 H0Z" fill="#A6E04A"/>
    ${[[420, '#FF8AD0', 1], [530, '#5CE0E6', 1.1]].map(([x, c, k]) => `<g transform="translate(${x},338) scale(${k})"><rect x="-40" y="-150" width="80" height="138" rx="26" fill="#D8F5F0" opacity=".45"/><path d="M-38 -84 q19 -14 38 0 t38 0 V-38 q0 24 -24 24 h-28 q-24 0 -24 -24z" fill="${c}"/><circle cx="-12" cy="-54" r="7" fill="#fff" opacity=".7"/><circle cx="12" cy="-38" r="5" fill="#fff" opacity=".7"/><rect x="-46" y="-162" width="92" height="17" rx="6" fill="#5C6B85"/><rect x="-46" y="-16" width="92" height="18" rx="6" fill="#5C6B85"/></g>`).join('')}
    <g transform="translate(70,338)"><path d="M-50 0 V-92 H50 V0Z" fill="#7F97A8"/><rect x="-38" y="-80" width="76" height="34" rx="5" fill="#12302E"/><path d="M-32 -62 l12 0 6 -12 9 22 7 -14 6 4 h22" stroke="#A6E04A" stroke-width="4" fill="none"/><circle cx="-24" cy="-26" r="8" fill="#E2483D"/><circle cx="0" cy="-26" r="8" fill="#FFC531"/><circle cx="24" cy="-26" r="8" fill="#34D17A"/></g>
    ${floor('#35565A', '#6E98A0', 7)}<path d="M330 362 q40 -14 90 -4 q60 -10 120 4 q30 14 -20 22 q-90 12 -170 2 q-50 -8 -20 -24z" fill="#A6E04A"/><ellipse cx="400" cy="368" rx="30" ry="5" fill="#DDF9A0"/>` },
  racetrack: { map: 'linear-gradient(#6FC4F2,#E8A04A)', svg: `${grad('rt', '#5CB9F0', '#FFE9C2')}${cloud(330, 60, .7)}${cloud(900, 50, .7)}
    <path d="M0 338 V190 L240 214 V338Z M1000 338 V180 L740 210 V338Z" fill="#8796B0"/>${many(4, r => many(8, i => `<circle cx="${14 + i * 29}" cy="${214 + r * 28 + i * 2}" r="9" fill="${['#E2483D', '#FFC531', '#2563EB', '#34B36B', '#F472B6'][(i * 3 + r) % 5]}"/><circle cx="${986 - i * 31}" cy="${206 + r * 28 + i * 2}" r="9" fill="${['#34B36B', '#F472B6', '#FFC531', '#E2483D', '#2563EB'][(i * 2 + r) % 5]}"/>`))}
    <path d="M330 338 V96 M640 338 V96" stroke="#3A4256" stroke-width="13"/><rect x="318" y="76" width="334" height="52" rx="6" fill="#fff"/>${many(16, i => `<rect x="${322 + i * 20.500}" y="${i % 2 ? 80 : 102}" width="20.500" height="22" fill="#1D2433"/>`)}
    <path d="M400 340 Q500 330 560 268 V340Z" fill="#A9643A"/><path d="M400 340 Q500 330 560 268" stroke="#D98A4A" stroke-width="8" fill="none"/>
    ${[[60, 0], [96, 0], [78, -28]].map(([x, y]) => `<g transform="translate(${x},${330 + y})"><ellipse rx="22" ry="15" fill="#1D2433"/><ellipse rx="9" ry="6" fill="#8796B0"/></g>`).join('')}
    ${floor('#B9743F', '#E09C5A', 8)}<path d="M0 372 H1000" stroke="#8F5528" stroke-width="13" stroke-dasharray="16 9"/><path d="M0 390 H1000" stroke="#8F5528" stroke-width="10" stroke-dasharray="16 9"/>` },
  canyon: { map: 'linear-gradient(#58B7E6,#E58A4E)', svg: `${grad('cy', '#5CB9E8', '#FBE0B8')}${cloud(340, 70, .8)}${cloud(640, 50, .6)}
    <path d="M-10 338 V120 H120 L140 180 H200 L230 338Z" fill="#D9743F"/><path d="M-10 170 H128 M-10 230 H206 M-10 290 H218" stroke="#B9562A" stroke-width="12"/><path d="M1010 338 V90 H890 L870 170 H800 L770 338Z" fill="#D9743F"/><path d="M1010 150 H876 M1010 220 H794 M1010 286 H782" stroke="#B9562A" stroke-width="12"/>
    <path d="M390 338 L410 190 Q490 130 570 190 L600 338 H540 L526 230 Q490 200 456 230 L446 338Z" fill="#E58A4E"/><path d="M402 250 H452 M530 250 H584" stroke="#C4652F" stroke-width="9"/>
    <path d="M200 110 Q480 190 800 100" stroke="#7A5230" stroke-width="4" fill="none"/>${[[300, 128, '#2563EB'], [390, 142, '#FFC531'], [490, 146, '#34B36B'], [590, 138, '#F472B6']].map(([x, y, c]) => `<path d="M${x} ${y} h20 v30 l16 8 q4 14 -12 12 l-24 -10z" fill="${c}"/><rect x="${x}" y="${y}" width="20" height="8" fill="#fff"/>`).join('')}
    ${floor('#E8A766', '#C97F43')}<path d="M380 384 l12 -20 26 -4 16 24z M640 392 l10 -16 22 0 12 16z" fill="#B9764A"/>` },
  camp: { map: 'linear-gradient(#17305A,#3E8E6A)', svg: `${grad('cm', '#12244A', '#3B7F86')}${dots(60, '#fff', 2.5, 210)}
    <path d="M150 60 a34 34 0 1 0 34 44 a28 28 0 0 1 -34 -44z" fill="#FFF4C2"/>
    ${[20, 100, 330, 590, 660, 900, 980].map((x, i) => `<g transform="translate(${x},342) scale(${1 + (i % 3) * .25})"><rect x="-7" y="-30" width="14" height="32" fill="#3A2A20"/><path d="M-48 -26 L0 -110 L48 -26Z M-38 -74 L0 -150 L38 -74Z" fill="${i % 2 ? '#1F5B4C' : '#27705A'}"/></g>`).join('')}
    <g transform="translate(450,340)"><path d="M-92 0 L0 -140 L92 0Z" fill="#F0944D"/><path d="M0 -140 L92 0 H46Z" fill="#C96A2A"/><path d="M-32 0 L0 -96 L32 0Z" fill="#FFE9A8"/><path d="M0 -96 L32 0 H8Z" fill="#7A3E18"/><path d="M0 -140 V-158" stroke="#7A4A24" stroke-width="6"/><path d="M0 -158 l26 8 -26 9z" fill="#E2483D"/></g>
    ${floor('#2F6B4A', '#4E9668', 7)}<ellipse cx="582" cy="366" rx="70" ry="14" fill="#FFB347" opacity=".35"/><path d="M552 372 L612 356 M552 356 L612 372" stroke="#7A4A24" stroke-width="12" stroke-linecap="round"/><path d="M582 360 C546 344 562 312 580 288 C584 308 610 316 602 340 C600 354 592 360 582 360Z" fill="#FF7A1A"/><path d="M582 360 C566 350 572 332 584 318 C596 338 598 352 582 360Z" fill="#FFE27A"/>
    <g fill="#FFF07A"><circle cx="300" cy="200" r="5"/><circle cx="360" cy="150" r="4"/><circle cx="640" cy="180" r="5"/><circle cx="880" cy="160" r="5"/></g>` },
  lair: { map: 'linear-gradient(#2B1436,#D9602F)', svg: `${grad('lr', '#1D0E2B', '#8E3A3A')}
    <ellipse cx="500" cy="330" rx="430" ry="190" fill="#FF9F43" opacity=".28"/><path d="M0 0 H1000 V60 L950 150 L905 56 L850 190 L800 50 L730 110 L670 40 L600 130 L545 36 L480 96 L420 34 L350 150 L290 44 L220 120 L160 48 L90 200 L40 70 L0 120Z" fill="#150A20"/>
    ${[70, 930].map(x => `<path d="M${x} 338 V214" stroke="#5C3A24" stroke-width="14"/><path d="M${x} 214 q-28 -26 -4 -72 q8 22 18 24 q14 24 -14 48z" fill="#FF7A1A"/><path d="M${x} 212 q-13 -14 0 -38 q14 20 0 38z" fill="#FFE27A"/>`).join('')}
    <path d="M330 338 Q400 250 470 262 Q540 230 600 338Z" fill="#F2B632"/>${many(34, i => `<circle cx="${348 + (i * 47) % 236}" cy="${326 - (i * 31) % 44}" r="8" fill="#FFD84D" stroke="#C98D00" stroke-width="2"/>`)}<path d="M446 262 L450 236 L462 250 L474 230 L486 250 L498 236 L502 262Z" fill="#FFE27A" stroke="#C98D00" stroke-width="3"/><path d="M400 292 l12 -14 12 14 -12 16z" fill="#E2483D"/><path d="M536 296 l12 -14 12 14 -12 16z" fill="#34B3E8"/>
    ${floor('#4A2A3E', '#7A4650', 7)}${many(8, i => `<circle cx="${390 + i * 36}" cy="${366 + (i % 3) * 9}" r="7" fill="#FFD84D" stroke="#C98D00" stroke-width="2"/>`)}` },
};

// ---------- word pictures (100 x 100) ----------
export const pic = s => `<svg viewBox="0 0 100 100">${s}</svg>`;
export const MONSTER_PICS = {
  shed: pic('<rect x="16" y="42" width="68" height="50" fill="#B9753C"/><path d="M33 42 V92 M67 42 V92" stroke="#8A5A34" stroke-width="3"/><path d="M6 46 L50 12 L94 46Z" fill="#E2483D"/><path d="M50 12 L94 46 H80Z" fill="#B5302A"/><rect x="37" y="54" width="26" height="38" fill="#7A4A24"/><path d="M37 54 L63 92 M63 54 L37 92" stroke="#E8C08A" stroke-width="4"/><path d="M88 92 V52 M82 52 h12 l-1 -12 M88 52 v-12 M83 52 l0 -12" stroke="#5C6B85" stroke-width="4" fill="none" stroke-linecap="round"/>'),
  path: pic('<rect x="4" y="4" width="92" height="92" rx="10" fill="#8FD36A"/><path d="M34 96 C26 72 66 66 56 46 C48 32 44 24 50 6 H60 C58 24 66 32 74 44 C88 68 60 74 74 96Z" fill="#E8C08A"/><g fill="#C99A5E"><circle cx="50" cy="86" r="4"/><circle cx="60" cy="70" r="3"/><circle cx="66" cy="50" r="4"/><circle cx="56" cy="30" r="3"/></g><g fill="#2F8F52"><circle cx="20" cy="30" r="12"/><circle cx="30" cy="38" r="9"/><circle cx="84" cy="22" r="10"/></g><g fill="#FF7BA0"><circle cx="18" cy="70" r="5"/><circle cx="86" cy="74" r="5"/></g>'),
  bug: pic('<path d="M30 40 L10 28 M26 56 H4 M30 72 L12 86 M70 40 L90 28 M74 56 H96 M70 72 L88 86 M42 20 L34 6 M58 20 L66 6" stroke="#1D2433" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="26" r="15" fill="#1D2433"/><ellipse cx="50" cy="60" rx="29" ry="33" fill="#E2483D"/><path d="M50 28 V93" stroke="#1D2433" stroke-width="4"/><g fill="#1D2433"><circle cx="37" cy="48" r="6"/><circle cx="63" cy="48" r="6"/><circle cx="36" cy="70" r="6"/><circle cx="64" cy="70" r="6"/></g><circle cx="44" cy="22" r="3" fill="#fff"/><circle cx="56" cy="22" r="3" fill="#fff"/>'),
  mug: pic('<path d="M66 38 H78 Q92 38 92 54 T78 72 H66" fill="none" stroke="#1A47B0" stroke-width="9"/><path d="M16 28 H70 V78 Q70 90 58 90 H28 Q16 90 16 78Z" fill="#2563EB"/><ellipse cx="43" cy="28" rx="27" ry="8" fill="#6B3F1F"/><path d="M43 74 C28 62 32 48 43 55 C54 48 58 62 43 74Z" fill="#fff"/><path d="M32 16 q-6 -7 0 -13 M50 16 q-6 -7 0 -13" stroke="#B9C4D6" stroke-width="4" fill="none" stroke-linecap="round"/>'),
  rug: pic('<path d="M8 34 V66 M92 34 V66" stroke="#E8B04A" stroke-width="12" stroke-dasharray="4 4"/><rect x="12" y="28" width="76" height="44" fill="#E2483D"/><rect x="20" y="35" width="60" height="30" fill="none" stroke="#FFE27A" stroke-width="4"/><path d="M50 38 L66 50 L50 62 L34 50Z" fill="#2563EB"/><circle cx="50" cy="50" r="5" fill="#FFE27A"/>'),
  sun: pic(`<g stroke="#FF9F1C" stroke-width="8" stroke-linecap="round">${many(8, i => `<path d="M50 6 V17" transform="rotate(${i * 45} 50 50)"/>`)}</g><circle cx="50" cy="50" r="25" fill="#FFD23F"/>`),
  bus: pic('<rect x="6" y="20" width="88" height="56" rx="10" fill="#FFC531"/><g fill="#BDEBFF"><rect x="14" y="29" width="17" height="18" rx="3"/><rect x="36" y="29" width="17" height="18" rx="3"/><rect x="58" y="29" width="13" height="18" rx="3"/></g><rect x="76" y="29" width="13" height="40" rx="3" fill="#8FD0F0"/><path d="M6 56 H74" stroke="#1D2433" stroke-width="4"/><circle cx="27" cy="77" r="11" fill="#1D2433"/><circle cx="27" cy="77" r="4" fill="#C9D3DE"/><circle cx="71" cy="77" r="11" fill="#1D2433"/><circle cx="71" cy="77" r="4" fill="#C9D3DE"/>'),
  tub: pic('<path d="M78 48 V22 Q78 12 68 12 T58 20" stroke="#8796B0" stroke-width="6" fill="none"/><path d="M8 48 H92 Q92 82 74 84 H26 Q8 82 8 48Z" fill="#fff" stroke="#A9BCD2" stroke-width="4"/><path d="M26 85 L22 94 M74 85 L78 94" stroke="#FFC531" stroke-width="7" stroke-linecap="round"/><g fill="#BDEBFF" stroke="#5CB5E5" stroke-width="2"><circle cx="24" cy="42" r="9"/><circle cx="40" cy="36" r="12"/><circle cx="57" cy="42" r="9"/></g><rect x="4" y="44" width="92" height="9" rx="4.5" fill="#EAF2FA" stroke="#A9BCD2" stroke-width="3"/>'),
  cup: pic('<path d="M24 20 H76 L68 92 H32Z" fill="#34B36B"/><path d="M26 40 H74 L72 58 H28Z" fill="#FFE27A"/><ellipse cx="50" cy="20" rx="26" ry="7" fill="#1F7A48"/>'),
  nut: pic('<path d="M22 44 C22 74 38 92 50 96 C62 92 78 74 78 44Z" fill="#C98A4A"/><path d="M34 52 Q36 74 46 84" stroke="#E8B882" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M14 46 C14 14 86 14 86 46 Q50 56 14 46Z" fill="#7A4E26"/><path d="M50 20 Q50 8 60 5" stroke="#7A4E26" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M26 38 l10 8 M42 28 l14 20 M62 28 l10 16" stroke="#5A3418" stroke-width="3"/>'),
  hut: pic('<rect x="22" y="46" width="56" height="44" fill="#D9A566"/><path d="M32 46 V90 M68 46 V90" stroke="#B57E42" stroke-width="3"/><path d="M40 90 V66 Q50 54 60 66 V90Z" fill="#5A3418"/><path d="M4 52 L50 8 L96 52 L84 58 L76 50 L66 60 L58 50 L50 60 L42 50 L34 60 L24 50 L16 58Z" fill="#E8C35A"/><path d="M50 14 V44 M36 28 L28 46 M64 28 L72 46" stroke="#C39A32" stroke-width="3.5"/>'),
  ship: pic('<path d="M36 12 H48 V34 H36Z M58 18 H69 V34 H58Z" fill="#E2483D"/><path d="M36 16 H48 M58 22 H69" stroke="#1D2433" stroke-width="5"/><rect x="24" y="32" width="54" height="22" fill="#fff" stroke="#C9D3DE" stroke-width="2"/><g fill="#2BA6DE"><circle cx="36" cy="43" r="5"/><circle cx="51" cy="43" r="5"/><circle cx="66" cy="43" r="5"/></g><path d="M4 54 H96 L82 82 H18Z" fill="#2A3550"/><path d="M8 62 H92" stroke="#E2483D" stroke-width="4"/><path d="M0 84 q12 -9 25 0 t25 0 t25 0 t25 0 V100 H0Z" fill="#2FA8CF"/>'),
  chip: pic('<path d="M8 50 C10 20 40 8 62 16 C88 22 98 46 90 66 C74 56 58 66 46 82 C28 88 8 74 8 50Z" fill="#F7CE5B" stroke="#D99A22" stroke-width="4" stroke-linejoin="round"/><path d="M20 62 C22 44 34 30 50 24 M32 72 C36 54 50 42 68 34 M46 72 C52 58 66 50 82 50" stroke="#E0A92F" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="#D99A22"><circle cx="8" cy="90" r="4"/><circle cx="72" cy="86" r="5"/><circle cx="86" cy="80" r="3"/></g>'),
  chin: pic('<path d="M10 0 H90 V44 C90 74 70 94 50 94 C30 94 10 74 10 44Z" fill="#F0BE96"/><path d="M50 10 q-10 16 -2 20 h8" stroke="#D99A6C" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M32 44 Q50 58 68 44" stroke="#B5302A" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="80" rx="22" ry="12" fill="none" stroke="#E2483D" stroke-width="5"/><path d="M96 96 L78 86 M76 96 L77 85 L88 82" stroke="#E2483D" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
  duck: pic('<path d="M10 58 C14 48 26 60 38 54 C36 40 40 34 46 34 H74 C80 60 70 88 44 88 C22 88 8 76 10 58Z" fill="#FFD84D"/><circle cx="62" cy="28" r="20" fill="#FFD84D"/><path d="M80 24 Q98 24 97 32 Q90 40 78 36Z" fill="#FF8A1F"/><circle cx="66" cy="23" r="4" fill="#1D2433"/><path d="M28 64 Q42 82 58 64" stroke="#E0A800" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M2 90 q12 -8 24 0 t24 0 t24 0 t24 0" stroke="#2FA8CF" stroke-width="6" fill="none"/>'),
  sock: pic('<path d="M34 8 H66 V52 L88 70 Q96 84 82 92 H58 L34 72Z" fill="#E2483D"/><path d="M34 26 H66 M34 42 H66" stroke="#fff" stroke-width="8"/><rect x="31" y="5" width="38" height="13" rx="4" fill="#fff" stroke="#C9D3DE" stroke-width="2"/><path d="M78 62 L88 70 Q96 84 82 92 H72 Q66 74 78 62Z" fill="#FFC531"/>'),
  lock: pic('<path d="M28 48 V32 a22 22 0 0 1 44 0 V48" stroke="#8796B0" stroke-width="10" fill="none"/><rect x="16" y="44" width="68" height="50" rx="10" fill="#FFC531" stroke="#C98D00" stroke-width="3"/><circle cx="50" cy="64" r="8" fill="#1D2433"/><path d="M50 66 V82" stroke="#1D2433" stroke-width="7" stroke-linecap="round"/>'),
  rock: pic('<path d="M6 80 L18 42 L44 22 L74 30 L94 62 L92 84 L70 90 H22Z" fill="#8F9BB0"/><path d="M44 22 L74 30 L94 62 L62 56Z" fill="#B7C1D1"/><path d="M62 56 L94 62 L92 84 L70 90Z" fill="#6E7A8F"/><path d="M30 60 l10 8 -4 12" stroke="#6E7A8F" stroke-width="4" fill="none" stroke-linecap="round"/>'),
  fish: pic('<path d="M64 50 L96 24 V76Z" fill="#E07B2A"/><ellipse cx="42" cy="50" rx="37" ry="25" fill="#FF9F43"/><path d="M36 26 Q50 6 62 32Z" fill="#E07B2A"/><path d="M34 32 Q46 50 34 68" stroke="#fff" stroke-width="6" fill="none"/><circle cx="20" cy="45" r="5" fill="#1D2433"/><path d="M8 58 q8 4 12 0" stroke="#1D2433" stroke-width="3" fill="none" stroke-linecap="round"/>'),
  bath: pic('<path d="M8 54 H92 Q92 84 74 86 H26 Q8 84 8 54Z" fill="#fff" stroke="#A9BCD2" stroke-width="4"/><circle cx="34" cy="30" r="16" fill="#F0BE96"/><path d="M18 28 C18 8 50 8 50 28 Q34 18 18 28Z" fill="#4A2F1E"/><circle cx="29" cy="30" r="2.4" fill="#1D2433"/><circle cx="39" cy="30" r="2.4" fill="#1D2433"/><path d="M29 37 q5 5 10 0" stroke="#1D2433" stroke-width="2.6" fill="none" stroke-linecap="round"/><g fill="#BDEBFF" stroke="#5CB5E5" stroke-width="2"><circle cx="18" cy="50" r="9"/><circle cx="34" cy="50" r="10"/><circle cx="54" cy="48" r="11"/><circle cx="72" cy="50" r="9"/></g><rect x="4" y="50" width="92" height="9" rx="4.5" fill="#EAF2FA" stroke="#A9BCD2" stroke-width="3"/><path d="M80 48 V20 H66 M66 26 v8 M60 24 v7" stroke="#2BA6DE" stroke-width="5" fill="none" stroke-linecap="round"/>'),
  moth: pic('<path d="M48 44 C34 4 2 10 4 38 C6 56 28 58 46 54Z M52 44 C66 4 98 10 96 38 C94 56 72 58 54 54Z" fill="#8E9BF2"/><path d="M46 54 C24 56 12 74 24 86 C38 90 48 74 49 62Z M54 54 C76 56 88 74 76 86 C62 90 52 74 51 62Z" fill="#6C7BE0"/><circle cx="22" cy="34" r="8" fill="#FFE27A"/><circle cx="78" cy="34" r="8" fill="#FFE27A"/><ellipse cx="50" cy="56" rx="8" ry="24" fill="#E8D3AC"/><path d="M46 34 Q42 20 32 16 M54 34 Q58 20 68 16" stroke="#8D7A5C" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="50" cy="34" r="8" fill="#FFF1D6"/>'),
};
export const MONSTER_CARDS = {
  sun: MONSTER_PICS.sun, lock: MONSTER_PICS.lock,
  hug: pic('<path d="M50 92 C-4 54 14 8 50 32 C86 8 104 54 50 92Z" fill="#FF7BA0"/><path d="M8 78 Q24 40 58 56 M92 78 Q76 44 46 62" stroke="#2563EB" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="60" cy="57" r="8" fill="#F0BE96"/><circle cx="44" cy="63" r="8" fill="#F0BE96"/>'),
  tug: pic('<path d="M2 50 H98" stroke="#C98A4A" stroke-width="11"/><path d="M8 46 l8 8 M24 46 l8 8 M62 46 l8 8 M78 46 l8 8" stroke="#8A5A34" stroke-width="3"/><path d="M50 40 L38 24 H62Z M50 60 L38 78 H62Z" fill="#E2483D"/><rect x="42" y="40" width="16" height="20" rx="4" fill="#B5302A"/><path d="M24 22 L6 22 M13 13 L4 22 L13 31 M76 22 H94 M87 13 L96 22 L87 31" stroke="#2563EB" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
  run: pic('<circle cx="62" cy="16" r="12" fill="#F0BE96"/><path d="M56 32 L44 58 L62 70 L56 92 M44 58 L28 74 L10 72 M54 36 L74 50 L88 42 M52 34 L32 34 L24 48" stroke="#2563EB" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M2 24 H22 M0 40 H14 M4 56 H18" stroke="#8796B0" stroke-width="5" stroke-linecap="round"/>'),
  mud: pic('<path d="M50 10 C62 12 58 30 70 30 C88 26 96 44 84 54 C98 68 84 88 68 80 C58 98 38 94 36 80 C16 88 4 68 18 56 C2 44 14 24 32 32 C40 32 38 10 50 10Z" fill="#7A4E26"/><circle cx="42" cy="46" r="8" fill="#A9743F"/><circle cx="62" cy="60" r="5" fill="#A9743F"/><circle cx="90" cy="14" r="6" fill="#7A4E26"/><circle cx="10" cy="12" r="5" fill="#7A4E26"/>'),
  chop: pic('<path d="M28 92 L66 28" stroke="#A9743F" stroke-width="10" stroke-linecap="round"/><path d="M52 16 L84 36 Q92 52 78 66 Q66 44 42 40 Q40 24 52 16Z" fill="#8796B0"/><path d="M42 40 Q66 44 78 66 L72 70 Q60 52 38 47Z" fill="#DCE3EE"/><path d="M6 60 l14 6 M10 78 h12 M14 42 l10 10" stroke="#FFC531" stroke-width="6" stroke-linecap="round"/>'),
  kick: pic('<path d="M2 14 L34 8 L62 44 L46 60Z" fill="#2563EB"/><path d="M48 56 L62 42 L82 46 Q96 34 98 48 Q96 64 78 74 L56 72Z" fill="#E2483D"/><path d="M52 66 L58 76 L80 76" stroke="#fff" stroke-width="5" fill="none"/><path d="M84 16 l-4 12 M98 22 l-9 9 M88 92 l-3 -10 M70 94 l0 -10" stroke="#FFC531" stroke-width="6" stroke-linecap="round"/>'),
  shut: pic('<rect x="20" y="6" width="60" height="88" rx="5" fill="#5A3418"/><rect x="27" y="13" width="46" height="81" fill="#C98A4A"/><rect x="34" y="21" width="32" height="26" rx="3" fill="#A9743F"/><rect x="34" y="55" width="32" height="30" rx="3" fill="#A9743F"/><circle cx="65" cy="52" r="5" fill="#FFC531"/><path d="M4 30 l9 5 M2 52 h10 M4 74 l9 -5 M96 30 l-9 5 M98 52 h-10 M96 74 l-9 -5" stroke="#2563EB" stroke-width="5" stroke-linecap="round"/>'),
  rush: pic('<path d="M40 14 L94 50 L40 86 L52 60 H28 V40 H52Z" fill="#E2483D"/><path d="M4 26 H32 M0 50 H20 M4 74 H32" stroke="#FFC531" stroke-width="8" stroke-linecap="round"/>'),
};

// ---------- monster tricks (scene art, and a 60 x 60 icon centred on 0,0) ----------
const vine = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s},${Math.abs(s)})"><path d="M0 0 C-30 -40 40 -60 6 -104 C-16 -132 22 -150 34 -132" stroke="#2F8F52" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M-9 -20 l-16 -4 11 -10z M20 -52 l16 0 -9 -13z M12 -84 l16 -8 -14 -8z M2 -112 l-15 -4 9 -10z" fill="#1F6A3B"/><path d="M8 -46 q-26 -4 -28 -20 q22 -4 28 20z" fill="#5CC77A"/></g>`;
export const MONSTER_TRICKS = {
  cloud: { icon: '<g fill="#4A5270"><ellipse cy="8" rx="26" ry="12"/><circle cx="-10" cy="-2" r="12"/><circle cx="7" cy="-7" r="15"/></g><path d="M2 12 L-7 26 H1 L-4 36" stroke="#FFC531" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>', edge: '#4A5270',
    art: '<g opacity=".95"><path d="M560 330 C530 330 520 290 556 280 C546 240 600 222 624 244 C640 206 706 204 724 238 C752 210 806 222 808 258 C850 252 872 296 842 318 C840 334 820 338 800 334 Z" fill="#4A5270"/><path d="M590 300 q20 -22 46 -8 M690 276 q24 -20 50 0 M770 306 q16 -12 36 -2" stroke="#6B7596" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M640 326 l-14 26 h16 l-10 24 M770 326 l-12 22 h14 l-8 20" stroke="#FFC531" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"/></g>' },
  vines: { icon: `<g transform="translate(-6,28) scale(.38)">${vine(0, 0, 1)}</g>`, edge: '#2F8F52',
    art: `${vine(150, 352, 1)}${vine(196, 358, .7)}${vine(300, 354, -.9)}${vine(340, 356, .8)}` },
};

// ---------- prizes for the hero (140 x 160 box) ----------
export const MONSTER_SUITS = { fuzzy: '#E85BAA', dragon: '#7C5AC9', spots: '#FFCB5C', rock: '#2A2440' };
export const MONSTER_EMBLEMS = {
  rock: '<path d="M49 64 l4.500 10 11 1 -8.500 7 3 11 -10 -6 -10 6 3 -11 -8.500 -7 11 -1z" fill="#FFD23F"/><path d="M26 72 L22 92 M72 72 L76 92" stroke="#FF5FA8" stroke-width="4"/><g fill="#5CE0E6"><circle cx="32" cy="112" r="2.500"/><circle cx="49" cy="114" r="2.500"/><circle cx="66" cy="112" r="2.500"/></g>',
  spots: '<g fill="#C98235"><circle cx="35" cy="76" r="6"/><circle cx="52" cy="70" r="4.5"/><circle cx="64" cy="80" r="6"/><circle cx="47" cy="88" r="5"/><circle cx="32" cy="92" r="3.5"/><circle cx="66" cy="94" r="3"/><circle cx="36" cy="112" r="4.5"/><circle cx="60" cy="112" r="5"/></g>',
  fuzzy: '<path d="M24 74 l6 7 6 -7 6 7 7 -7 6 7 6 -7 6 7 6 -7 M24 88 l6 7 6 -7 6 7 7 -7 6 7 6 -7 6 7 6 -7" stroke="#F9A8D4" stroke-width="5" fill="none" stroke-linejoin="round"/><path d="M26 118 l6 9 6 -8 6 9 6 -9 6 9 6 -9 6 8 5 -9z" fill="#E85BAA"/>',
  dragon: '<path d="M35 97 V74 Q49 62 63 74 V97Z" fill="#FFE2A8"/><path d="M36 80 H62 M36 89 H62" stroke="#E9BE6B" stroke-width="3"/><path d="M25 62 L13 54 L22 72 L10 74 L24 86Z M73 62 L82 55 L77 70Z" fill="#E2483D"/>',
};
export const MONSTER_BLASTERS = {
  slime: { body: '#8FD93A', edge: '#457A12', glow: '#C6F26E', tip: '#C6F26E', beam: '#8FD93A', deco: '<rect x="118" y="66" width="18" height="22" rx="5" fill="#457A12"/><path d="M132 62 q16 4 12 16 q8 10 -4 16 q-4 8 -8 -2z" fill="#A6E04A"/><path d="M102 90 q3 14 7 0 q3 10 7 0z" fill="#A6E04A"/><circle cx="142" cy="104" r="3.500" fill="#A6E04A"/>' },
  lantern: { body: '#2F8F5C', edge: '#1B4A30', glow: '#FFE27A', tip: '#FFE27A', beam: '#FFC531', deco: '<path d="M116 60 Q127 44 138 60" stroke="#1B4A30" stroke-width="3.5" fill="none"/><circle cx="127" cy="77" r="19" fill="#FFE27A" opacity=".45"/><rect x="115" y="62" width="24" height="31" rx="6" fill="#FFF4C2" stroke="#1B4A30" stroke-width="3"/><path d="M127 68 C135 78 133 88 127 88 C121 88 119 78 127 68Z" fill="#FF8A1F"/><path d="M112 61 H142 M112 94 H142" stroke="#1B4A30" stroke-width="5" stroke-linecap="round"/>' },
  chomp: { body: '#F0944D', edge: '#B7551A', glow: '#FFD9B5', tip: '#fff', beam: '#FF8A3D', deco: '<circle cx="106" cy="70" r="4.5" fill="#fff"/><circle cx="107" cy="70" r="2.2" fill="#1D2433"/><path d="M110 66 L136 60 Q140 74 122 78 Q140 82 136 96 L110 90Z" fill="#F0944D" stroke="#B7551A" stroke-width="2"/><path d="M116 65 l3 9 5 -11z M127 62 l2 9 6 -10z M116 91 l3 -9 5 11z M127 94 l2 -9 6 10z" fill="#fff"/>' },
};
export const MONSTER_HATS = {
  racer: '<path d="M18 44 C10 -18 88 -18 80 44 L72 44 V30 H26 V44Z" fill="#E2483D"/><path d="M43 -4 H55 V28 H43Z" fill="#fff"/><path d="M22 18 H76 V30 H22Z" fill="#1D2433"/><path d="M28 21 H50" stroke="#8FE3FF" stroke-width="4" stroke-linecap="round"/><path d="M20 8 l11 -6 M78 8 l-11 -6" stroke="#FFC531" stroke-width="5" stroke-linecap="round"/>',
  burger: '<path d="M16 31 q5 -6 11 0 t11 0 t11 0 t11 0 t11 0 t11 0 v5 H16Z" fill="#5CC25A"/><rect x="17" y="22" width="64" height="9" rx="4.5" fill="#7A3F1F"/><path d="M18 21 H80 L70 29 L60 22 L50 30 L38 22 L28 28Z" fill="#FFC531"/><path d="M17 21 C15 -20 83 -20 81 21Z" fill="#F0AE5A"/><g fill="#FFF1D0"><ellipse cx="34" cy="2" rx="3" ry="2"/><ellipse cx="49" cy="-4" rx="3" ry="2"/><ellipse cx="64" cy="2" rx="3" ry="2"/><ellipse cx="42" cy="10" rx="3" ry="2"/><ellipse cx="58" cy="10" rx="3" ry="2"/></g>',
  horns: '<path d="M27 14 C10 10 8 -4 14 -13 C20 -4 28 0 38 4Z M71 14 C88 10 90 -4 84 -13 C78 -4 70 0 60 4Z" fill="#FFD23F"/><path d="M18 34 C14 -6 84 -6 80 34 L74 27 L68 34 L61 27 L55 34 L49 27 L43 34 L37 27 L30 34 L24 27Z" fill="#E85BAA"/><circle cx="40" cy="13" r="7" fill="#fff"/><circle cx="58" cy="13" r="7" fill="#fff"/><circle cx="41" cy="14" r="3.4" fill="#1D2433"/><circle cx="57" cy="14" r="3.4" fill="#1D2433"/>',
  flower: `<path d="M21 28 Q49 6 77 28" stroke="#3E9E63" stroke-width="7" fill="none" stroke-linecap="round"/>${[[24, 23, '#FF8AD0'], [36, 13, '#FFC531'], [49, 9, '#8B5CF6'], [62, 13, '#FF7A5C'], [74, 23, '#5CB5E5']].map(([x, y, c]) => `${many(5, i => `<circle cx="${x}" cy="${y - 5.5}" r="4.6" fill="${c}" transform="rotate(${i * 72} ${x} ${y})"/>`)}<circle cx="${x}" cy="${y}" r="3.2" fill="#FFF3C4"/>`).join('')}`,
  sock: '<path d="M21 26 C21 2 34 -8 50 -8 L82 -13 C96 -13 98 4 84 8 L72 11 L77 26Z" fill="#2563EB"/><path d="M42 -7 L49 24 M60 -9 L66 24" stroke="#fff" stroke-width="7"/><path d="M82 -13 C96 -13 98 4 84 8 Q76 -2 82 -13Z" fill="#FFC531"/><rect x="18" y="21" width="62" height="10" rx="5" fill="#fff" stroke="#C9D3DE" stroke-width="1.5"/>',
};
export const MONSTER_CAPES = {
  parrot: '<path d="M44 78 C20 56 -14 66 -16 100 L-4 94 L-4 114 L8 104 L12 124 L24 110 L32 124 L50 100Z" fill="#E2483D"/><path d="M42 84 C20 74 2 82 -4 94 L-4 104 L8 96 L12 112 L24 100 L32 112 L48 98Z" fill="#FFC531"/><path d="M42 90 C26 86 14 90 8 96 L14 102 L24 94 L32 102 L46 98Z" fill="#2563EB"/><path d="M58 78 C74 58 96 62 100 84 L90 82 L88 94 L78 88 L60 96Z" fill="#E2483D"/>',
  storm: '<path d="M30 62 C6 90 0 124 4 150 L18 140 L26 152 L36 138 L46 146 L58 66Z" fill="#3B4570"/><path d="M28 78 L12 108 H24 L12 134 L38 102 H26 L38 78Z" fill="#FFE04A"/><g fill="#AEB9E0"><circle cx="28" cy="64" r="8"/><circle cx="40" cy="60" r="9"/><circle cx="54" cy="63" r="8"/></g>',
  fur: '<path d="M30 62 C8 84 0 120 4 146 L13 138 L17 151 L26 140 L32 150 L39 138 L47 145 L58 66Z" fill="#3BAF83"/><path d="M22 92 l6 8 6 -8 M14 114 l6 8 6 -8 M30 112 l6 8 6 -8" stroke="#8FE0BF" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M26 66 Q44 54 62 64" stroke="#F6E7D0" stroke-width="10" fill="none" stroke-linecap="round"/>',
  moth: '<path d="M44 80 C30 38 -10 36 -12 62 C-10 86 18 92 44 92Z M42 92 C16 92 -4 108 4 126 C20 136 38 118 46 104Z M58 80 C68 44 92 40 96 58 C96 78 78 88 60 90Z" fill="#8E9BF2"/><circle cx="8" cy="64" r="10" fill="#FFE27A"/><circle cx="8" cy="64" r="4.5" fill="#3A3F8F"/><circle cx="18" cy="114" r="6" fill="#FFB3D1"/><circle cx="84" cy="62" r="6" fill="#FFE27A"/>',
};
const shadow = '<ellipse cx="20" cy="37" rx="18" ry="3.5" fill="#000" opacity=".12"/>';
export const MONSTER_PETS = {
  ghost: `<g transform="translate(100,108)">${shadow}<path d="M2 34 C-2 4 8 -8 20 -8 C32 -8 42 4 38 34 q-5 -7 -9 0 q-5 6 -9 0 q-5 -7 -9 0 q-5 6 -9 0z" fill="#E9ECFF" stroke="#B7BFEB" stroke-width="2"/><circle cx="13" cy="8" r="3.400" fill="#1D2433"/><circle cx="27" cy="8" r="3.400" fill="#1D2433"/><circle cx="8" cy="15" r="3" fill="#FFB3D1"/><circle cx="32" cy="15" r="3" fill="#FFB3D1"/><path d="M15 14 q5 7 10 0z" fill="#7A1F3D"/></g>`,
  crab: `<g transform="translate(100,114)">${shadow}<path d="M6 28 L-4 36 M12 32 L6 38 M34 28 L44 36 M28 32 L34 38" stroke="#C93A32" stroke-width="4" stroke-linecap="round"/><path d="M4 20 L-5 8 M36 20 L45 8" stroke="#C93A32" stroke-width="5" stroke-linecap="round"/><path d="M-5 10 a8 8 0 1 1 5 -10 l-6 3z M45 10 a8 8 0 1 0 -5 -10 l6 3z" fill="#F0604F"/><ellipse cx="20" cy="24" rx="19" ry="12" fill="#F0604F"/><path d="M13 14 V6 M27 14 V6" stroke="#C93A32" stroke-width="3.5"/><circle cx="13" cy="4" r="5" fill="#fff"/><circle cx="27" cy="4" r="5" fill="#fff"/><circle cx="12" cy="5" r="2.5" fill="#1D2433"/><circle cx="26" cy="5" r="2.5" fill="#1D2433"/><path d="M14 25 q6 5 12 0" stroke="#7A1F1A" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`,
  duck: `<g transform="translate(100,114)">${shadow}<path d="M2 24 C6 18 12 24 18 20 L38 14 C44 22 38 36 22 36 C8 36 0 32 2 24Z" fill="#FFD84D"/><circle cx="12" cy="9" r="11" fill="#FFD84D"/><path d="M3 8 L-8 11 L3 15Z" fill="#FF8A1F"/><circle cx="9" cy="6" r="2.4" fill="#1D2433"/><path d="M18 26 q7 6 14 -1" stroke="#E0A800" stroke-width="3" fill="none" stroke-linecap="round"/></g>`,
  octopus: `<g transform="translate(100,114)">${shadow}<path d="M8 22 Q0 34 -4 32 M14 26 Q10 38 5 37 M20 27 V38 M26 26 Q30 38 35 37 M32 22 Q40 34 44 32" stroke="#9B6BDB" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M2 14 C2 -8 38 -8 38 14 C38 30 2 30 2 14Z" fill="#B48AF0"/><circle cx="13" cy="12" r="4.6" fill="#fff"/><circle cx="26" cy="12" r="4.6" fill="#fff"/><circle cx="12" cy="13" r="2.4" fill="#1D2433"/><circle cx="25" cy="13" r="2.4" fill="#1D2433"/><path d="M15 20 q4.500 4 9 0" stroke="#1D2433" stroke-width="2" fill="none" stroke-linecap="round"/></g>`,
};
