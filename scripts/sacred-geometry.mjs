// Generates the JURIS sacred-geometry SVG assets from exact compass-and-ruler coordinates.
// Geometric reference: classical sacred geometry as taught by compass-and-ruler construction
// (Da Vinci School, https://davincischool.net, used as a guide alongside classical sources):
//   - one central point; construction rays radiating from it at exact 30/60/72-degree divisions
//   - Vitruvian circle-in-square balance (square, inscribed circle, inscribed square, inscribed circle...)
//   - Vesica Piscis, Seed of Life (7 circles), Flower of Life (19 circles)
//   - pentagon / golden ratio (phi) proportion, harmonic phi-scaled rings (fractal self-similarity)
//   - Platonic-solid symmetries: tetrahedron/octahedron (3, 6-fold), cube (4-fold),
//     dodecahedron/icosahedron (5-fold pentagon)
// Every coordinate below is computed from these constructions; nothing is placed by eye.
// Run: node scripts/sacred-geometry.mjs
import fs from 'node:fs';

const PHI = (1 + Math.sqrt(5)) / 2;
const TAU = Math.PI * 2;
const f = (n) => Number(n.toFixed(4)).toString();
const pt = (cx, cy, rad, a) => [cx + rad * Math.cos(a), cy + rad * Math.sin(a)];
const circ = ([x, y], r, extra = '') => '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '"' + extra + '/>';
const poly = (pts, extra = '') => '<polygon points="' + pts.map(([x, y]) => f(x) + ',' + f(y)).join(' ') + '"' + extra + '/>';
const line = ([x1, y1], [x2, y2], extra = '') => '<line x1="' + f(x1) + '" y1="' + f(y1) + '" x2="' + f(x2) + '" y2="' + f(y2) + '"' + extra + '/>';

// Stroke weights in golden-ratio proportion: base, base/phi, base/phi^2
const strokes = (base) => ({ s1: base, s2: base / PHI, s3: base / (PHI * PHI) });

// Seed of Life: centre circle + 6 circles of equal radius r centred on the centre circle, every 60 degrees.
function seedOfLife(cx, cy, r) {
  const circles = [[cx, cy]];
  for (let k = 0; k < 6; k++) circles.push(pt(cx, cy, r, (k * TAU) / 6));
  return circles;
}
// Flower of Life (19 circles): Seed of Life + second ring
// (6 centres at distance r*sqrt(3) offset by 30 degrees, 6 centres at distance 2r).
function flowerOfLife(cx, cy, r) {
  const circles = seedOfLife(cx, cy, r);
  for (let k = 0; k < 6; k++) {
    circles.push(pt(cx, cy, r * Math.sqrt(3), (k * TAU) / 6 + Math.PI / 6));
    circles.push(pt(cx, cy, 2 * r, (k * TAU) / 6));
  }
  return circles;
}
// Regular n-gon inscribed in a circle of radius R, first vertex pointing up.
function ngon(cx, cy, R, n, rot = -Math.PI / 2) {
  return Array.from({ length: n }, (_, k) => pt(cx, cy, R, rot + (k * TAU) / n));
}
// Compass construction rays from the centre to the circle, every (360/n) degrees.
function rays(cx, cy, R, n, sw, rot = 0) {
  const out = [];
  for (let k = 0; k < n; k++) out.push(line([cx, cy], pt(cx, cy, R, rot + (k * TAU) / n), ' stroke-width="' + f(sw) + '"'));
  return out.join('\n    ');
}

