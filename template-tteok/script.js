{
const S = window.SHOP;
const $ = i => document.getElementById(i);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const won = n => n.toLocaleString('ko-KR') + '원';
const info = Object.fromEntries(S.tteok.map(t => [t.id, t]));
let seed = 7;
const rnd = (a = 0, b = 1) => {
  seed = (seed * 16807) % 2147483647;
  return a + (seed / 2147483647) * (b - a);
};
const f = n => Math.round(n * 10) / 10;
const el = (x, y, rx, ry, fill, more = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}" ${more}/>`;
const path = (d, fill, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`;
const poly = (pts, fill, more = '') => `<polygon points="${pts.map(p => f(p[0]) + ',' + f(p[1])).join(' ')}" fill="${fill}" ${more}/>`;
const specks = (n, cx, cy, rx, ry, colors, size) => {
  let out = '';
  for (let i = 0; i < n; i++) {
    const a = rnd(0, 6.283), r = Math.sqrt(rnd());
    out += el(cx + Math.cos(a) * r * rx, cy + Math.sin(a) * r * ry, rnd(size * .5, size), rnd(size * .4, size * .8), colors[i % colors.length]);
  }
  return out;
};
const shade = (x, y, rx, ry) => el(x + 5, y + 3, rx, ry, '#4a2a0c', 'opacity=".28"');

const grad = (id, a, b, c) => `<radialGradient id="${id}" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="${a}"/><stop offset=".62" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
const lin = (id, stops, x2 = 1, y2 = 0) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(s => `<stop offset="${s[0]}" stop-color="${s[1]}"/>`).join('')}</linearGradient>`;
$('defs').innerHTML = '<defs>' +
  grad('gPink', '#ffdde2', '#f29aab', '#c9657c') +
  grad('gWhite', '#ffffff', '#f3ecdc', '#c9bc9c') +
  grad('gGreen', '#cfdd9a', '#8da652', '#596f2d') +
  grad('gYellow', '#ffe9a6', '#e9b949', '#ad7d1f') +
  grad('gBlack', '#8a827c', '#453d39', '#1f1a18') +
  lin('gWoodSide', [[0, '#e2b77c'], [.28, '#f0cc93'], [.7, '#bd8a50'], [1, '#855a2e']]) +
  lin('gWoodRim', [[0, '#f8dcab'], [1, '#b98650']], 1, 1) +
  lin('gIron', [[0, '#57534f'], [.3, '#77716a'], [.65, '#38332f'], [1, '#1c1917']]) +
  lin('gCloth', [[0, '#fffdf6'], [1, '#d9cdb0']], 0, 1) +
  lin('gSun', [[0, '#fffaf0'], [.5, '#f7e4b4'], [1, '#d8b877']], 1, 1) +
  lin('gYak', [[0, '#a9622a'], [1, '#5c2d10']], 0, 1) +
  '<filter id="blur" x="-60%" y="-30%" width="220%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>' +
  '<filter id="soft" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="6"/></filter></defs>';

const ball = (x, y, r, g) => shade(x, y + r * .72, r, r * .42) + el(x, y, r, r * .93, `url(#${g})`);
const gloss = (x, y, r) => el(x - r * .34, y - r * .42, r * .3, r * .17, '#fff', `transform="rotate(-28 ${x - r * .34} ${y - r * .42})" opacity=".92"`) + el(x + r * .38, y + r * .4, r * .14, r * .07, '#fff', 'opacity=".55"');

const draw = {
  baek: () => {
    let s = shade(0, 12, 50, 26);
    s += path('M-44-20 L-44 6 Q-44 11 -38 13 L-6 27 Q0 29 6 27 L38 13 Q44 11 44 6 L44-20 Z', '#efe7d4');
    s += path('M0-3 L0 28 Q3 28 6 27 L38 13 Q44 11 44 6 L44-20 Z', '#d8ccb0');
    s += path('M-43-9 L0 10 L43-9 M-43 1 L0 20 L43 1', 'none', 'stroke="#c3b391" stroke-width="1.6"');
    s += path('M-44-20 L-4-38 Q0-40 4-38 L44-20 L4-2 Q0 0 -4-2 Z', '#fffdf7', 'stroke="#fffdf7" stroke-width="2" stroke-linejoin="round"');
    s += specks(70, 0, -20, 30, 13, ['#e6dcc4', '#ffffff', '#d9cdb0'], 1.6);
    s += specks(40, -22, 2, 18, 14, ['#d5c8a8', '#fbf6ea'], 1.5);
    for (let i = 0; i < 5; i++) {
      const a = i * 1.2566 - 1.57;
      s += el(Math.cos(a) * 8, -22 + Math.sin(a) * 5, 5.4, 3.8, '#a82a24') + el(Math.cos(a) * 7, -22.6 + Math.sin(a) * 4.4, 2.3, 1.5, '#d8584a');
    }
    s += el(0, -22, 3, 2.2, '#f0c86a');
    s += path('M10-18 q9-6 15 1 q-8 6 -15-1 Z M-10-27 q-10-1 -13-9 q11-1 13 9 Z', '#6f8a34');
    return s;
  },
  kkul: () => {
    let s = '';
    [[-24, -14, 19, 'gWhite'], [14, -18, 19, 'gGreen'], [-36, 8, 19, 'gGreen'], [31, 4, 20, 'gWhite'], [-4, 5, 22, 'gPink'], [-22, -2, 0, ''], [3, -26, 17, 'gPink']]
      .filter(b => b[2]).sort((a, b) => a[1] - b[1]).forEach(([x, y, r, g]) => {
        s += ball(x, y, r, g) + path(`M${x - r * .5} ${y + r * .18} Q${x} ${y + r * .52} ${x + r * .55} ${y + r * .1}`, 'none', 'stroke="#8a4a20" stroke-width="1.2" opacity=".28"') + gloss(x, y, r);
      });
    return s;
  },
  injeol: () => {
    let s = shade(0, 14, 52, 25) + specks(90, 0, 12, 52, 22, ['#d9a441', '#efc86c', '#c28c2c'], 1.8);
    const piece = (x, y) => {
      let p = shade(x, y + 14, 25, 13);
      p += path(`M${x - 25} ${y - 9} L${x - 25} ${y + 6} Q${x - 24} ${y + 11} ${x - 19} ${y + 13} L${x + 2} ${y + 21} Q${x + 6} ${y + 22} ${x + 10} ${y + 19} L${x + 25} ${y + 7} L${x + 25} ${y - 9} Z`, '#d6a043', 'stroke="#d6a043" stroke-width="3" stroke-linejoin="round"');
      p += path(`M${x + 5} ${y + 3} L${x + 5} ${y + 21} L${x + 25} ${y + 7} L${x + 25} ${y - 9} Z`, '#b47f2b');
      p += path(`M${x - 25} ${y - 9} L${x - 3} ${y - 21} Q${x} ${y - 22} ${x + 3} ${y - 21} L${x + 25} ${y - 9} L${x + 7} ${y + 3} Q${x + 4} ${y + 4} ${x} ${y + 3} Z`, '#efc264', 'stroke="#efc264" stroke-width="3" stroke-linejoin="round"');
      p += specks(75, x, y - 9, 20, 9, ['#ffe09a', '#c8902f', '#f8d27c', '#a97520'], 1.7);
      p += specks(35, x - 8, y + 7, 15, 9, ['#eabb5c', '#a97520'], 1.5);
      return p;
    };
    return s + piece(-18, -18) + piece(22, -8) + piece(-13, 7);
  },
  song: () => {
    let s = '';
    for (let i = 0; i < 46; i++) {
      const x = rnd(-46, 46), y = rnd(-20, 24), a = rnd(-.5, .5) + (i % 2 ? .9 : -.9);
      s += path(`M${f(x - Math.cos(a) * 14)} ${f(y - Math.sin(a) * 9)} L${f(x + Math.cos(a) * 14)} ${f(y + Math.sin(a) * 9)}`, 'none', `stroke="${i % 3 ? '#3f6b33' : '#5d8a43'}" stroke-width="1.7" stroke-linecap="round"`);
    }
    const one = (x, y, r, g, seam) => {
      let p = `<g transform="translate(${x} ${y}) rotate(${r})">` + el(4, 13, 30, 9, '#27400f', 'opacity=".35"');
      p += path('M-31 3 C-27-15 -10-22 4-20 C20-18 30-8 32 3 C22 14 8 17 -4 16 C-18 15 -27 11 -31 3 Z', `url(#${g})`);
      p += path('M-29 2 C-18-6 -6-9 5-8 C17-7 25-3 31 3', 'none', `stroke="${seam}" stroke-width="3.4" stroke-linecap="round"`);
      for (let i = -22; i < 26; i += 8) p += path(`M${i} ${f(-7 + (i * i) / 85)} l4 -4`, 'none', `stroke="${seam}" stroke-width="2" stroke-linecap="round"`);
      p += path('M-18-11 Q-8-18 5-16', 'none', 'stroke="#fff" stroke-width="3.2" stroke-linecap="round" opacity=".85"') + el(12, -14, 2.4, 1.6, '#fff');
      return p + '</g>';
    };
    return s + one(-12, -17, -14, 'gGreen', '#56702a') + one(17, -1, 22, 'gPink', '#b8546c') + one(-15, 10, -6, 'gWhite', '#b9aa85');
  },
  yak: () => {
    let s = shade(0, 13, 50, 26);
    s += path('M-43-18 L-44 6 Q-42 12 -36 14 L-6 27 Q0 30 6 27 L37 14 Q44 11 43 5 L43-18 Z', 'url(#gYak)');
    s += path('M0-2 L0 29 L6 27 L37 14 Q44 11 43 5 L43-18 Z', '#4e250c', 'opacity=".55"');
    s += path('M-43-18 Q-26-31 -4-37 Q0-38 4-37 Q28-30 43-18 Q24-7 4-1 Q0 0 -4-1 Q-26-8 -43-18 Z', '#8d4a1b');
    const grains = (n, cx, cy, rx, ry, colors) => {
      let g = '';
      for (let i = 0; i < n; i++) {
        const a = rnd(0, 6.283), r = Math.sqrt(rnd()), x = cx + Math.cos(a) * r * rx, y = cy + Math.sin(a) * r * ry;
        g += el(x, y, 3.7, 2.1, colors[i % colors.length], `transform="rotate(${Math.round(rnd(-70, 70))} ${f(x)} ${f(y)})"`);
      }
      return g;
    };
    s += grains(85, 0, -19, 37, 16, ['#a75a22', '#7a3c13', '#bd702e', '#68320f', '#c8813a']);
    s += grains(40, -22, 3, 19, 17, ['#96501f', '#6d350f', '#ab6428']) + grains(34, 22, 3, 19, 17, ['#63300e', '#4c2309', '#784019']);
    [[-17, -22, -20], [13, -12, 25]].forEach(([x, y, r]) => {
      s += `<g transform="translate(${x} ${y}) rotate(${r})">` + el(0, 0, 11, 6.5, '#8f1f18') + el(0, -.6, 6.5, 3.6, '#c2463a') + el(0, -.6, 2.4, 1.4, '#f0c9a0') + '</g>';
    });
    s += path('M6-32 q13-3 17 6 q-2 8 -13 6 q-9-3 -4-12 Z', '#e9bd62') + path('M10-29 q7-1 9 4', 'none', 'stroke="#fbe3a4" stroke-width="2.4" stroke-linecap="round"');
    [[-3, -8], [-27, -13], [28, -21], [-6, -30]].forEach(([x, y]) => { s += el(x, y, 4.2, 2.6, '#f6e6bc'); });
    [[-24, -20], [-2, -25], [22, -15], [-10, -6]].forEach(([x, y]) => { s += el(x, y, 6, 1.8, '#fff', `opacity=".55" transform="rotate(-22 ${x} ${y})"`); });
    s += path('M-37-13 Q-22-5 -6 0', 'none', 'stroke="#ffd8a0" stroke-width="2.4" stroke-linecap="round" opacity=".7"');
    return s;
  },
  gyeong: () => {
    let s = '';
    [[-18, -22, 'gPink', ['#ffd5dd', '#d9728a', '#fbb9c6']], [20, -20, 'gYellow', ['#ffe59a', '#c4911f', '#f6ce63']], [-33, 4, 'gGreen', ['#c6d68b', '#5e752c', '#9fb860']], [34, 4, 'gBlack', ['#1d1816', '#8b827b', '#3a3230']], [1, 4, 'gWhite', ['#ffffff', '#ddd1b4', '#fff6df']]].forEach(([x, y, g, c]) => {
      s += ball(x, y, 19.5, g);
      for (let i = 0; i < 70; i++) {
        const a = rnd(0, 6.283), r = i < 26 ? rnd(.9, 1.08) : Math.sqrt(rnd()) * .95;
        s += el(x + Math.cos(a) * r * 19.5, y + Math.sin(a) * r * 18, rnd(1.1, 2.3), rnd(.9, 1.9), c[i % 3]);
      }
    });
    return s;
  }
};
const art = Object.fromEntries(S.tteok.map(t => [t.id, t.image ? `<image href="${esc(t.image)}" x="-46" y="-42" width="92" height="64" preserveAspectRatio="xMidYMid meet"/>` : (draw[t.id] || draw.baek)()]));
const known = ids => ids.filter(id => info[id]);

const box = c => S.boxes.find(b => b.cells === c) || S.boxes[S.boxes.length - 1];
const fit = (ids, n) => {
  const list = known(ids).slice(0, n);
  while (list.length < n) list.push(null);
  return list;
};
const state = {
  cells: box(S.example.cells).cells,
  slots: [],
  wrap: S.wraps.some(w => w.id === S.example.wrap) ? S.example.wrap : S.wraps[0].id,
  count: S.count.start,
  theme: S.themes.some(t => t.id === S.start) ? S.start : S.themes[0].id,
  date: ''
};
state.slots = fit(S.example.fill, state.cells);
let touched = false;

const scene = $('scene');

const table = () => {
  let s = '<g aria-hidden="true">';
  s += `<rect x="-1500" y="236" width="4000" height="700" style="fill:var(--wood)"/>`;
  s += `<rect x="-1500" y="236" width="4000" height="6" fill="#fff" opacity=".22"/><rect x="-1500" y="228" width="4000" height="8" fill="#000" opacity=".22"/>`;
  [268, 318, 384].forEach((y, i) => {
    s += `<rect x="-1500" y="${y}" width="4000" height="${2.5 + i}" style="fill:var(--wood2)" opacity=".75"/>`;
  });
  for (let i = 0; i < 90; i++) {
    const x = rnd(-500, 1400), y = rnd(248, 560), w = rnd(40, 150);
    s += path(`M${f(x)} ${f(y)} q${f(w / 2)} ${f(rnd(-5, 5))} ${f(w)} 0`, 'none', 'style="stroke:var(--grain)" stroke-width="1.6" stroke-linecap="round"');
  }
  return s + '</g>';
};

const tier = (cx, y, rx, ry, h) => {
  let s = path(`M${cx - rx} ${y} L${cx - rx} ${y + h} A${rx} ${ry} 0 0 0 ${cx + rx} ${y + h} L${cx + rx} ${y} Z`, 'url(#gWoodSide)');
  for (let i = -5; i <= 5; i++) {
    const a = i * .27, x = cx + Math.sin(a) * rx, yy = y + Math.cos(a) * ry;
    s += path(`M${f(x)} ${f(yy)} l0 ${h}`, 'none', 'stroke="#8d5f30" stroke-width="1.4" opacity=".6"');
  }
  [7, h - 17].forEach(d => {
    s += path(`M${cx - rx} ${y + d} A${rx} ${ry} 0 0 0 ${cx + rx} ${y + d} l0 10 A${rx} ${ry} 0 0 1 ${cx - rx} ${y + d + 10} Z`, '#a9743d');
    s += path(`M${cx - rx} ${y + d} A${rx} ${ry} 0 0 0 ${cx + rx} ${y + d}`, 'none', 'stroke="#f1cd95" stroke-width="2"');
    [-.95, -.35, .35, .95].forEach(a => { s += el(cx + Math.sin(a) * rx, y + d + 5 + Math.cos(a) * ry, 2.6, 2.8, '#6b431f'); });
  });
  s += path(`M${cx - rx} ${y + h} A${rx} ${ry} 0 0 0 ${cx + rx} ${y + h}`, 'none', 'stroke="#6e4520" stroke-width="3"');
  s += el(cx, y, rx, ry, 'url(#gWoodRim)', 'stroke="#8d5f30" stroke-width="1.5"');
  return s;
};

const wall = () => {
  let s = '<g id="wall" aria-hidden="true">';
  s += `<rect x="624" y="-84" width="292" height="278" rx="4" fill="#000" opacity=".22"/>`;
  s += `<rect x="612" y="-96" width="292" height="278" rx="4" style="fill:var(--wood2)"/>`;
  s += `<rect x="626" y="-82" width="264" height="250" fill="#f7e9c6"/>`;
  s += `<rect x="626" y="-82" width="264" height="250" fill="url(#gSun)"/>`;
  for (let x = 670; x < 890; x += 44) s += `<rect x="${x - 2.5}" y="-82" width="5" height="250" style="fill:var(--wood2)"/>`;
  [-46, -10, 104, 136].forEach(y => { s += `<rect x="626" y="${y}" width="264" height="5" style="fill:var(--wood2)"/>`; });
  s += `<rect x="755" y="-82" width="10" height="250" style="fill:var(--wood2)"/><circle cx="748" cy="52" r="7" fill="none" stroke="#5b4325" stroke-width="4"/>`;
  s += `<rect x="600" y="178" width="316" height="14" rx="3" style="fill:var(--wood)"/><rect x="600" y="188" width="316" height="6" fill="#000" opacity=".22"/>`;
  s += `<rect x="360" y="44" width="212" height="10" rx="4" style="fill:var(--wood2)"/>`;
  [[398, 122, 30, 8], [466, 138, 36, 6], [536, 116, 27, 4]].forEach(([x, y, r, n]) => {
    s += path(`M${x} 52 L${x} ${y - r}`, 'none', 'stroke="#e8d3a6" stroke-width="3"');
    s += el(x + 7, y + 8, r, r, '#000', 'opacity=".22"') + el(x, y, r, r, 'url(#gWoodRim)', 'stroke="#7b5128" stroke-width="2"') + el(x, y, r * .76, r * .76, 'none', 'stroke="#8d5f30" stroke-width="2.5"');
    for (let i = 0; i < n; i++) s += `<ellipse cx="${x}" cy="${y - r * .38}" rx="${r * .15}" ry="${r * .3}" fill="#c7955a" stroke="#7b5128" stroke-width="1.6" transform="rotate(${i * 360 / n} ${x} ${y})"/>`;
    s += el(x, y, r * .13, r * .13, '#7b5128');
  });
  return s + '</g>';
};

const steamer = () => {
  const cx = 168;
  let s = '<g id="steamer" aria-hidden="true">';
  s += el(cx + 24, 380, 162, 30, '#3a1e06', 'opacity=".4" filter="url(#soft)"');
  s += `<g transform="translate(74 158) rotate(-24)">` + el(8, 5, 86, 92, '#7d5229') + el(0, 0, 86, 92, 'url(#gWoodRim)') + el(0, 0, 70, 76, '#d6a768');
  for (let i = -56; i <= 56; i += 16) s += path(`M${i} ${f(-76 * Math.sqrt(1 - (i * i) / 4900))} L${i} ${f(76 * Math.sqrt(1 - (i * i) / 4900))}`, 'none', 'stroke="#a9743d" stroke-width="2.5"');
  s += path('M-70-10 L70-10 M-69 14 L69 14', 'none', 'stroke="#8d5f30" stroke-width="10"') + el(0, 0, 70, 76, 'none', 'stroke="#8d5f30" stroke-width="4"') + '</g>';
  s += path(`M${cx - 132} 322 Q${cx - 128} 388 ${cx} 392 Q${cx + 128} 388 ${cx + 132} 322 Z`, 'url(#gIron)');
  s += el(cx, 322, 144, 34, '#2a2623') + el(cx, 319, 144, 33, '#6a645e') + el(cx, 320, 128, 27, '#1f1b18');
  s += path(`M${cx - 100} 346 Q${cx - 80} 372 ${cx - 30} 379`, 'none', 'stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".28"');
  s += tier(cx, 262, 122, 38, 56);
  s += tier(cx, 200, 122, 38, 56);
  s += el(cx, 201, 108, 31, '#6f4622') + el(cx, 205, 106, 28, 'url(#gCloth)');
  s += el(cx, 204, 88, 22, '#e4d9bd') + el(cx, 198, 88, 22, '#fffdf6') + specks(150, cx, 198, 82, 19, ['#e9e0c8', '#ffffff', '#ddd0ae'], 2);
  s += path(`M${cx - 58} 184 L${cx + 36} 217 M${cx - 8} 177 L${cx + 74} 205 M${cx + 52} 183 L${cx - 46} 214`, 'none', 'stroke="#d3c5a2" stroke-width="2"');
  [[-46, 196], [2, 206], [40, 190], [-8, 186]].forEach(([x, y]) => {
    s += el(cx + x, y, 9, 5.5, '#9c241d') + el(cx + x, y - 1, 4.5, 2.6, '#d4584a') + el(cx + x + 13, y - 2, 6, 2.6, '#6f8a34', `transform="rotate(-24 ${cx + x + 13} ${y - 2})"`);
  });
  s += path(`M${cx - 106} 205 q-22 4 -24 34 q13-9 22-3 q4-18 18-20 Z M${cx + 104} 208 q24 6 22 42 q-12-11 -23-6 q1-18 -15-24 Z`, 'url(#gCloth)', 'stroke="#c9bb98" stroke-width="1.2"');
  s += path(`M${cx - 122} 224 q-20 2 -17 17 q4 10 19 8 M${cx + 122} 224 q20 2 17 17 q-4 10 -19 8`, 'none', 'stroke="#8d5f30" stroke-width="8" stroke-linecap="round"');
  s += '<g class="steam" filter="url(#blur)">';
  [['M118 190 C88 160 144 136 112 100 C92 76 120 58 112 34', 0, 17], ['M172 186 C202 156 148 128 182 92 C204 66 170 44 184 14', 1.5, 22], ['M224 192 C250 168 214 146 240 116 C258 94 232 76 244 52', 2.8, 15], ['M148 196 C130 172 164 160 146 130', 3.6, 13]].forEach(([d, t, w]) => {
    s += path(d, 'none', `stroke="#fffdf6" stroke-width="${w}" stroke-linecap="round" style="animation-delay:-${t}s"`);
  });
  return s + '</g></g>';
};

const stack = () => {
  let s = '<g id="stack" aria-hidden="true">';
  s += el(866, 314, 70, 16, '#3a1e06', 'opacity=".38" filter="url(#soft)"');
  for (let i = 0; i < 7; i++) {
    const x = 802 + [0, 3, -2, 2, -3, 1, -1][i], y = 278 - i * 30;
    s += `<g class="layer">`;
    s += poly([[x, y], [x + 92, y], [x + 92, y + 32], [x, y + 32]], '#d3ac74');
    s += poly([[x + 92, y], [x + 116, y - 13], [x + 116, y + 19], [x + 92, y + 32]], '#a67c45');
    s += poly([[x, y], [x + 24, y - 13], [x + 116, y - 13], [x + 92, y]], '#eed2a2');
    s += `<g class="w-band">` + poly([[x + 30, y], [x + 58, y], [x + 58, y + 32], [x + 30, y + 32]], 'var(--band)') + poly([[x + 30, y], [x + 54, y - 13], [x + 82, y - 13], [x + 58, y]], 'var(--band)') + path(`M${x + 35} ${y} v32 M${x + 53} ${y} v32`, 'none', 'style="stroke:var(--band2)" stroke-width="1.6"') + '</g>';
    s += `<g class="w-bojagi">` + poly([[x, y], [x + 92, y], [x + 92, y + 32], [x, y + 32]], 'var(--cloth)') + poly([[x + 92, y], [x + 116, y - 13], [x + 116, y + 19], [x + 92, y + 32]], 'var(--cloth2)') + poly([[x, y], [x + 24, y - 13], [x + 116, y - 13], [x + 92, y]], 'var(--cloth3)') + path(`M${x + 4} ${y + 6} L${x + 46} ${y + 28} L${x + 88} ${y + 6}`, 'none', 'style="stroke:var(--cloth3)" stroke-width="2"') + '</g>';
    s += '</g>';
  }
  s += '<g id="stacktop"><g class="w-bojagi">' + path('M58 0 C36-6 26-28 34-34 C48-32 56-18 58-6 C62-20 76-36 88-32 C90-20 76-4 58 0 Z', 'var(--cloth)') + el(58, -4, 10, 8, 'var(--cloth2)') + '</g></g>';
  s += `<g id="tag"><rect x="804" y="318" width="112" height="38" rx="5" style="fill:var(--card);stroke:var(--wood2)" stroke-width="3"/><text id="tagtext" x="860" y="343" text-anchor="middle" font-size="19" font-family="Hahmlet, 'Malgun Gothic', serif" font-weight="800" style="fill:var(--ink)"></text></g>`;
  return s + '</g>';
};

const narrowQuery = matchMedia('(max-width:760px)');
const frame = () => {
  const n = narrowQuery.matches;
  scene.setAttribute('viewBox', n ? '176 122 624 318' : '0 0 920 440');
  $('steamer').setAttribute('transform', n ? 'translate(178 90) scale(.68)' : '');
  ['wall', 'stack'].forEach(i => { $(i).style.visibility = n ? 'hidden' : ''; });
};
narrowQuery.addEventListener('change', () => { frame(); boxRender(); update(false); });

const CELL = 124, DEEP = 116, GAP = 8, WALL = 32, CX = 540;
let geo;
const layout = () => {
  const b = box(state.cells), cols = b.cols, rows = state.cells / cols;
  const k = state.cells === 6 ? 1.15 : state.cells === 4 ? 1.24 : 1.46;
  const W = cols * CELL + (cols + 1) * GAP, D = rows * DEEP + (rows + 1) * GAP;
  const cy = rows === 1 ? 350 : 316;
  const P = (x, y, z = 0) => {
    const m = k * (1 + y * .00055);
    return [CX + x * m, cy + y * .68 * m - z * k];
  };
  geo = { b, cols, rows, k, W, D, cy, P };
};

const boxBack = () => {
  const { W, D, P, k, cols, rows } = geo;
  const L = -W / 2, R = W / 2, B = -D / 2, F = D / 2;
  let s = '';
  const c = P(0, F);
  s += el(c[0] + 18, c[1] - 4, W * k * .58, 26, '#3a1e06', 'opacity=".42" filter="url(#soft)"');
  const C = (x, y, z) => P(x, y, z);
  s += '<g class="w-bojagi">';
  const mid = P(0, 0), half = W * k / 2;
  s += poly([[mid[0] - half - 40, mid[1] + 8], [mid[0] - 30, P(0, B)[1] - 30], [mid[0] + half + 36, mid[1] + 2], [mid[0] + 12, P(0, F)[1] + 36]], 'var(--cloth)', 'style="stroke:var(--cloth3)" stroke-width="7" stroke-linejoin="round"');
  s += path(`M${mid[0] - half - 40} ${mid[1] + 8} L${P(L, F)[0]} ${P(L, F)[1]} M${mid[0] + half + 36} ${mid[1] + 2} L${P(R, F)[0]} ${P(R, F)[1]}`, 'none', 'style="stroke:var(--cloth2)" stroke-width="3" stroke-linecap="round"');
  s += '</g>';
  s += poly([C(L, B, WALL), C(R, B, WALL), C(R, F, WALL), C(L, F, WALL)], '#f3ddb4');
  s += poly([C(L + 7, B + 7, WALL), C(R - 7, B + 7, WALL), C(R - 7, B + 7, 4), C(L + 7, B + 7, 4)], '#a98050');
  s += poly([C(L + 7, B + 7, 4), C(R - 7, B + 7, 4), C(R - 7, F - 7, 4), C(L + 7, F - 7, 4)], '#e8ca96');
  s += poly([C(L + 7, B + 7, WALL), C(L + 7, F - 7, WALL), C(L + 7, F - 7, 4), C(L + 7, B + 7, 4)], '#c49b66');
  s += poly([C(R - 7, B + 7, WALL), C(R - 7, F - 7, WALL), C(R - 7, F - 7, 4), C(R - 7, B + 7, 4)], '#b58a55');
  for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
    const x = L + GAP + q * (CELL + GAP), y = B + GAP + r * (DEEP + GAP);
    s += poly([C(x + 4, y + 4, 4), C(x + CELL - 4, y + 4, 4), C(x + CELL - 4, y + DEEP - 4, 4), C(x + 4, y + DEEP - 4, 4)], '#fbf0d8');
    s += poly([C(x + 4, y + 4, 4), C(x + CELL - 4, y + 4, 4), C(x + CELL - 4, y + 18, 4), C(x + 4, y + 18, 4)], '#8a6030', 'opacity=".2"');
  }
  const wallBar = (x1, y1, x2, y2) => poly([C(x1, y2, 20), C(x2, y2, 20), C(x2, y2, 4), C(x1, y2, 4)], '#c8a06a') + poly([C(x1, y1, 20), C(x2, y1, 20), C(x2, y2, 20), C(x1, y2, 20)], '#f6e3bd');
  for (let q = 1; q < cols; q++) {
    const x = L + q * (CELL + GAP);
    s += wallBar(x, B + 7, x + GAP, F - 7);
  }
  for (let r = 1; r < rows; r++) {
    const y = B + r * (DEEP + GAP);
    s += wallBar(L + 7, y, R - 7, y + GAP);
  }
  return s;
};

let shownName = S.name;
const boxFront = () => {
  const { W, D, P, k } = geo;
  const L = -W / 2, R = W / 2, F = D / 2, B = -D / 2;
  let s = '<g style="pointer-events:none">';
  s += poly([P(L, F, WALL), P(R, F, WALL), P(R, F, 0), P(L, F, 0)], '#d5ab70');
  s += poly([P(L, F, WALL), P(R, F, WALL), P(R, F, WALL - 6), P(L, F, WALL - 6)], '#f1d6a6');
  s += poly([P(L, F, 6), P(R, F, 6), P(R, F, 0), P(L, F, 0)], '#a87d46');
  s += poly([P(L, B, WALL), P(L + 7, B, WALL), P(L + 7, F, WALL), P(L, F, WALL)], '#f8e7c4');
  s += poly([P(R - 7, B, WALL), P(R, B, WALL), P(R, F, WALL), P(R - 7, F, WALL)], '#e4c38d');
  s += '<g class="w-band">';
  s += poly([P(L, F, WALL - 4), P(R, F, WALL - 4), P(R, F, 4), P(L, F, 4)], 'var(--band)');
  s += path(`M${P(L, F, WALL - 8)} L${P(R, F, WALL - 8)} M${P(L, F, 8)} L${P(R, F, 8)}`, 'none', 'style="stroke:var(--band2)" stroke-width="2"');
  const m = P(0, F, WALL / 2);
  const sw = Math.max(52, [...shownName].length * (narrowQuery.matches ? 23 : 17) + 20);
  s += `<rect x="${f(m[0] - sw / 2 + 2)}" y="${f(m[1] - 23)}" width="${sw}" height="52" rx="26" fill="#3a1e06" opacity=".25"/><rect x="${f(m[0] - sw / 2)}" y="${f(m[1] - 26)}" width="${sw}" height="52" rx="26" style="fill:var(--card);stroke:var(--band2)" stroke-width="3"/>`;
  s += `<text x="${f(m[0])}" y="${f(m[1] + 6)}" text-anchor="middle" font-size="16" font-family="Hahmlet, 'Malgun Gothic', serif" font-weight="800" style="fill:var(--ink)">${esc(shownName)}</text>`;
  s += '</g><g class="w-bojagi">';
  const cloth = 'style="stroke:var(--cloth3)" stroke-width="3" stroke-linejoin="round"';
  [[L, -1], [R, 1]].forEach(([x, d]) => {
    s += path(`M${P(x, B + 24, WALL)} Q${P(x + d * 6, 0, WALL + 8)} ${P(x + d * 2, F, WALL + 2)} L${P(x + d * 4, F, 0)} Q${P(x + d * 30, F - 30, 0)} ${P(x + d * 12, B + 40, 0)} Z`, 'var(--cloth)', cloth);
  });
  const l = P(L - 3, F, WALL + 1), r = P(R + 3, F, WALL + 1), lb = P(L - 1, F, -5), rb = P(R + 1, F, -5), q = P(0, F, WALL - 4), low = P(0, F, -10);
  s += path(`M${l} Q${q[0]} ${q[1] + 12} ${r} L${rb} Q${low[0]} ${low[1] + 8} ${lb} Z`, 'var(--cloth)', cloth);
  s += path(`M${l[0] + 4} ${l[1] + 6} Q${q[0] - 90} ${q[1] + 2} ${q[0]} ${q[1] + 9} Q${q[0] + 90} ${q[1] + 2} ${r[0] - 4} ${r[1] + 6}`, 'none', 'style="stroke:var(--cloth3)" stroke-width="9" stroke-linecap="round"');
  s += path(`M${lb[0] + 6} ${lb[1] - 6} Q${q[0] - 70} ${q[1] + 16} ${q[0]} ${q[1] + 12} Q${q[0] + 70} ${q[1] + 16} ${rb[0] - 6} ${rb[1] - 6}`, 'none', 'style="stroke:var(--cloth2)" stroke-width="2.5" stroke-linecap="round"');
  const x = q[0], y = q[1] + 6;
  s += el(x + 4, y + 10, 52, 13, '#3a1e06', 'opacity=".22"');
  [-1, 1].forEach(d => {
    s += path(`M${x} ${y} C${x + d * 26} ${y - 30} ${x + d * 72} ${y - 40} ${x + d * 88} ${y - 24} C${x + d * 80} ${y - 2} ${x + d * 36} ${y + 10} ${x} ${y + 6} Z`, 'var(--cloth)', 'style="stroke:var(--cloth2)" stroke-width="2.5" stroke-linejoin="round"');
    s += path(`M${x + d * 10} ${y - 2} Q${x + d * 40} ${y - 20} ${x + d * 72} ${y - 25}`, 'none', 'style="stroke:var(--cloth3)" stroke-width="5" stroke-linecap="round"');
    s += path(`M${x + d * 4} ${y + 6} C${x + d * 20} ${y + 16} ${x + d * 40} ${y + 20} ${x + d * 58} ${y + 34} L${x + d * 38} ${y + 40} C${x + d * 22} ${y + 26} ${x + d * 8} ${y + 20} ${x - d * 2} ${y + 10} Z`, 'var(--cloth)', 'style="stroke:var(--cloth2)" stroke-width="2.5" stroke-linejoin="round"');
  });
  s += el(x, y + 2, 17, 14, 'var(--cloth2)') + el(x - 4, y - 3, 9, 5, 'var(--cloth3)');
  return s + '</g></g>';
};

const cellPos = i => {
  const { cols, W, D, P, k } = geo;
  const x = -W / 2 + GAP + (i % cols) * (CELL + GAP) + CELL / 2;
  const y = -D / 2 + GAP + Math.floor(i / cols) * (DEEP + GAP) + DEEP / 2;
  const p = P(x, y, 14);
  return [p[0], p[1], k * (1 + y * .00055)];
};

const cellInner = (id, drop) => {
  if (!id) return el(0, 0, 40, 27, 'none', 'stroke="#8a6531" stroke-width="3" stroke-dasharray="7 7"') + path('M-11 0 H11 M0-8 V8', 'none', 'stroke="#8a6531" stroke-width="3.5" stroke-linecap="round"');
  return `<g class="${drop ? 'drop' : ''}">${art[id]}</g>`;
};

let shown = [];
const cellsRender = drop => {
  state.slots.forEach((id, i) => {
    const g = scene.querySelector(`[data-cell="${i}"]`);
    if (shown[i] === id && g.childNodes.length) return;
    g.querySelector('.in').innerHTML = cellInner(id, drop && id);
    if (id) {
      g.setAttribute('role', 'button');
      g.setAttribute('tabindex', '0');
      g.setAttribute('aria-label', `${i + 1}번 칸 ${info[id].name} 빼기`);
    } else {
      g.removeAttribute('role');
      g.removeAttribute('tabindex');
      g.setAttribute('aria-label', `${i + 1}번 칸 비어 있음`);
    }
    shown[i] = id;
  });
};

const boxRender = () => {
  layout();
  let s = boxBack();
  for (let i = 0; i < state.cells; i++) {
    const [x, y, m] = cellPos(i);
    s += `<g transform="translate(${f(x)} ${f(y)}) scale(${f(m * 100) / 100})"><g class="hit" data-cell="${i}">${el(0, -4, 56, 40, 'transparent', 'class="ring"')}<rect x="-58" y="-44" width="116" height="80" fill="transparent"/><g class="in"></g></g></g>`;
  }
  $('box').innerHTML = s + boxFront();
  shown = [];
  cellsRender(false);
};

scene.setAttribute('aria-label', '김이 오르는 나무 찜기와 답례떡 상자 그림. 상자에 담긴 떡을 누르면 빠집니다.');
scene.innerHTML = wall() + table() + steamer() + stack() + '<g id="box"></g>';

const filled = () => state.slots.filter(Boolean).length;
const countOf = id => state.slots.filter(x => x === id).length;

const say = t => { $('hint').textContent = t; };
const change = () => {
  touched = true;
  update(true);
};
const add = id => {
  const i = state.slots.indexOf(null);
  if (i < 0) {
    say('상자가 가득 찼습니다. 상자 속 떡을 눌러 빼거나 더 큰 상자를 고릅니다.');
    return;
  }
  say('');
  state.slots[i] = id;
  change();
};

$('picks').innerHTML = S.tteok.map(t => `<li data-id="${t.id}">
  <button type="button" class="pick" aria-pressed="false"><svg viewBox="-60 -46 120 80" aria-hidden="true">${art[t.id]}</svg><b>${esc(t.name)}</b><small>한 칸 ${won(t.price)}</small></button>
  <button type="button" class="more" aria-label="${t.name} 하나 더 담기">+ 하나 더</button>
  <span class="badge" hidden></span></li>`).join('');
$('picks').addEventListener('click', e => {
  const li = e.target.closest('li');
  if (!li) return;
  const id = li.dataset.id;
  if (e.target.closest('.more')) add(id);
  else if (e.target.closest('.pick')) {
    if (countOf(id)) {
      state.slots = state.slots.map(x => x === id ? null : x);
      say('');
      change();
    } else add(id);
  }
});

const removeCell = e => {
  const g = e.target.closest('[data-cell]');
  if (!g || !state.slots[g.dataset.cell]) return;
  state.slots[g.dataset.cell] = null;
  say('');
  change();
};
scene.addEventListener('click', removeCell);
scene.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && !e.ctrlKey && !e.altKey && !e.metaKey && e.target.closest?.('[data-cell]')) {
    e.preventDefault();
    removeCell(e);
  }
});