export function emblem({ size = 240, bg = '#0A2240', gold = '#B08D57', ivory = '#F8F7F4', label = 'JURIS emblem' } = {}) {
  const c = size / 2;
  const m = size / (PHI ** 6 * 2);       // margin = size / (2 * phi^6): a phi-derived inset
  const R = c - m;                       // Vitruvian circle inscribed in the outer square
  const r = R / 2;                       // Seed of Life radius; outer extent 2r = R touches the Vitruvian circle
  const sq1 = R / Math.SQRT2;            // square inscribed in the circle
  const R1 = sq1;                        // circle inscribed in that square = R / sqrt(2)
  const { s1, s2, s3 } = strokes(size / 160);

  const seed = seedOfLife(c, c, r).map((p, i) => circ(p, r, ' stroke-width="' + f(i === 0 ? s1 : s2) + '"')).join('\n    ');
  // Hexagon joining the six Seed-of-Life centres; its side equals r.
  const hex = ngon(c, c, r, 6, 0);
  // Pentagon inscribed in the Vitruvian circle (5-fold symmetry of dodecahedron / icosahedron; diagonals/side = phi)
  const pent = ngon(c, c, R, 5);
  // Harmonic phi rings: R/phi, R/phi^2, R/phi^3 (self-similar scaling)
  const phiRings = [1, 2, 3].map((k) => circ([c, c], R / PHI ** k, ' stroke-width="' + f(s3) + '"')).join('\n    ');
  // Vesica Piscis between the centre circle and the right-hand Seed circle
  const vx = c + r / 2;
  const vy1 = c - (r * Math.sqrt(3)) / 2;
  const vy2 = c + (r * Math.sqrt(3)) / 2;

  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="' + label + '">' +
    (bg ? '\n  <rect width="' + size + '" height="' + size + '" fill="' + bg + '"/>' : '') +
    '\n  <g fill="none" stroke="' + gold + '">' +
    '\n    <!-- Vitruvian square -->' +
    '\n    <rect x="' + f(m) + '" y="' + f(m) + '" width="' + f(2 * R) + '" height="' + f(2 * R) + '" stroke-width="' + f(s1) + '"/>' +
    '\n    <!-- Circle inscribed in the square -->' +
    '\n    <circle cx="' + f(c) + '" cy="' + f(c) + '" r="' + f(R) + '" stroke-width="' + f(s1) + '"/>' +
    '\n    <!-- Square inscribed in the circle -->' +
    '\n    <rect x="' + f(c - sq1) + '" y="' + f(c - sq1) + '" width="' + f(2 * sq1) + '" height="' + f(2 * sq1) + '" stroke-width="' + f(s3) + '"/>' +
    '\n    <!-- Circle inscribed in the inner square -->' +
    '\n    <circle cx="' + f(c) + '" cy="' + f(c) + '" r="' + f(R1) + '" stroke-width="' + f(s3) + '"/>' +
    '\n    <!-- Compass construction rays from the centre, every 30 degrees -->' +
    '\n    ' + rays(c, c, R, 12, s3, 0) +
    '\n    <!-- Five-fold Platonic symmetry (golden-ratio polygon) -->' +
    '\n    ' + poly(pent, ' stroke-width="' + f(s3) + '"') +
    '\n    <!-- Harmonic golden-ratio rings -->' +
    '\n    ' + phiRings +
    '\n    <!-- Seed of Life: 7 circles of radius r = R/2 -->' +
    '\n    ' + seed +
    '\n    <!-- Hexagon through the six Seed-of-Life centres -->' +
    '\n    ' + poly(hex, ' stroke-width="' + f(s3) + '"') +
    '\n    <!-- Vesica Piscis -->' +
    '\n    <path d="M' + f(vx) + ' ' + f(vy1) + ' A' + f(r) + ' ' + f(r) + ' 0 0 0 ' + f(vx) + ' ' + f(vy2) + ' A' + f(r) + ' ' + f(r) + ' 0 0 0 ' + f(vx) + ' ' + f(vy1) + ' Z" stroke-width="' + f(s3) + '"/>' +
    '\n  </g>' +
    '\n</svg>\n';
}

export function watermark({ size = 720, gold = '#B08D57' } = {}) {
  const c = size / 2;
  const R = c - size / (PHI ** 6 * 2);
  const r = R / 3; // Flower of Life outer extent = 3r = R
  const { s2, s3 } = strokes(size / 480);
  const flower = flowerOfLife(c, c, r).map((p) => circ(p, r, ' stroke-width="' + f(s2) + '"')).join('\n    ');
  const sq = R / Math.SQRT2;
  const pent = ngon(c, c, R, 5);
  // Pentagram: diagonals of the pentagon (each divided by its intersections in the golden ratio)
  const star = [0, 2, 4, 1, 3].map((i) => pent[i]);
  const phiRings = [1, 2, 3, 4].map((k) => circ([c, c], R / PHI ** k, ' stroke-width="' + f(s3) + '"')).join('\n    ');
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + size + ' ' + size + '" aria-hidden="true" focusable="false">' +
    '\n  <g fill="none" stroke="' + gold + '">' +
    '\n    <rect x="' + f(c - R) + '" y="' + f(c - R) + '" width="' + f(2 * R) + '" height="' + f(2 * R) + '" stroke-width="' + f(s2) + '"/>' +
    '\n    <circle cx="' + f(c) + '" cy="' + f(c) + '" r="' + f(R) + '" stroke-width="' + f(s2) + '"/>' +
    '\n    <rect x="' + f(c - sq) + '" y="' + f(c - sq) + '" width="' + f(2 * sq) + '" height="' + f(2 * sq) + '" stroke-width="' + f(s3) + '"/>' +
    '\n    ' + rays(c, c, R, 12, s3, 0) +
    '\n    ' + flower +
    '\n    ' + poly(pent, ' stroke-width="' + f(s3) + '"') +
    '\n    ' + poly(star, ' stroke-width="' + f(s3) + '"') +
    '\n    ' + phiRings +
    '\n  </g>\n</svg>\n';
}