$('sizes').innerHTML = S.boxes.map(b => `<button type="button" data-v="${b.cells}">${b.cells}칸<small>+${won(b.price)}</small></button>`).join('');
const resize = n => {
  if (n < state.cells) state.slots = state.slots.filter(Boolean).slice(0, n);
  while (state.slots.length < n) state.slots.push(null);
  state.cells = n;
  boxRender();
};
$('sizes').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b || +b.dataset.v === state.cells) return;
  say('');
  resize(+b.dataset.v);
  change();
});
$('wraps').innerHTML = S.wraps.map(w => `<button type="button" data-v="${w.id}">${esc(w.name)}<small>${w.price ? '+' + won(w.price) : '추가 없음'}</small></button>`).join('');
$('wraps').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  state.wrap = b.dataset.v;
  change();
});

const range = $('range');
range.min = S.count.min;
range.max = S.count.max;
range.step = S.count.step;
const setCount = n => {
  state.count = Math.min(S.count.max, Math.max(S.count.min, n));
  change();
};
range.addEventListener('input', () => setCount(+range.value));
$('minus').addEventListener('click', () => setCount(state.count - S.count.step));
$('plus').addEventListener('click', () => setCount(state.count + S.count.step));

const price = (cells, slots, wrapId) => slots.reduce((a, id) => a + (id ? info[id].price : 0), 0) + box(cells).price + (S.wraps.find(w => w.id === wrapId) || S.wraps[0]).price;
const tally = slots => S.tteok.filter(t => slots.includes(t.id)).map(t => `${t.name} ${slots.filter(x => x === t.id).length}`).join(', ');
const leadDays = () => state.count <= S.lead.limit ? S.lead.near : S.lead.far;

const DAY = 86400000, week = ['일', '월', '화', '수', '목', '금', '토'];
const toDate = v => new Date(v + 'T12:00:00Z');
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const plusDays = (v, n) => new Date(toDate(v).getTime() + n * DAY).toISOString().slice(0, 10);
const nice = v => {
  const d = toDate(v);
  return `${d.getUTCMonth() + 1}월 ${d.getUTCDate()}일(${week[d.getUTCDay()]})`;
};
const dateState = () => {
  const v = state.date, now = today(), need = leadDays();
  if (!v || Number.isNaN(toDate(v).getTime())) return { kind: 'none' };
  if (v < now) return { kind: 'past' };
  if (!S.hours[week[toDate(v).getUTCDay()]]) return { kind: 'closed' };
  const last = plusDays(v, -need);
  if (last < now) return { kind: 'soon' };
  return { kind: 'ok', last };
};
const dateRender = () => {
  const need = leadDays(), d = dateState(), first = plusDays(today(), need);
  $('day').min = first;
  $('f-date').min = first;
  $('day').value = state.date;
  $('f-date').value = state.date;
  const say = $('daysay');
  say.className = d.kind === 'ok' || d.kind === 'none' ? '' : 'warn';
  say.textContent = d.kind === 'ok' ? `${nice(d.last)}까지 주문해 주세요. ${state.count}상자는 ${need}일 전 주문입니다.`
    : d.kind === 'past' ? '이미 지난 날짜입니다. 받으실 날을 다시 골라 주세요.'
    : d.kind === 'closed' ? '그날은 쉬는 날입니다. 다른 날을 골라 주세요.'
    : d.kind === 'soon' ? `${state.count}상자는 ${need}일 전까지 주문해야 합니다. 가장 빠른 날은 ${nice(first)}입니다. 급하시면 전화로 먼저 여쭤 주세요.`
    : `지금 ${state.count}상자를 주문하시면 ${nice(first)}부터 받으실 수 있습니다.`;
  const show = d.kind === 'ok' ? d.last : today();
  const t = toDate(show);
  $('cal-head').textContent = d.kind === 'ok' ? '주문 마감' : '오늘';
  $('cal-month').textContent = `${t.getUTCMonth() + 1}월`;
  $('cal-day').textContent = t.getUTCDate();
  $('cal-week').textContent = `${week[t.getUTCDay()]}요일`;
};