export function divider({ w = 480, h = 48, gold = '#B08D57' } = {}) {
  // Central Seed-of-Life rosette is not needed: a Vesica Piscis flanked by its two generating circles,
  // with hairlines ending on compass points. Two circles of radius r, centres r apart; lens height r*sqrt(3).
  const cx = w / 2, cy = h / 2;
  const sw = 1;
  const r = h / 2 - sw * PHI; // circles fit inside the divider height with a phi-weighted stroke margin
  const a = cx - r / 2, b = cx + r / 2;
  const top = cy - (r * Math.sqrt(3)) / 2, bot = cy + (r * Math.sqrt(3)) / 2;
  const { s1, s2, s3 } = strokes(sw);
  // Hairlines stop where they meet the outer edge of the generating circles: distance r/2 + r = 3r/2 from centre.
  const stop = (3 * r) / 2;
  // End markers: small circles of radius r / phi^4 (phi-scaled)
  const dot = r / PHI ** 4;
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true" focusable="false">' +
    '\n  <g fill="none" stroke="' + gold + '">' +
    '\n    <line x1="0" y1="' + f(cy) + '" x2="' + f(cx - stop) + '" y2="' + f(cy) + '" stroke-width="' + f(s3) + '"/>' +
    '\n    <line x1="' + f(cx + stop) + '" y1="' + f(cy) + '" x2="' + f(w) + '" y2="' + f(cy) + '" stroke-width="' + f(s3) + '"/>' +
    '\n    <circle cx="' + f(a) + '" cy="' + f(cy) + '" r="' + f(r) + '" stroke-width="' + f(s2) + '"/>' +
    '\n    <circle cx="' + f(b) + '" cy="' + f(cy) + '" r="' + f(r) + '" stroke-width="' + f(s2) + '"/>' +
    '\n    <path d="M' + f(cx) + ' ' + f(top) + ' A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(cx) + ' ' + f(bot) + ' A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(cx) + ' ' + f(top) + ' Z" stroke-width="' + f(s1) + '"/>' +
    '\n    <circle cx="' + f(cx - stop) + '" cy="' + f(cy) + '" r="' + f(dot) + '" fill="' + gold + '" stroke="none"/>' +
    '\n    <circle cx="' + f(cx + stop) + '" cy="' + f(cy) + '" r="' + f(dot) + '" fill="' + gold + '" stroke="none"/>' +
    '\n  </g>\n</svg>\n';
}


export function archiveSeal({ size = 240, gold = '#B08D57', navy = '#0A2240', label = 'JURIS Sacred Geometry Seal' } = {}) {
  const c = size / 2;
  const m = size / (PHI ** 6 * 2);
  const R = c - m;
  const { s1, s2, s3 } = strokes(size / 150);
  const outerPent = ngon(c, c, R, 5, -Math.PI / 2);
  // Pentagram diagonals divide each other in exact golden ratio phi = 1.6180339887...
  const star = [0, 2, 4, 1, 3].map((i) => outerPent[i]);
  // Inner inverted pentagon at the exact pentagram intersections: R / phi^2
  const innerPent = ngon(c, c, R / (PHI * PHI), 5, Math.PI / 2);
  // Harmonic phi-scaled concentric circles
  const phiRings = [1, 2, 3].map((k) => circ([c, c], R / PHI ** k, ' stroke-width="' + f(s3) + '"')).join('\n    ');
  // Five golden-ratio vertex nodes (72-degree intervals)
  const dotR = R / PHI ** 6;
  const dots = outerPent.map((p) => circ(p, dotR, ' fill="' + gold + '" stroke="' + navy + '" stroke-width="' + f(s3) + '"')).join('\n    ');
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="' + label + '">' +
    '\n  <g fill="none" stroke="' + gold + '">' +
    '\n    <!-- Outer circumcircle -->' +
    '\n    <circle cx="' + f(c) + '" cy="' + f(c) + '" r="' + f(R) + '" stroke-width="' + f(s2) + '"/>' +
    '\n    <!-- 5-fold compass construction rays every 72 degrees -->' +
    '\n    ' + rays(c, c, R, 5, s3, -Math.PI / 2) +
    '\n    <!-- Harmonic golden-ratio rings (R/phi, R/phi^2, R/phi^3) -->' +
    '\n    ' + phiRings +
    '\n    <!-- Outer five-fold golden-ratio polygon (5 vertices at 72-degree intervals, -90 deg apex) -->' +
    '\n    ' + poly(outerPent, ' stroke-width="' + f(s1) + '"') +
    '\n    <!-- Inscribed golden-ratio pentagram -->' +
    '\n    ' + poly(star, ' stroke-width="' + f(s2) + '"') +
    '\n    <!-- Inner inverted five-fold polygon at R/phi^2 -->' +
    '\n    ' + poly(innerPent, ' stroke-width="' + f(s2) + '"') +
    '\n    <!-- Five golden-ratio vertex nodes -->' +
    '\n    ' + dots +
    '\n  </g>' +
    '\n</svg>\n';
}

const out = new URL('../public/assets/', import.meta.url);
fs.writeFileSync(new URL('juris-emblem.svg', out), emblem({ size: 240 }));
fs.writeFileSync(new URL('juris-flower-watermark.svg', out), watermark({ size: 720 }));
fs.writeFileSync(new URL('juris-divider.svg', out), divider({}));
fs.writeFileSync(new URL('juris-archive-seal.svg', out), archiveSeal({ size: 240 }));
fs.writeFileSync(new URL('../favicon.svg', out), emblem({ size: 64, label: 'JURIS' }));
console.log('wrote emblem, watermark, divider, favicon');