const summary = () => {
  const parts = [];
  if (boxTouched) {
    const left = state.cells - filled();
    parts.push(`${state.cells}칸 ${state.count}상자`, tally(state.slots) + (left ? ` (빈 칸 ${left})` : ''), (S.wraps.find(w => w.id === state.wrap) || S.wraps[0]).name, `합계 ${won(price(state.cells, state.slots, state.wrap) * state.count)}`);
  }
  if (state.date) parts.push(`받는 날 ${nice(state.date)}`);
  return parts.length ? `[떡 주문] ${parts.filter(Boolean).join(' / ')}` : '';
};
const syncText = () => {
  const ta = $('f-text');
  const rest = ta.value.replace(/^\[떡 주문\][^\n]*\n*/gm, '').replace(/^\n+/, '');
  const line = summary();
  ta.value = line && rest ? `${line}\n\n${rest}` : line || rest;
  save();
};
const savePlan = () => {
  if (!touched) return;
  try { sessionStorage.setItem(KEY_P, JSON.stringify({ cells: state.cells, slots: state.slots, wrap: state.wrap, count: state.count, theme: state.theme, date: state.date, boxTouched })); } catch {}
};

const update = sync => {
  cellsRender(sync);
  const wrap = S.wraps.find(w => w.id === state.wrap) || S.wraps[0];
  const one = price(state.cells, state.slots, wrap.id);
  const left = state.cells - filled();
  $('one').textContent = won(one);
  $('total').textContent = won(one * state.count);
  const notice = $('warn');
  notice.className = left ? 'warn' : '';
  notice.textContent = left ? `칸을 모두 채워 주세요. ${left}칸 비었습니다.` : `${leadDays()}일 전까지 주문해 주세요.`;
  $('count').textContent = state.count + '상자';
  range.value = state.count;
  range.setAttribute('aria-valuetext', state.count + '상자');
  $('minus').disabled = state.count <= S.count.min;
  $('plus').disabled = state.count >= S.count.max;
  document.querySelectorAll('#sizes button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === state.cells));
  document.querySelectorAll('#wraps button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === state.wrap));
  document.querySelectorAll('#picks li').forEach(li => {
    const n = countOf(li.dataset.id);
    li.classList.toggle('on', n > 0);
    li.querySelector('.pick').setAttribute('aria-pressed', n > 0);
    li.querySelector('.more').setAttribute('aria-disabled', !left);
    const badge = li.querySelector('.badge');
    badge.hidden = !n;
    badge.textContent = n;
  });
  scene.querySelectorAll('.w-band').forEach(g => { g.style.display = state.wrap === 'bojagi' ? 'none' : ''; });
  scene.querySelectorAll('.w-bojagi').forEach(g => { g.style.display = state.wrap === 'bojagi' ? '' : 'none'; });
  const layers = Math.min(7, 1 + Math.ceil(state.count / 30));
  scene.querySelectorAll('#stack .layer').forEach((g, i) => { g.style.display = i < layers ? '' : 'none'; });
  $('stacktop').setAttribute('transform', `translate(802 ${278 - (layers - 1) * 30 - 8})`);
  $('tagtext').textContent = state.count + '상자';

  $('f-box').value = `${state.cells}칸`;
  $('f-tteok').value = tally(state.slots) || '없음';
  $('f-wrap').value = wrap.name;
  $('f-count').value = `${state.count}상자`;
  $('f-won').value = won(one * state.count);
  $('slip-title').textContent = `${state.cells}칸 상자 ${state.count}개`;
  $('slip-list').textContent = `${tally(state.slots) || '아직 담은 떡이 없습니다'} · ${wrap.name}`;
  $('slip-total').textContent = won(one * state.count);
  dateRender();
  if (sync) syncText();
  savePlan();
};

const shelf = t => `<svg viewBox="-70 -52 140 96" aria-hidden="true"><ellipse cx="8" cy="30" rx="62" ry="12" fill="#3a1e06" opacity=".2"/><ellipse cx="0" cy="22" rx="62" ry="17" fill="#8d6337"/><ellipse cx="0" cy="18" rx="62" ry="17" fill="#d9ac72"/><ellipse cx="0" cy="18" rx="52" ry="13" fill="none" stroke="#b07f48" stroke-width="2"/><g transform="translate(0 -4)">${art[t.id]}</g></svg>`;
$('menu').innerHTML = S.tteok.map(t => `<li>${shelf(t)}<div class="m-text"><h3>${esc(t.name)}</h3><p>${esc(t.note)}</p><dl><div><dt>재료</dt><dd>${esc(t.stuff)}</dd></div><div><dt>알레르기</dt><dd class="allergy">${t.allergy.length ? t.allergy.map(a => `<span>${esc(a)}</span>`).join('') : '표시할 재료 없음'}</dd></div></dl></div><div class="m-buy"><strong>${won(t.price)}</strong><span>한 칸</span><button type="button" data-put="${t.id}" aria-label="${esc(t.name)} 상자에 담기">상자에 담기</button></div></li>`).join('');
$('menu').addEventListener('click', e => {
  const b = e.target.closest('[data-put]');
  if (!b) return;
  const id = b.dataset.put, name = info[id].name;
  let i = state.slots.indexOf(null), msg;
  if (i < 0) {
    i = state.cells - 1;
    const old = info[state.slots[i]].name;
    msg = old === name ? `상자가 가득 찼습니다. ${i + 1}번 칸은 이미 ${name}입니다.` : `상자가 가득 차서 ${i + 1}번 칸을 바꿨습니다: ${old} → ${name}.`;
  } else msg = `${i + 1}번 칸에 담았습니다: ${name}.`;
  state.slots[i] = id;
  boxTouched = true;
  change();
  $('put-say').textContent = `${msg} 지금 상자 하나는 ${won(price(state.cells, state.slots, state.wrap))}입니다.`;
  $('put-bar').hidden = false;
});

const uses = {
  baby: `<ellipse cx="216" cy="196" rx="150" ry="20" fill="#3a1e06" opacity=".25"/><path d="M96 150 L112 200 H128 L124 150 Z M304 150 L288 200 H272 L276 150 Z" fill="#6b3d1c"/><ellipse cx="200" cy="152" rx="150" ry="34" fill="#7c4a22"/><ellipse cx="200" cy="144" rx="150" ry="34" fill="#b9763b"/><ellipse cx="200" cy="144" rx="132" ry="27" fill="none" stroke="#e0a566" stroke-width="3"/><ellipse cx="172" cy="140" rx="74" ry="18" fill="#d9d2c2"/><path d="M106 78 V128 A66 17 0 0 0 238 128 V78 Z" fill="#efe7d4"/><path d="M190 90 V143 Q222 140 238 128 V78 Z" fill="#d6cab0"/><path d="M106 100 A66 17 0 0 0 238 100" fill="none" stroke="#c6b694" stroke-width="2"/><ellipse cx="172" cy="78" rx="66" ry="17" fill="#fffdf6"/><g fill="#a82a24"><circle cx="172" cy="74" r="6"/><circle cx="160" cy="80" r="6"/><circle cx="184" cy="80" r="6"/></g><path d="M194 74q14-10 22 0q-12 9-22 0z" fill="#6f8a34"/><g fill="none" stroke-width="5" stroke-linecap="round"><path d="M250 148C286 118 330 164 300 176S244 162 272 148" stroke="#c23b32"/><path d="M254 154C292 126 336 168 302 182S248 170 276 154" stroke="#e8b12c"/><path d="M258 160C296 136 340 172 306 186S256 178 282 162" stroke="#2f7d5b"/><path d="M262 144C300 112 344 150 320 168" stroke="#f7f3ea"/></g>`,
  wedding: `<ellipse cx="206" cy="194" rx="170" ry="18" fill="#3a1e06" opacity=".25"/><g transform="translate(40 66)"><path d="M10 50 Q4 96 16 122 Q76 140 138 122 Q150 96 144 50 Q76 30 10 50Z" fill="#b8303c"/><path d="M76 44 L144 50 Q150 96 138 122 Q108 132 76 131Z" fill="#000" opacity=".16"/><path d="M14 56 L76 108 L140 56" fill="none" stroke="#e0707a" stroke-width="4"/><path d="M76 40C52 2 14 6 24 24C34 40 58 40 76 46C94 40 122 36 130 18C136 0 98 4 76 40Z" fill="#d44650" stroke="#8d1f2a" stroke-width="3"/><ellipse cx="76" cy="42" rx="15" ry="12" fill="#8d1f2a"/></g><g transform="translate(214 74)"><path d="M10 46 Q4 90 16 114 Q70 130 126 114 Q138 90 132 46 Q70 28 10 46Z" fill="#2b5a86"/><path d="M70 40 L132 46 Q138 90 126 114 Q100 124 70 123Z" fill="#000" opacity=".18"/><path d="M14 52 L70 100 L128 52" fill="none" stroke="#6d9ac4" stroke-width="4"/><path d="M70 36C48 0 14 4 22 22C32 36 52 36 70 42C88 36 112 32 118 16C124 0 90 2 70 36Z" fill="#3d72a2" stroke="#183a5a" stroke-width="3"/><ellipse cx="70" cy="38" rx="14" ry="11" fill="#183a5a"/></g><g fill="#f3c24a"><circle cx="196" cy="42" r="6"/><circle cx="214" cy="28" r="4"/><circle cx="180" cy="24" r="4"/></g>`,
  company: `<ellipse cx="214" cy="194" rx="164" ry="18" fill="#3a1e06" opacity=".25"/>${[[62, 150], [66, 116], [60, 82], [196, 150], [192, 116]].map(([x, y]) => `<path d="M${x} ${y}h116v34h-116z" fill="#d9b179"/><path d="M${x + 116} ${y}l22-14v34l-22 14z" fill="#9e7440"/><path d="M${x} ${y}l22-14h116l-22 14z" fill="#f0d6a6"/><path d="M${x + 42} ${y}h28v34h-28z M${x + 42} ${y}l22-14h28l-22 14z" style="fill:var(--band)"/><path d="M${x + 46} ${y}v34 M${x + 66} ${y}v34" style="stroke:var(--band2)" stroke-width="2" fill="none"/>`).join('')}<g transform="rotate(-8 300 76)"><path d="M262 54h86v46h-86z" fill="#000" opacity=".18" transform="translate(6 6)"/><path d="M262 54h86v46h-86z" fill="#fffaf0"/><path d="M274 68h44 M274 80h62 M274 90h34" stroke="#6b5026" stroke-width="3" stroke-linecap="round"/></g>`,
  holiday: `<circle cx="306" cy="66" r="50" fill="#ffe9a6"/><circle cx="290" cy="56" r="10" fill="#f1d27c"/><circle cx="320" cy="84" r="7" fill="#f1d27c"/><ellipse cx="190" cy="194" rx="160" ry="18" fill="#3a1e06" opacity=".25"/><ellipse cx="180" cy="160" rx="150" ry="36" fill="#6b3d1c"/><ellipse cx="180" cy="150" rx="150" ry="36" fill="#a96a33"/><ellipse cx="180" cy="150" rx="128" ry="27" fill="#c88c4f"/><g stroke="#3f6b33" stroke-width="2.5" stroke-linecap="round">${Array.from({ length: 34 }, (_, i) => `<path d="M${70 + i * 6.6} ${142 + (i % 5) * 5}l${i % 2 ? 22 : -22} ${10 - (i % 3) * 5}"/>`).join('')}</g>${[[112, 132, '#8da652'], [170, 124, '#f3ecdc'], [230, 133, '#f29aab'], [140, 154, '#f3ecdc'], [204, 156, '#8da652']].map(([x, y, c]) => `<g transform="translate(${x} ${y})"><ellipse cx="4" cy="14" rx="32" ry="8" fill="#000" opacity=".22"/><path d="M-32 4C-28-16-8-22 8-19S32-6 33 4C20 16-20 20-32 4Z" fill="${c}"/><path d="M-30 3C-14-9 14-10 31 3" fill="none" stroke="#000" stroke-opacity=".2" stroke-width="4" stroke-linecap="round"/><path d="M-16-10q10-7 22-5" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></g>`).join('')}<path d="M10 30 Q70 40 118 76" stroke="#5a3a1c" stroke-width="7" fill="none" stroke-linecap="round"/><g stroke="#4c7a3b" stroke-width="2.5">${[[34, 33], [62, 42], [90, 56], [116, 74]].map(([x, y]) => `<path d="M${x} ${y}l-20 18M${x} ${y}l-6 26M${x} ${y}l10 25M${x} ${y}l22-14M${x} ${y}l26 0" fill="none"/>`).join('')}</g>`
};
const picture = (image, alt, svg) => image ? `<img src="${esc(image)}" alt="${esc(alt)}" data-fallback>` : svg;
const fallback = (root, list) => root.querySelectorAll('[data-fallback]').forEach(img => {
  const holder = img.parentElement, i = [...root.querySelectorAll('[data-fallback]')].indexOf(img);
  img.addEventListener('error', () => { holder.innerHTML = list[i] || ''; }, { once: true });
});
const useArt = u => `<svg viewBox="0 0 400 220" role="img" aria-label="${esc(u.name)} 떡 차림 그림">${uses[u.id] || uses.company}</svg>`;
$('uses').innerHTML = S.sets.map(u => {
  const cells = box(u.cells).cells, slots = fit(u.fill, cells), one = price(cells, slots, u.wrap);
  return `<article><div class="use-art">${picture(u.image, u.name, useArt(u))}</div><div class="use-body"><h3>${esc(u.name)}</h3><p>${esc(u.text)}</p><p class="use-spec">${cells}칸 · ${esc(tally(slots))} · ${esc((S.wraps.find(w => w.id === u.wrap) || S.wraps[0]).name)} · ${u.count}상자</p><div class="use-foot"><strong>${won(one * u.count)}</strong><button type="button" data-set="${u.id}" aria-label="${esc(u.name)} 묶음 담기">이 묶음 담기</button></div></div></article>`;
}).join('');
fallback($('uses'), S.sets.filter(u => u.image).map(useArt));
const goTo = id => $(id).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
$('uses').addEventListener('click', e => {
  const b = e.target.closest('[data-set]');
  if (!b) return;
  const u = S.sets.find(x => x.id === b.dataset.set);
  state.cells = box(u.cells).cells;
  state.slots = fit(u.fill, state.cells);
  state.wrap = S.wraps.some(w => w.id === u.wrap) ? u.wrap : S.wraps[0].id;
  state.count = Math.min(S.count.max, Math.max(S.count.min, u.count));
  boxTouched = true;
  setKind(u.kind);
  boxRender();
  change();
  say(`${u.name} 묶음을 담았습니다.`);
  goTo('top');
});

const keepArt = {
  today: `<ellipse cx="128" cy="140" rx="96" ry="14" fill="#3a1e06" opacity=".22"/><ellipse cx="120" cy="120" rx="96" ry="28" fill="#c9bfa8"/><ellipse cx="120" cy="114" rx="96" ry="28" fill="#fffdf6"/><ellipse cx="120" cy="114" rx="76" ry="20" fill="none" stroke="#7d9457" stroke-width="3"/>${[[82, 100], [126, 92], [158, 108], [112, 116]].map(([x, y]) => `<path d="M${x - 22} ${y - 6}v14l20 10 24-10v-14z" fill="#d6a043"/><path d="M${x - 22} ${y - 6}l22-10 22 10-20 10z" fill="#f1c768"/>`).join('')}<circle cx="206" cy="42" r="22" fill="#f3c24a"/><g stroke="#f3c24a" stroke-width="5" stroke-linecap="round"><path d="M206 8v-4M206 76v4M172 42h-4M240 42h4M182 18l-3-3M230 66l3 3M230 18l3-3M182 66l-3 3"/></g>`,
  next: `<ellipse cx="128" cy="150" rx="90" ry="12" fill="#3a1e06" opacity=".22"/><path d="M52 96h136v30q0 22-68 24q-68-2-68-24z" fill="#57534f"/><ellipse cx="120" cy="96" rx="68" ry="16" fill="#8b837a"/><path d="M58 70v24a62 14 0 0 0 124 0V70z" fill="#d9ac72"/><path d="M58 80a62 14 0 0 0 124 0" fill="none" stroke="#8d5f30" stroke-width="6"/><ellipse cx="120" cy="70" rx="62" ry="14" fill="#f3d9a8"/><ellipse cx="120" cy="71" rx="50" ry="10" fill="#fffdf6"/><g fill="none" stroke="#b9ad92" stroke-width="6" stroke-linecap="round"><path d="M92 54q-12-12 0-24t0-22"/><path d="M122 50q-12-12 0-24t0-22"/><path d="M152 54q-12-12 0-24t0-22"/></g>`,
  freeze: `<ellipse cx="128" cy="150" rx="100" ry="12" fill="#3a1e06" opacity=".22"/><path d="M34 70h172l-12 72q-2 8-10 8H56q-8 0-10-8z" fill="#cfe3e6"/><path d="M28 58h184v14H28z" fill="#8db4bb"/>${[60, 106, 152].map(x => `<rect x="${x}" y="88" width="38" height="44" rx="10" fill="#fffdf6" stroke="#8db4bb" stroke-width="3"/><path d="M${x + 6} 94l26 30M${x + 30} 94l-10 10" stroke="#b9d3d8" stroke-width="3" stroke-linecap="round"/>`).join('')}<g stroke="#4f8792" stroke-width="4" stroke-linecap="round"><path d="M212 14v36M196 23l32 18M228 23l-32 18"/></g>`
};
const keepSvg = k => `<svg viewBox="0 0 256 168" aria-hidden="true">${keepArt[k.id] || keepArt.today}</svg>`;
$('keeps').innerHTML = S.keep.map(k => `<li><div class="keep-art">${picture(k.image, k.title, keepSvg(k))}</div><p class="when">${esc(k.when)}</p><h3>${esc(k.title)}</h3><p>${esc(k.text)}</p></li>`).join('');
fallback($('keeps'), S.keep.filter(k => k.image).map(keepSvg));

const leadSay = () => { document.querySelector('#order li:nth-child(2)').innerHTML = `<b>받으실 날을 고릅니다.</b> ${S.lead.limit}개까지는 ${S.lead.near}일 전, 그보다 많으면 ${S.lead.far}일 전까지 주문합니다.`; };
leadSay();

const bowl = '<path d="M14 62q4 34 46 34t46-34z" fill="#c9905a"/><ellipse cx="60" cy="62" rx="46" ry="13" fill="#8d5f30"/>';
const steps = {
  soak: `${bowl}<ellipse cx="60" cy="63" rx="39" ry="9" fill="#b9d8dc"/><g fill="#fffdf6">${Array.from({ length: 22 }, (_, i) => `<ellipse cx="${30 + (i * 13) % 62}" cy="${59 + (i * 7) % 9}" rx="4" ry="2"/>`).join('')}</g><path d="M80 14a20 20 0 1 0 22 28a24 24 0 0 1-22-28z" fill="#f3d46a"/>`,
  mill: `<path d="M24 58h72l-10 40H34z" fill="#8b837a"/><ellipse cx="60" cy="58" rx="36" ry="11" fill="#57534f"/><path d="M36 58q24-24 48 0q-24 10-48 0z" fill="#fffdf6"/><path d="M62 52L100 8" stroke="#c9905a" stroke-width="12" stroke-linecap="round"/><ellipse cx="62" cy="52" rx="10" ry="8" fill="#d9ac72"/>`,
  sift: `<ellipse cx="60" cy="38" rx="44" ry="14" fill="#d9ac72"/><path d="M16 38v16a44 14 0 0 0 88 0V38" fill="#b98650"/><ellipse cx="60" cy="38" rx="35" ry="9" fill="#fffdf6"/><g fill="#fffdf6">${Array.from({ length: 26 }, (_, i) => `<circle cx="${36 + (i * 17) % 50}" cy="${70 + (i * 11) % 24}" r="${1.5 + i % 2}"/>`).join('')}</g>`,
  steam: `<path d="M22 58v30q0 10 38 10t38-10V58z" fill="#d9ac72"/><path d="M22 72q38 16 76 0" fill="none" stroke="#8d5f30" stroke-width="6"/><ellipse cx="60" cy="58" rx="38" ry="11" fill="#fffdf6" stroke="#b98650" stroke-width="4"/><g fill="none" stroke="#fffdf6" stroke-width="6" stroke-linecap="round"><path d="M40 42q-10-10 0-18t0-18"/><path d="M62 40q-10-10 0-18t0-18"/><path d="M84 42q-10-10 0-18t0-18"/></g>`,
  shape: `<path d="M10 70h88l14 24H24z" fill="#c9905a"/><path d="M24 60h24v18H24zM52 60h24v18H52z" fill="#fffdf6"/><path d="M24 60l6-8h24l-6 8zM52 60l6-8h24l-6 8z" fill="#efe7d4"/><path d="M70 52l34-30q8 4 6 12L82 62z" fill="#d7d9da"/><path d="M104 22l10-10q8 2 8 10l-12 12z" fill="#6b3d1c"/><circle cx="92" cy="80" r="11" fill="#8da652"/>`,
  pack: `<path d="M18 46h72v48H18z" fill="#d9b179"/><path d="M90 46l18-14v48l-18 14z" fill="#9e7440"/><path d="M18 46l18-14h72L90 46z" fill="#f0d6a6"/><path d="M42 46h22v48H42zM42 46l18-14h22L64 46z" fill="#d0647a"/><path d="M62 32C48 12 32 18 42 28q8 8 20 6q14 4 22-6q8-14-22 4z" fill="#e58c9c"/><circle cx="62" cy="32" r="7" fill="#a94459"/>`
};
$('steps').innerHTML = S.dawn.map((d, i) => `<li style="--i:${i}"><svg viewBox="0 0 124 104" aria-hidden="true"><ellipse cx="64" cy="98" rx="48" ry="5" fill="#000" opacity=".3"/>${steps[d.id] || steps.pack}</svg><div><p class="time">${esc(d.time)}</p><h3>${esc(d.name)}</h3><p>${esc(d.text)}</p></div></li>`).join('');

const makerSvg = `<svg viewBox="0 0 260 280" role="img" aria-label="머릿수건을 두르고 시루를 든 떡 짓는 사람 그림"><ellipse cx="134" cy="264" rx="110" ry="12" fill="#3a1e06" opacity=".22"/><path d="M46 262q4-112 84-112t84 112z" style="fill:var(--acc)"/><path d="M92 168h76l14 94H78z" fill="#fff8e6"/><path d="M106 168q24 26 48 0z" fill="#e4b89e"/><ellipse cx="130" cy="100" rx="44" ry="50" fill="#f2ceb0"/><path d="M84 92q-4-56 46-56t46 56q-20-26-46-26t-46 26z" fill="#2f241d"/><path d="M80 78q0-50 50-50t50 50q-48-24-100 0z" fill="#fffdf6"/><path d="M178 70l22 14-18 8z" fill="#e9dfc6"/><path d="M106 104q7-6 14 0M140 104q7-6 14 0M118 126q12 10 24 0" fill="none" stroke="#4a2f20" stroke-width="3.5" stroke-linecap="round"/><g><path d="M70 204v28q0 20 60 20t60-20v-28z" fill="#d9ac72"/><path d="M70 220q60 22 120 0" fill="none" stroke="#8d5f30" stroke-width="7"/><ellipse cx="130" cy="204" rx="60" ry="14" fill="#f3d9a8"/><ellipse cx="130" cy="204" rx="48" ry="9" fill="#fffdf6"/></g><ellipse cx="68" cy="222" rx="15" ry="12" fill="#f2ceb0"/><ellipse cx="192" cy="222" rx="15" ry="12" fill="#f2ceb0"/></svg>`;
$('maker-art').innerHTML = picture(S.maker.image, S.maker.name, makerSvg);
fallback($('maker-art'), [makerSvg]);
$('maker-name').textContent = S.maker.name;
$('maker-role').textContent = S.maker.role;
$('maker-bio').textContent = S.maker.bio;

const long = [...S.name].length > 6;
$('front').innerHTML = `<svg viewBox="0 0 640 440" role="img" aria-label="기와 처마 아래 나무 창이 있는 떡 가게 앞모습"><ellipse cx="320" cy="424" rx="300" ry="12" fill="#3a1e06" opacity=".22"/><rect x="70" y="110" width="500" height="306" fill="#f3e3bd"/><rect x="520" y="110" width="50" height="306" fill="#000" opacity=".12"/><path d="M30 112Q90 92 120 40H520Q550 92 610 112L600 130H40Z" fill="#3f3a36"/><g stroke="#6a625b" stroke-width="7">${Array.from({ length: 17 }, (_, i) => `<path d="M${136 + i * 23} 42L${72 + i * 31} 122" fill="none"/>`).join('')}</g><rect x="116" y="30" width="408" height="16" rx="8" fill="#2c2825"/><rect x="40" y="126" width="560" height="12" fill="#7c4f28"/><rect x="180" y="148" width="280" height="64" rx="6" fill="#7c4f28"/><rect x="190" y="156" width="260" height="48" rx="3" fill="#fff8e6"/><text x="320" y="192" text-anchor="middle" font-size="34" font-weight="800" font-family="Hahmlet, 'Malgun Gothic', serif" fill="#3b2208"${long ? ' textLength="236" lengthAdjust="spacingAndGlyphs"' : ''}>${esc(S.name)}</text><g fill="#7c4f28"><rect x="96" y="232" width="250" height="140"/></g><rect x="108" y="244" width="226" height="116" fill="#fbe9b4"/><path d="M108 318h226v42H108z" fill="#e8c67f"/><g stroke="#7c4f28" stroke-width="6"><path d="M164 244v74M221 244v74M278 244v74M108 280h226" fill="none"/></g>${[142, 221, 300].map(x => `<path d="M${x - 30} 330v18q30 12 60 0v-18z" fill="#c9905a"/><ellipse cx="${x}" cy="330" rx="30" ry="9" fill="#fffdf6" stroke="#8d5f30" stroke-width="3"/>`).join('')}<rect x="384" y="232" width="152" height="184" fill="#7c4f28"/><rect x="396" y="244" width="62" height="172" fill="#b57c46"/><rect x="462" y="244" width="62" height="172" fill="#a56d3a"/><path d="M396 250h128v66q-16 12-32 0q-16 12-32 0q-16 12-32 0q-16 12-32 0z" style="fill:var(--cloth)"/><path d="M428 250v66M460 250v70M492 250v66" stroke="#000" stroke-opacity=".18" stroke-width="3"/><circle cx="450" cy="350" r="5" fill="#f3c24a"/><rect x="50" y="416" width="540" height="10" fill="#8b837a"/></svg>`;

const form = $('form'), KEY = 'tteok-ask', KEY_P = 'tteok-plan', kinds = ['답례떡 주문', '잔치떡 주문', '날짜 상담', '그 밖의 문의'], result = $('result');
$('kinds').innerHTML = kinds.map((k, i) => `<label class="chip"><input type="radio" id="k-${i}" name="종류" value="${k}"${i ? '' : ' checked'}>${k}</label>`).join('');
const read = () => Object.fromEntries(new FormData(form));
const setKind = v => form.querySelectorAll('[type=radio]').forEach(r => { r.checked = r.value === v; });
const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(read())); } catch {} };
let boxTouched = false;

const theme = id => {
  state.theme = (S.themes.find(t => t.id === id) || S.themes[0]).id;
  document.body.dataset.d = state.theme;
  document.querySelectorAll('#dots button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === state.theme));
  savePlan();
};
window.paintShop = theme;
new MutationObserver(() => { shownName = document.querySelector('.logo').textContent.trim() || S.name; document.querySelector('.logo').classList.toggle('long', [...shownName].length > 6); boxRender(); update(false); }).observe(document.querySelector('.logo'), { characterData: true, childList: true, subtree: true });
$('dots').innerHTML = S.themes.map(t => `<button type="button" data-t="${t.id}" aria-label="${esc(t.name)} 색"><span></span></button>`).join('');
$('dots').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) theme(b.dataset.t);
});
['sizes', 'wraps', 'picks', 'scene'].forEach(id => $(id).addEventListener('click', e => {
  if (e.target.closest('button,[data-cell]')) boxTouched = true;
}, true));
['minus', 'plus'].forEach(id => $(id).addEventListener('click', () => { boxTouched = true; }, true));
range.addEventListener('input', () => { boxTouched = true; }, true);
scene.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('[data-cell]')) boxTouched = true;
}, true);

['day', 'f-date'].forEach(id => $(id).addEventListener('change', e => {
  state.date = e.target.value;
  change();
}));

$('go').addEventListener('click', () => {
  if (filled() < state.cells) {
    say('칸을 모두 채워 주세요.');
    return;
  }
  say('');
  touched = true;
  boxTouched = true;
  if (kinds.slice(2).includes(read().종류)) setKind(kinds[0]);
  syncText();
  savePlan();
  goTo('ask');
  $('f-name').focus({ preventScroll: true });
});

document.title=S.name;
if ([...S.name].length > 6) document.querySelector('.logo').classList.add('long');
document.querySelectorAll('[data-shop]').forEach(e=>e.textContent=S[e.dataset.shop]);
$('tel').textContent=S.phone;$('tel').href='tel:'+S.phone.replace(/[^\d+]/g,'');

try {
  const old = JSON.parse(sessionStorage.getItem(KEY) || 'null');
  if (old) for (const [k, v] of Object.entries(old)) k === '종류' ? setKind(v) : form.elements[k] && (form.elements[k].value = v);
} catch {}
try {
  const p = JSON.parse(sessionStorage.getItem(KEY_P) || 'null');
  if (p) {
    touched = true;
    boxTouched = !!p.boxTouched;
    state.cells = box(p.cells).cells;
    state.slots = Array.from({ length: state.cells }, (_, i) => info[p.slots?.[i]] ? p.slots[i] : null);
    if (S.wraps.some(w => w.id === p.wrap)) state.wrap = p.wrap;
    state.count = Math.min(S.count.max, Math.max(S.count.min, +p.count || S.count.start));
    if (S.themes.some(t => t.id === p.theme)) state.theme = p.theme;
    state.date = p.date || '';
  }
} catch {}

theme(state.theme);
boxRender();
update(false);
frame();

const nav=$('nav'),more=$('more'),menu=on=>{nav.classList.toggle('on',on);more.setAttribute('aria-expanded',on);more.textContent=on?'닫기':'메뉴'};
more.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){menu(false);more.focus()}});

const status=(day,time)=>{const h=S.hours[day];if(!h)return '오늘은 쉽니다';if(time<h[0])return `오늘 ${h[0]}에 엽니다`;return time<h[1]?`지금 영업 중, ${h[1]}까지`:'오늘 영업을 마쳤습니다'};
const clock=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
$('open').textContent=status(p.weekday,p.hour+':'+p.minute);
$('hours').innerHTML=Object.entries(S.hours).map(([d,h])=>`<tr${d===p.weekday?' class="today"':''}><th scope="row">${d}요일${d===p.weekday?' (오늘)':''}</th><td>${h?h.join(' – '):'휴무'}</td></tr>`).join('')};
clock();setInterval(clock,60000);

form.addEventListener('input',()=>{result.textContent='';save()});
document.querySelectorAll('[data-kind]').forEach(a=>a.addEventListener('click',()=>{setKind(a.dataset.kind);save()}));
form.addEventListener('submit',async e=>{e.preventDefault();const v=read(),send=$('send');
if(!S.formUrl){result.textContent='견본 화면이라 문의를 실제로 보내지 않았습니다.';return}
send.disabled=true;result.textContent='보내는 중입니다.';
try{const r=await fetch(S.formUrl,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)}),j=await r.json().catch(()=>({}));
if(!r.ok||String(j.success)==='false')throw 0;form.reset();try{sessionStorage.removeItem(KEY)}catch{}result.textContent='문의를 보냈습니다. 확인하고 연락드리겠습니다.'}
catch{result.textContent=`문의를 보내지 못했습니다. ${S.phone}로 전화해 주세요.`}
send.disabled=false});
}
