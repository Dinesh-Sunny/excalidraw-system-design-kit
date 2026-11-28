// Core helpers: themes, primitives, icons, component card builder.
export const T = {
  client: { fill: "#a5d8ff", stroke: "#1971c2" },
  edge: { fill: "#99e9f2", stroke: "#0c8599" },
  svc: { fill: "#d0bfff", stroke: "#6741d9" },
  data: { fill: "#b2f2bb", stroke: "#2f9e44" },
  cache: { fill: "#ffc9c9", stroke: "#e03131" },
  msg: { fill: "#ffec99", stroke: "#e67700" },
  ai: { fill: "#fcc2d7", stroke: "#c2255c" },
  ops: { fill: "#e9ecef", stroke: "#495057" },
  ext: { fill: "#ffd8a8", stroke: "#d9480f" },
  agent: { fill: "#eebefa", stroke: "#9c36b5" },
  rag: { fill: "#d8f5a2", stroke: "#5c940d" },
  llmops: { fill: "#bac8ff", stroke: "#3b5bdb" },
};
export const INK = "#1e1e1e";
export const MUTED = "#868e96";
export const ACCENT = "#4263eb";
export const WHITE = "#ffffff";

let seq = 0;
export const nid = (p = "e") => `${p}${(++seq).toString(36)}`;
export const resetIds = (p) => { seq = 0; };

// ---------- primitives (skeletons) ----------
export const rect = (x, y, w, h, o = {}) => ({ type: "rectangle", x, y, width: w, height: h, roundness: { type: 3 }, ...o });
export const ell = (x, y, w, h, o = {}) => ({ type: "ellipse", x, y, width: w, height: h, ...o });
export const dia = (x, y, w, h, o = {}) => ({ type: "diamond", x, y, width: w, height: h, ...o });
export const txt = (x, y, text, o = {}) => ({ type: "text", x, y, text, fontSize: 16, strokeColor: INK, ...o });
export function poly(x, y, pts, o = {}) {
  const p = pts.slice();
  if (o.closed) p.push(p[0]);
  const { closed, ...rest } = o;
  return {
    type: "line", x: x + p[0][0], y: y + p[0][1],
    points: p.map((q) => [q[0] - p[0][0], q[1] - p[0][1]]),
    ...(closed ? { fillStyle: "solid" } : {}), ...rest,
  };
}
export function arr(x1, y1, x2, y2, o = {}) {
  return { type: "arrow", x: x1, y: y1, points: [[0, 0], [x2 - x1, y2 - y1]], endArrowhead: "arrow", startArrowhead: null, ...o };
}

// ---------- icons: drawn inside a 40x40 box at (x,y) ----------
const sw = 1.5;
export const ICONS = {
  user: (x, y, c, f) => [ell(x + 13, y + 2, 14, 14, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }),
    rect(x + 6, y + 20, 28, 18, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw, roundness: { type: 3 } })],
  users: (x, y, c) => [ell(x + 3, y + 6, 11, 11, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }),
    rect(x - 2, y + 20, 22, 14, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }),
    ell(x + 23, y + 2, 13, 13, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }),
    rect(x + 17, y + 18, 25, 18, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw })],
  mobile: (x, y, c) => [rect(x + 10, y, 20, 40, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }),
    poly(x, y, [[16, 34], [24, 34]], { strokeColor: c, strokeWidth: sw }), rect(x + 16, y + 3, 8, 3, { strokeColor: c, backgroundColor: c, strokeWidth: 1 })],
  browser: (x, y, c) => [rect(x, y + 5, 40, 30, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw, roundness: null }),
    poly(x, y, [[0, 13], [40, 13]], { strokeColor: c, strokeWidth: sw }),
    ...[4, 9, 14].map((d) => ell(x + d, y + 8, 3, 3, { strokeColor: c, backgroundColor: c, strokeWidth: 1 }))],
  desktop: (x, y, c) => [rect(x + 1, y + 3, 38, 26, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw, roundness: null }),
    poly(x, y, [[20, 29], [20, 36]], { strokeColor: c, strokeWidth: sw }), poly(x, y, [[11, 37], [29, 37]], { strokeColor: c, strokeWidth: 2 })],
  iot: (x, y, c) => [rect(x + 9, y + 9, 22, 22, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw, roundness: null }),
    ...[14, 20, 26].flatMap((d) => [poly(x, y, [[d, 2], [d, 9]], { strokeColor: c, strokeWidth: sw }), poly(x, y, [[d, 31], [d, 38]], { strokeColor: c, strokeWidth: sw }),
      poly(x, y, [[2, d], [9, d]], { strokeColor: c, strokeWidth: sw }), poly(x, y, [[31, d], [38, d]], { strokeColor: c, strokeWidth: sw })])],
  server: (x, y, c) => [4, 15, 26].flatMap((d) => [rect(x + 3, y + d, 34, 10, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw, roundness: null }),
    ell(x + 29, y + d + 3.5, 3, 3, { strokeColor: c, backgroundColor: c, strokeWidth: 1 })]),
  service: (x, y, c) => [poly(x, y, [[20, 1], [37, 10.5], [37, 29.5], [20, 39], [3, 29.5], [3, 10.5]], { closed: true, strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }),
    poly(x, y, [[13, 20], [27, 20]], { strokeColor: c, strokeWidth: sw }), poly(x, y, [[20, 13], [20, 27]], { strokeColor: c, strokeWidth: sw })],
  db: (x, y, c, f, bg = WHITE) => [ell(x + 4, y + 28, 32, 10, { strokeColor: c, backgroundColor: bg, strokeWidth: sw }),
    rect(x + 4, y + 7, 32, 26, { strokeColor: "transparent", backgroundColor: bg, strokeWidth: 0, roundness: null }),
    poly(x, y, [[4, 7], [4, 33]], { strokeColor: c, strokeWidth: sw }), poly(x, y, [[36, 7], [36, 33]], { strokeColor: c, strokeWidth: sw }),
    poly(x, y, [[4, 18], [10, 21.5], [20, 23], [30, 21.5], [36, 18]], { strokeColor: c, strokeWidth: 1, roundness: { type: 2 } }),
    ell(x + 4, y + 2, 32, 10, { strokeColor: c, backgroundColor: bg, strokeWidth: sw })],
  cache: (x, y, c) => [poly(x, y, [[24, 0], [7, 23], [18, 23], [14, 40], [33, 15], [22, 15]], { closed: true, strokeColor: c, backgroundColor: "#ffe066", strokeWidth: sw })],
  queue: (x, y, c) => [rect(x, y + 12, 34, 16, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw, roundness: null }),
    ...[8.5, 17, 25.5].map((d) => poly(x, y, [[d, 12], [d, 28]], { strokeColor: c, strokeWidth: sw })),
    poly(x, y, [[34, 20], [40, 20]], { strokeColor: c, strokeWidth: sw }), poly(x, y, [[37, 17], [40, 20], [37, 23]], { strokeColor: c, strokeWidth: sw })],
  stream: (x, y, c) => [4, 16, 28].flatMap((d, i) => [rect(x + i * 3, y + d, 30 - i * 3, 8, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw, roundness: null }),
    poly(x, y, [[31, d + 4], [39, d + 4]], { strokeColor: c, strokeWidth: sw }), poly(x, y, [[36, d + 1.5], [39, d + 4], [36, d + 6.5]], { strokeColor: c, strokeWidth: sw })]),
  pubsub: (x, y, c) => [ell(x, y + 14, 12, 12, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }),
    ...[4, 20, 36].map((d) => poly(x, y, [[12, 20], [34, d]], { strokeColor: c, strokeWidth: sw })),
    ...[4, 20, 36].map((d) => ell(x + 33, y + d - 3, 6, 6, { strokeColor: c, backgroundColor: c, strokeWidth: 1 }))],
  lb: (x, y, c) => [ell(x + 1, y + 1, 38, 38, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }),
    ...[11, 20, 29].map((d) => poly(x, y, [[8, 20], [16, 20], [30, d]], { strokeColor: c, strokeWidth: sw })),
    ...[11, 20, 29].map((d) => ell(x + 29, y + d - 2, 4, 4, { strokeColor: c, backgroundColor: c, strokeWidth: 1 }))],
  gateway: (x, y, c) => [rect(x + 2, y + 4, 36, 32, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }),
    txt(x + 8, y + 12, "API", { fontSize: 12, strokeColor: c, fontFamily: 3 })],
  proxy: (x, y, c) => [rect(x + 12, y + 4, 16, 32, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }),
    poly(x, y, [[0, 14], [12, 14]], { strokeColor: c, strokeWidth: sw }), poly(x, y, [[28, 26], [40, 26]], { strokeColor: c, strokeWidth: sw }),
    poly(x, y, [[9, 11], [12, 14], [9, 17]], { strokeColor: c, strokeWidth: sw }), poly(x, y, [[37, 23], [40, 26], [37, 29]], { strokeColor: c, strokeWidth: sw })],
  globe: (x, y, c) => [ell(x + 1, y + 1, 38, 38, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }),
    ell(x + 11, y + 1, 18, 38, { strokeColor: c, strokeWidth: 1, backgroundColor: "transparent" }),
    poly(x, y, [[1, 20], [39, 20]], { strokeColor: c, strokeWidth: 1 }), poly(x, y, [[5, 11], [35, 11]], { strokeColor: c, strokeWidth: 1 }), poly(x, y, [[5, 29], [35, 29]], { strokeColor: c, strokeWidth: 1 })],
  dns: (x, y, c) => [poly(x, y, [[20, 2], [20, 39]], { strokeColor: c, strokeWidth: 2 }),
    poly(x, y, [[8, 6], [32, 6], [37, 11], [32, 16], [8, 16]], { closed: true, strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }),
    poly(x, y, [[32, 20], [8, 20], [3, 25], [8, 30], [32, 30]], { closed: true, strokeColor: c, backgroundColor: WHITE, strokeWidth: sw })],
  bucket: (x, y, c) => [poly(x, y, [[3, 9], [37, 9], [32, 38], [8, 38]], { closed: true, strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }),
    ell(x + 3, y + 4, 34, 10, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw })],
  search: (x, y, c) => [ell(x + 2, y + 2, 24, 24, { strokeColor: c, backgroundColor: WHITE, strokeWidth: 2 }), poly(x, y, [[23, 23], [37, 37]], { strokeColor: c, strokeWidth: 4 })],
  gear: (x, y, c) => {
    const pts = []; const n = 8;
    for (let i = 0; i < n * 2; i++) {
      const a0 = (i / (n * 2)) * Math.PI * 2, r = i % 2 === 0 ? 19 : 14;
      pts.push([20 + r * Math.cos(a0 - 0.12), 20 + r * Math.sin(a0 - 0.12)], [20 + r * Math.cos(a0 + 0.12), 20 + r * Math.sin(a0 + 0.12)]);
    }
    return [poly(x, y, pts, { closed: true, strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }), ell(x + 14, y + 14, 12, 12, { strokeColor: c, backgroundColor: c, strokeWidth: 1 })];
  },
  clock: (x, y, c) => [ell(x + 1, y + 1, 38, 38, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }),
    poly(x, y, [[20, 8], [20, 20], [29, 26]], { strokeColor: c, strokeWidth: 2 })],
  lambda: (x, y, c) => [rect(x + 2, y + 2, 36, 36, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }),
    poly(x, y, [[11, 9], [16, 9], [29, 32]], { strokeColor: c, strokeWidth: 2.5 }), poly(x, y, [[20, 18], [12, 32]], { strokeColor: c, strokeWidth: 2.5 })],
  cube: (x, y, c) => [poly(x, y, [[20, 2], [37, 11], [20, 20], [3, 11]], { closed: true, strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }),
    poly(x, y, [[3, 11], [20, 20], [20, 39], [3, 30]], { closed: true, strokeColor: c, backgroundColor: "#e7f5ff", strokeWidth: sw }),
    poly(x, y, [[37, 11], [20, 20], [20, 39], [37, 30]], { closed: true, strokeColor: c, backgroundColor: "#d0ebff", strokeWidth: sw })],
  lock: (x, y, c) => [poly(x, y, [[12, 19], [12, 11], [16, 4], [24, 4], [28, 11], [28, 19]], { strokeColor: c, strokeWidth: 2.5, roundness: { type: 2 } }),
    rect(x + 6, y + 18, 28, 20, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }), ell(x + 17, y + 24, 6, 6, { strokeColor: c, backgroundColor: c, strokeWidth: 1 })],
  shield: (x, y, c) => [poly(x, y, [[20, 1], [36, 7], [34, 24], [20, 39], [6, 24], [4, 7]], { closed: true, strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }),
    poly(x, y, [[13, 20], [18, 25], [27, 14]], { strokeColor: c, strokeWidth: 2.5 })],
  wall: (x, y, c) => [rect(x + 1, y + 6, 38, 28, { strokeColor: c, backgroundColor: "#ffd8a8", strokeWidth: sw, roundness: null }),
    poly(x, y, [[1, 15.3], [39, 15.3]], { strokeColor: c, strokeWidth: 1 }), poly(x, y, [[1, 24.6], [39, 24.6]], { strokeColor: c, strokeWidth: 1 }),
    ...[[14, 6, 15.3], [28, 6, 15.3], [8, 15.3, 24.6], [22, 15.3, 24.6], [34, 15.3, 24.6], [14, 24.6, 34], [28, 24.6, 34]].map(([a, b, d]) => poly(x, y, [[a, b], [a, d]], { strokeColor: c, strokeWidth: 1 }))],
  gauge: (x, y, c) => [poly(x, y, [[2, 30], [4, 18], [11, 9], [20, 6], [29, 9], [36, 18], [38, 30]], { strokeColor: c, strokeWidth: 3, roundness: { type: 2 } }),
    poly(x, y, [[20, 30], [30, 14]], { strokeColor: "#e03131", strokeWidth: 2.5 }), ell(x + 16, y + 26, 8, 8, { strokeColor: c, backgroundColor: c, strokeWidth: 1 })],
  chart: (x, y, c) => [rect(x + 1, y + 4, 38, 32, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw, roundness: null }),
    poly(x, y, [[5, 29], [13, 19], [20, 24], [28, 12], [35, 16]], { strokeColor: "#e03131", strokeWidth: 2 })],
  bars: (x, y, c) => [poly(x, y, [[2, 38], [38, 38]], { strokeColor: c, strokeWidth: 2 }),
    ...[[5, 24], [14, 14], [23, 20], [32, 6]].map(([a, h]) => rect(x + a, y + h, 6, 38 - h, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw, roundness: null }))],
  doc: (x, y, c) => [poly(x, y, [[6, 1], [26, 1], [34, 9], [34, 39], [6, 39]], { closed: true, strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }),
    poly(x, y, [[26, 1], [26, 9], [34, 9]], { strokeColor: c, strokeWidth: sw }),
    ...[17, 24, 31].map((d) => poly(x, y, [[11, d], [29, d]], { strokeColor: c, strokeWidth: 1 }))],
  trace: (x, y, c) => [[2, 4, 36], [8, 14, 22], [14, 24, 12], [22, 34, 16]].map(([a, d, w]) => rect(x + a, y + d - 3, w, 6, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw, roundness: null })),
  bell: (x, y, c) => [poly(x, y, [[20, 3], [28, 7], [31, 16], [31, 26], [36, 31], [4, 31], [9, 26], [9, 16], [12, 7]], { closed: true, strokeColor: c, backgroundColor: "#ffe066", strokeWidth: sw, roundness: { type: 2 } }),
    ell(x + 16, y + 32, 8, 7, { strokeColor: c, backgroundColor: c, strokeWidth: 1 })],
  mail: (x, y, c) => [rect(x + 1, y + 8, 38, 26, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw, roundness: null }), poly(x, y, [[1, 8], [20, 23], [39, 8]], { strokeColor: c, strokeWidth: sw })],
  chat: (x, y, c) => [poly(x, y, [[2, 4], [38, 4], [38, 28], [16, 28], [8, 36], [9, 28], [2, 28]], { closed: true, strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }),
    ...[12, 20, 28].map((d) => ell(x + d - 2, y + 14, 4, 4, { strokeColor: c, backgroundColor: c, strokeWidth: 1 }))],
  neural: (x, y, c) => {
    const L = [[[4, 8], [4, 20], [4, 32]], [[20, 4], [20, 15], [20, 26], [20, 36]], [[36, 14], [36, 26]]];
    const out = [];
    for (let i = 0; i < 2; i++) for (const a of L[i]) for (const b of L[i + 1]) out.push(poly(x, y, [a, b], { strokeColor: c, strokeWidth: 0.75 }));
    for (const l of L) for (const p of l) out.push(ell(x + p[0] - 3.5, y + p[1] - 3.5, 7, 7, { strokeColor: c, backgroundColor: WHITE, strokeWidth: 1.25 }));
    return out;
  },
  sparkle: (x, y, c) => [poly(x, y, [[20, 1], [24, 16], [39, 20], [24, 24], [20, 39], [16, 24], [1, 20], [16, 16]], { closed: true, strokeColor: c, backgroundColor: "#ffe066", strokeWidth: sw }),
    poly(x, y, [[33, 3], [34.5, 6.5], [38, 8], [34.5, 9.5], [33, 13], [31.5, 9.5], [28, 8], [31.5, 6.5]], { closed: true, strokeColor: c, backgroundColor: "#ffe066", strokeWidth: 1 })],
  vector: (x, y, c) => [poly(x, y, [[8, 32], [8, 4]], { strokeColor: c, strokeWidth: 2 }), poly(x, y, [[8, 32], [38, 32]], { strokeColor: c, strokeWidth: 2 }), poly(x, y, [[8, 32], [28, 14]], { strokeColor: c, strokeWidth: 2 }),
    ...[[8, 4], [38, 32], [28, 14]].map(([a, b]) => ell(x + a - 3, y + b - 3, 6, 6, { strokeColor: c, backgroundColor: c, strokeWidth: 1 })),
    ...[[18, 9], [33, 22], [16, 24]].map(([a, b]) => ell(x + a - 2, y + b - 2, 4, 4, { strokeColor: c, backgroundColor: WHITE, strokeWidth: 1 }))],
  graph: (x, y, c) => [poly(x, y, [[8, 8], [32, 12], [20, 32], [8, 8]], { strokeColor: c, strokeWidth: sw }), poly(x, y, [[32, 12], [34, 34], [20, 32]], { strokeColor: c, strokeWidth: sw }),
    ...[[8, 8], [32, 12], [20, 32], [34, 34]].map(([a, b]) => ell(x + a - 5, y + b - 5, 10, 10, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }))],
  warehouse: (x, y, c) => [26, 14, 2].flatMap((d) => [rect(x + 4, y + d + 4, 32, 8, { strokeColor: "transparent", backgroundColor: WHITE, strokeWidth: 0, roundness: null }),
    poly(x, y, [[4, d + 4], [4, d + 12]], { strokeColor: c, strokeWidth: sw }), poly(x, y, [[36, d + 4], [36, d + 12]], { strokeColor: c, strokeWidth: sw }),
    ell(x + 4, y + d + 8, 32, 8, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }), ell(x + 4, y + d, 32, 8, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw })]).slice(0),
  lake: (x, y, c) => [poly(x, y, [[1, 16], [7, 12], [13, 16], [19, 12], [25, 16], [31, 12], [39, 16]], { strokeColor: c, strokeWidth: 2, roundness: { type: 2 } }),
    poly(x, y, [[1, 25], [7, 21], [13, 25], [19, 21], [25, 25], [31, 21], [39, 25]], { strokeColor: c, strokeWidth: 2, roundness: { type: 2 } }),
    poly(x, y, [[1, 34], [7, 30], [13, 34], [19, 30], [25, 34], [31, 30], [39, 34]], { strokeColor: c, strokeWidth: 2, roundness: { type: 2 } })],
  cloud: (x, y, c) => [poly(x, y, [[8, 32], [2, 26], [4, 18], [11, 15], [14, 8], [22, 5], [29, 9], [32, 16], [38, 20], [38, 28], [33, 32]], { closed: true, strokeColor: c, backgroundColor: WHITE, strokeWidth: sw, roundness: { type: 2 } })],
  card: (x, y, c) => [rect(x + 1, y + 7, 38, 26, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }), rect(x + 1, y + 12, 38, 5, { strokeColor: c, backgroundColor: c, strokeWidth: 1, roundness: null }),
    rect(x + 5, y + 23, 10, 6, { strokeColor: c, backgroundColor: "#ffe066", strokeWidth: 1, roundness: null })],
  pin: (x, y, c) => [poly(x, y, [[20, 39], [9, 22], [7, 14], [11, 5], [20, 1], [29, 5], [33, 14], [31, 22]], { closed: true, strokeColor: c, backgroundColor: "#ff8787", strokeWidth: sw, roundness: { type: 2 } }),
    ell(x + 15, y + 9, 10, 10, { strokeColor: c, backgroundColor: WHITE, strokeWidth: 1 })],
  video: (x, y, c) => [rect(x + 1, y + 6, 38, 28, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }), poly(x, y, [[16, 13], [27, 20], [16, 27]], { closed: true, strokeColor: c, backgroundColor: "#e03131", strokeWidth: 1 })],
  ws: (x, y, c) => [poly(x, y, [[2, 14], [38, 14]], { strokeColor: c, strokeWidth: 2 }), poly(x, y, [[32, 8], [38, 14], [32, 20]], { strokeColor: c, strokeWidth: 2 }),
    poly(x, y, [[2, 26], [38, 26]], { strokeColor: c, strokeWidth: 2 }), poly(x, y, [[8, 20], [2, 26], [8, 32]], { strokeColor: c, strokeWidth: 2 })],
  key: (x, y, c) => [ell(x + 2, y + 12, 16, 16, { strokeColor: c, backgroundColor: WHITE, strokeWidth: 2 }), poly(x, y, [[18, 20], [38, 20]], { strokeColor: c, strokeWidth: 2.5 }),
    poly(x, y, [[30, 20], [30, 27]], { strokeColor: c, strokeWidth: 2.5 }), poly(x, y, [[36, 20], [36, 26]], { strokeColor: c, strokeWidth: 2.5 })],
  hash: (x, y, c) => [rect(x + 2, y + 2, 36, 36, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }), txt(x + 12, y + 6, "#", { fontSize: 24, strokeColor: c, fontFamily: 3 })],
  funnel: (x, y, c) => [poly(x, y, [[2, 4], [38, 4], [24, 20], [24, 36], [16, 32], [16, 20]], { closed: true, strokeColor: c, backgroundColor: WHITE, strokeWidth: sw })],
  waves: (x, y, c) => [ell(x + 1, y + 1, 38, 38, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }),
    poly(x, y, [[7, 17], [13, 12], [20, 17], [27, 22], [33, 17]], { strokeColor: c, strokeWidth: 2, roundness: { type: 2 } }),
    poly(x, y, [[7, 25], [13, 20], [20, 25], [27, 30], [33, 25]], { strokeColor: c, strokeWidth: 2, roundness: { type: 2 } })],
  flag: (x, y, c) => [poly(x, y, [[8, 2], [8, 39]], { strokeColor: c, strokeWidth: 2.5 }), poly(x, y, [[8, 4], [34, 4], [28, 12], [34, 20], [8, 20]], { closed: true, strokeColor: c, backgroundColor: "#69db7c", strokeWidth: sw })],
  cicd: (x, y, c) => [ell(x + 2, y + 6, 18, 28, { strokeColor: c, backgroundColor: WHITE, strokeWidth: 2 }), ell(x + 20, y + 6, 18, 28, { strokeColor: c, backgroundColor: WHITE, strokeWidth: 2 }),
    poly(x, y, [[30, 2], [34, 6.5], [29, 10]], { strokeColor: c, strokeWidth: 2 })],
  breaker: (x, y, c) => [poly(x, y, [[1, 26], [12, 26]], { strokeColor: c, strokeWidth: 2.5 }), poly(x, y, [[12, 26], [28, 12]], { strokeColor: "#e03131", strokeWidth: 2.5 }), poly(x, y, [[28, 26], [39, 26]], { strokeColor: c, strokeWidth: 2.5 }),
    ell(x + 9, y + 23, 6, 6, { strokeColor: c, backgroundColor: c, strokeWidth: 1 }), ell(x + 25, y + 23, 6, 6, { strokeColor: c, backgroundColor: c, strokeWidth: 1 })],
  star: (x, y, c) => {
    const pts = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 8 : 19; pts.push([20 + r * Math.cos(a), 21 + r * Math.sin(a)]); }
    return [poly(x, y, pts, { closed: true, strokeColor: c, backgroundColor: "#ffe066", strokeWidth: sw })];
  },
  robot: (x, y, c) => [rect(x + 5, y + 10, 30, 24, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }), poly(x, y, [[20, 10], [20, 3]], { strokeColor: c, strokeWidth: 2 }),
    ell(x + 17, y, 6, 6, { strokeColor: c, backgroundColor: c, strokeWidth: 1 }), ell(x + 11, y + 17, 6, 6, { strokeColor: c, backgroundColor: c, strokeWidth: 1 }), ell(x + 23, y + 17, 6, 6, { strokeColor: c, backgroundColor: c, strokeWidth: 1 }),
    poly(x, y, [[14, 28], [26, 28]], { strokeColor: c, strokeWidth: 2 })],
  wrench: (x, y, c) => [poly(x, y, [[6, 34], [22, 18]], { strokeColor: c, strokeWidth: 5 }), ell(x + 18, y + 4, 18, 18, { strokeColor: c, backgroundColor: WHITE, strokeWidth: 3 })],
  layers: (x, y, c) => [26, 17, 8].map((d) => poly(x, y, [[20, d - 6], [38, d + 2], [20, d + 10], [2, d + 2]], { closed: true, strokeColor: c, backgroundColor: WHITE, strokeWidth: sw })),
  ranking: (x, y, c) => [[4, 10, 34], [4, 20, 24], [4, 30, 14]].map(([a, d, w]) => rect(x + a, y + d - 4, w, 7, { strokeColor: c, backgroundColor: d === 10 ? "#ffe066" : WHITE, strokeWidth: sw, roundness: null })),
};

// ---------- the component card ----------
// spec: { title, icon, theme, w?, h? }  returns { els, id }
export function comp(x, y, spec, gids = []) {
  const th = T[spec.theme];
  const lines = spec.title.split("\n").length;
  const g20 = (v) => Math.max(20, Math.round(v / 20) * 20);
  const w = g20(spec.w || 160), h = g20(spec.h || (lines > 1 ? 120 : 100));
  const g = nid("g"), id = spec.id || nid("c");
  const box = rect(x, y, w, h, {
    id, groupIds: [g, ...gids], strokeColor: th.stroke, backgroundColor: th.fill, strokeWidth: 2,
    label: { text: spec.title, fontSize: 16, verticalAlign: "bottom", strokeColor: INK },
  });
  const icon = ICONS[spec.icon](x + w / 2 - 20, y + 12, th.stroke, th.fill).map((e) => ({ ...e, groupIds: [g, ...gids] }));
  return { els: [box, ...icon], id, w, h };
}

// small text helper for captions
export const caption = (x, y, t, o = {}) => txt(x, y, t, { fontSize: 14, strokeColor: MUTED, ...o });

// ---------- v1.1 icons: devices + AI clients ----------
Object.assign(ICONS, {
  laptop: (x, y, c) => [rect(x + 6, y + 4, 28, 22, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw, roundness: null }),
    poly(x, y, [[1, 29], [39, 29], [36, 35], [4, 35]], { closed: true, strokeColor: c, backgroundColor: WHITE, strokeWidth: sw })],
  tablet: (x, y, c) => [rect(x + 7, y + 2, 26, 36, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }), ell(x + 18.5, y + 32, 3, 3, { strokeColor: c, backgroundColor: c, strokeWidth: 1 })],
  tv: (x, y, c) => [rect(x + 1, y + 4, 38, 25, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw, roundness: null }),
    poly(x, y, [[20, 29], [20, 35]], { strokeColor: c, strokeWidth: sw }), poly(x, y, [[12, 36], [28, 36]], { strokeColor: c, strokeWidth: 2 })],
  watch: (x, y, c) => [rect(x + 14, y, 12, 40, { strokeColor: c, backgroundColor: "#dee2e6", strokeWidth: 1, roundness: null }),
    rect(x + 8, y + 8, 24, 24, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }), poly(x, y, [[20, 13], [20, 20], [25, 23]], { strokeColor: c, strokeWidth: 1.5 })],
  speaker: (x, y, c) => [rect(x + 10, y + 2, 20, 36, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }),
    ell(x + 13, y + 16, 14, 14, { strokeColor: c, backgroundColor: "#e7f5ff", strokeWidth: sw }), ell(x + 17.5, y + 6, 5, 5, { strokeColor: c, backgroundColor: c, strokeWidth: 1 })],
  car: (x, y, c) => [poly(x, y, [[2, 28], [3, 20], [9, 18], [13, 11], [27, 11], [32, 18], [38, 21], [38, 28]], { closed: true, strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }),
    poly(x, y, [[15, 13], [25, 13], [28, 18], [12, 18]], { closed: true, strokeColor: c, backgroundColor: "#d0ebff", strokeWidth: 1 }),
    ell(x + 6, y + 23, 10, 10, { strokeColor: c, backgroundColor: c, strokeWidth: 1 }), ell(x + 25, y + 23, 10, 10, { strokeColor: c, backgroundColor: c, strokeWidth: 1 })],
  kiosk: (x, y, c) => [rect(x + 7, y + 1, 26, 24, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }), rect(x + 11, y + 5, 18, 12, { strokeColor: c, backgroundColor: "#d0ebff", strokeWidth: 1, roundness: null }),
    poly(x, y, [[15, 25], [25, 25], [27, 38], [13, 38]], { closed: true, strokeColor: c, backgroundColor: WHITE, strokeWidth: sw })],
  sdk: (x, y, c) => [rect(x + 1, y + 4, 38, 32, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }), txt(x + 7, y + 9, "{ }", { fontSize: 18, strokeColor: c, fontFamily: 3 })],
  mic: (x, y, c) => [rect(x + 14, y + 1, 12, 23, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw, roundness: { type: 3 } }),
    poly(x, y, [[8, 15], [9, 23], [14, 28], [20, 29], [26, 28], [31, 23], [32, 15]], { strokeColor: c, strokeWidth: 2, roundness: { type: 2 } }),
    poly(x, y, [[20, 29], [20, 36]], { strokeColor: c, strokeWidth: 2 }), poly(x, y, [[13, 37], [27, 37]], { strokeColor: c, strokeWidth: 2 })],
  plug: (x, y, c) => [poly(x, y, [[15, 2], [15, 12]], { strokeColor: c, strokeWidth: 2.5 }), poly(x, y, [[25, 2], [25, 12]], { strokeColor: c, strokeWidth: 2.5 }),
    rect(x + 9, y + 12, 22, 14, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }), poly(x, y, [[20, 26], [20, 32], [24, 36], [32, 38]], { strokeColor: c, strokeWidth: 2.5, roundness: { type: 2 } })],
  code: (x, y, c) => [rect(x + 1, y + 4, 38, 32, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }), txt(x + 6, y + 11, "</>", { fontSize: 15, strokeColor: c, fontFamily: 3 })],
  terminal: (x, y, c) => [rect(x + 1, y + 5, 38, 30, { strokeColor: c, backgroundColor: "#343a40", strokeWidth: sw }),
    poly(x, y, [[7, 13], [13, 19], [7, 25]], { strokeColor: WHITE, strokeWidth: 2 }), poly(x, y, [[16, 27], [27, 27]], { strokeColor: WHITE, strokeWidth: 2 })],
  aichat: (x, y, c) => [poly(x, y, [[2, 8], [32, 8], [32, 30], [14, 30], [7, 37], [8, 30], [2, 30]], { closed: true, strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }),
    ...[10, 17, 24].map((d) => ell(x + d - 2, y + 18, 4, 4, { strokeColor: c, backgroundColor: c, strokeWidth: 1 })),
    poly(x, y, [[33, 0], [35, 5], [40, 7], [35, 9], [33, 14], [31, 9], [26, 7], [31, 5]], { closed: true, strokeColor: c, backgroundColor: "#ffe066", strokeWidth: 1 })],
  browserbot: (x, y, c) => [rect(x, y + 3, 36, 28, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw, roundness: null }), poly(x, y, [[0, 10], [36, 10]], { strokeColor: c, strokeWidth: sw }),
    poly(x, y, [[22, 16], [22, 36], [27, 31], [31, 39], [34, 37.5], [30, 30], [37, 30]], { closed: true, strokeColor: c, backgroundColor: "#ffe066", strokeWidth: 1.25 })],
  flow: (x, y, c) => [poly(x, y, [[8, 30], [20, 9]], { strokeColor: c, strokeWidth: sw }), poly(x, y, [[20, 9], [32, 30]], { strokeColor: c, strokeWidth: sw }), poly(x, y, [[8, 30], [32, 30]], { strokeColor: c, strokeWidth: sw }),
    ...[[8, 30], [20, 9], [32, 30]].map(([a, b], i) => ell(x + a - 6, y + b - 6, 12, 12, { strokeColor: c, backgroundColor: i === 1 ? "#ffe066" : WHITE, strokeWidth: sw }))],
});

// ---------- v1.2 icons: agentic ----------
Object.assign(ICONS, {
  wrench: (x, y, c) => [poly(x, y, [[27, 3], [21, 7], [20, 14], [23, 19], [30, 20], [36, 17], [38, 11]], { strokeColor: c, strokeWidth: 4, roundness: { type: 2 } }),
    poly(x, y, [[23, 17], [5, 35]], { strokeColor: c, strokeWidth: 5 })],
  checklist: (x, y, c) => [rect(x + 4, y + 1, 32, 38, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }),
    ...[10, 20, 30].flatMap((d, i) => [poly(x, y, [[9, d], [11.5, d + 3], [15, d - 3]], { strokeColor: i < 2 ? "#2f9e44" : "#ced4da", strokeWidth: 2 }), poly(x, y, [[19, d], [31, d]], { strokeColor: c, strokeWidth: 1.5 })])],
  scales: (x, y, c) => [poly(x, y, [[20, 3], [20, 35]], { strokeColor: c, strokeWidth: 2 }), poly(x, y, [[12, 37], [28, 37]], { strokeColor: c, strokeWidth: 2.5 }), poly(x, y, [[5, 9], [35, 9]], { strokeColor: c, strokeWidth: 2 }),
    poly(x, y, [[1, 22], [5, 10], [9, 22]], { strokeColor: c, strokeWidth: 1 }), poly(x, y, [[31, 22], [35, 10], [39, 22]], { strokeColor: c, strokeWidth: 1 }),
    poly(x, y, [[0, 22], [10, 22], [8, 26], [2, 26]], { closed: true, strokeColor: c, backgroundColor: WHITE, strokeWidth: 1.5 }), poly(x, y, [[30, 22], [40, 22], [38, 26], [32, 26]], { closed: true, strokeColor: c, backgroundColor: WHITE, strokeWidth: 1.5 })],
  picture: (x, y, c) => [rect(x + 1, y + 5, 38, 30, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }),
    poly(x, y, [[5, 31], [15, 17], [22, 25], [27, 20], [35, 31]], { closed: true, strokeColor: c, backgroundColor: "#fcc2d7", strokeWidth: 1 }), ell(x + 26, y + 9, 7, 7, { strokeColor: c, backgroundColor: "#ffe066", strokeWidth: 1 })],
  grid: (x, y, c) => [[3, 3], [22, 3], [3, 22], [22, 22]].map(([a, b], i) => rect(x + a, y + b, 15, 15, { strokeColor: c, backgroundColor: i === 0 ? "#ffe066" : WHITE, strokeWidth: sw })),
  check: (x, y, c) => [ell(x + 1, y + 1, 38, 38, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }), poly(x, y, [[11, 20], [17, 27], [29, 13]], { strokeColor: "#2f9e44", strokeWidth: 3.5 })],
  sliders: (x, y, c) => [[10, 14], [20, 28], [30, 9]].flatMap(([a, k]) => [poly(x, y, [[a, 3], [a, 37]], { strokeColor: c, strokeWidth: 2 }), rect(x + a - 4, y + k, 8, 8, { strokeColor: c, backgroundColor: WHITE, strokeWidth: 1.5 })]),
  redact: (x, y, c) => [rect(x + 4, y + 1, 32, 38, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw }),
    ...[[9, 9, 22], [9, 17, 14], [9, 25, 20], [9, 32, 10]].map(([a, b, w], i) => rect(x + a, y + b - 2, w, 5, { strokeColor: i % 2 ? "#343a40" : c, backgroundColor: i % 2 ? "#343a40" : WHITE, strokeWidth: 1, roundness: null }))],
  memchip: (x, y, c) => [rect(x + 1, y + 10, 38, 18, { strokeColor: c, backgroundColor: WHITE, strokeWidth: sw, roundness: null }),
    ...[5, 15, 25].map((a) => rect(x + a, y + 14, 8, 9, { strokeColor: c, backgroundColor: "#eebefa", strokeWidth: 1, roundness: null })),
    ...[4, 9, 14, 19, 24, 29, 34].map((a) => poly(x, y, [[a + 1, 28], [a + 1, 33]], { strokeColor: c, strokeWidth: 1.5 }))],
});

// ---------- v1.4 icons: one distinct icon per concept ----------
const P = (x, y, pts, c, w = 1.5, o = {}) => poly(x, y, pts, { strokeColor: c, strokeWidth: w, ...o });
const PC = (x, y, pts, c, fill = WHITE, w = 1.5, o = {}) => poly(x, y, pts, { closed: true, strokeColor: c, backgroundColor: fill, strokeWidth: w, ...o });
const E = (x, y, w, h, c, fill = WHITE, sw2 = 1.5) => ell(x, y, w, h, { strokeColor: c, backgroundColor: fill, strokeWidth: sw2 });
const R = (x, y, w, h, c, fill = WHITE, sw2 = 1.5, round = true) => rect(x, y, w, h, { strokeColor: c, backgroundColor: fill, strokeWidth: sw2, roundness: round ? { type: 3 } : null });
const T2 = (x, y, s, c, size = 11, fam = 3) => txt(x, y, s, { fontSize: size, strokeColor: c, fontFamily: fam });
const miniDb = (x, y, c, w = 24, h = 26, fill = WHITE) => [E(x, y + h - 7, w, 7, c, fill), rect(x, y + 3.5, w, h - 7, { strokeColor: "transparent", backgroundColor: fill, strokeWidth: 0, roundness: null }),
  P(x, y, [[0, 3.5], [0, h - 3.5]], c), P(x, y, [[w, 3.5], [w, h - 3.5]], c), E(x, y, w, 7, c, fill)];
Object.assign(ICONS, {
  admin: (x, y, c) => [...ICONS.user(x - 4, y, c), ...ICONS.gear(x + 21, y + 21, c).map((e) => ({ ...e, x: x + 21 + (e.x - x - 21) * 0.45, y: y + 21 + (e.y - y - 21) * 0.45, ...(e.points ? { points: e.points.map(([a, b]) => [a * 0.45, b * 0.45]) } : { width: e.width * 0.45, height: e.height * 0.45 }) }))],
  spider: (x, y, c) => [E(x + 14, y + 13, 12, 14, c, c), ...[[-1, 1], [1, 1]].flatMap(([s]) => [6, 13, 20, 27].map((d, i) => P(x, y, [[20 + s * 5, y * 0 + d + 2], [20 + s * 13, d - 4 + i * 2], [20 + s * 18, d + 4]], c, 1.4)))],
  table: (x, y, c) => [R(x + 2, y + 5, 36, 30, c, WHITE, 1.5, false), rect(x + 2, y + 5, 36, 8, { strokeColor: c, backgroundColor: c, strokeWidth: 1, roundness: null }), P(x, y, [[2, 22], [38, 22]], c, 1), P(x, y, [[14, 13], [14, 35]], c, 1), P(x, y, [[26, 13], [26, 35]], c, 1)],
  dbpg: (x, y, c) => [...miniDb(x + 6, y + 4, c, 28, 32), T2(x + 13.5, y + 16, "PG", c, 11)],
  dbmy: (x, y, c) => [...miniDb(x + 6, y + 4, c, 28, 32), T2(x + 13.5, y + 16, "My", c, 11)],
  dbprimary: (x, y, c) => [...miniDb(x + 4, y + 8, c, 26, 30), PC(x, y, [[33, 1], [35.2, 5.8], [40, 6.4], [36.5, 9.8], [37.4, 14.6], [33, 12.3], [28.6, 14.6], [29.5, 9.8], [26, 6.4], [30.8, 5.8]], c, "#ffe066", 1.2)],
  dbreplica: (x, y, c) => [...miniDb(x + 12, y + 2, c, 24, 24, "#ebfbee"), ...miniDb(x + 3, y + 13, c, 24, 25)],
  dbshard: (x, y, c) => [...miniDb(x + 1, y + 10, c, 16, 22), ...miniDb(x + 23, y + 10, c, 16, 22), P(x, y, [[20, 2], [20, 38]], c, 1.5, { strokeStyle: "dashed" })],
  docdb: (x, y, c) => [...ICONS.doc(x, y, c).slice(0, 2), T2(x + 11, y + 17, "{}", c, 13)],
  columns: (x, y, c) => [R(x + 2, y + 4, 36, 32, c, WHITE, 1.5, false), ...[11, 20, 29].map((a) => P(x, y, [[a, 4], [a, 36]], c, 1)), rect(x + 2, y + 4, 9, 32, { strokeColor: c, backgroundColor: "#d3f9d8", strokeWidth: 1, roundness: null })],
  kv: (x, y, c) => [R(x + 1, y + 13, 14, 14, c, "#ffe066"), R(x + 25, y + 13, 14, 14, c), P(x, y, [[15, 20], [25, 20]], c, 2), P(x, y, [[21, 16.5], [25, 20], [21, 23.5]], c, 2)],
  cachekv: (x, y, c) => [R(x + 2, y + 6, 26, 28, c), ...[14, 21, 28].map((d) => P(x, y, [[7, d], [23, d]], c, 1)), PC(x, y, [[33, 4], [26, 21], [32, 21], [29, 36], [39, 16], [33, 16]], c, "#ffe066", 1.4)],
  ram: (x, y, c) => ICONS.memchip(x, y, c),
  cachelocal: (x, y, c) => [R(x + 2, y + 8, 30, 24, c, WHITE, 1.5, false), P(x, y, [[2, 16], [32, 16]], c, 1), PC(x, y, [[32, 6], [24, 22], [30, 22], [27, 36], [38, 18], [32, 18]], c, "#ffe066", 1.4)],
  ticket: (x, y, c) => [PC(x, y, [[2, 10], [38, 10], [38, 17], [35, 20], [38, 23], [38, 30], [2, 30], [2, 23], [5, 20], [2, 17]], c), P(x, y, [[13, 10], [13, 30]], c, 1, { strokeStyle: "dashed" }), P(x, y, [[18, 17], [32, 17]], c, 1), P(x, y, [[18, 23], [28, 23]], c, 1)],
  exchange: (x, y, c) => [R(x + 1, y + 15, 16, 10, c, WHITE, 1.5, false), ...[6, 20, 34].map((d) => P(x, y, [[17, 20], [28, d], [38, d]], c, 1.4)), ...[6, 20, 34].map((d) => P(x, y, [[35, d - 3], [38, d], [35, d + 3]], c, 1.4))],
  queuecloud: (x, y, c) => [PC(x, y, [[9, 17], [5, 13], [7, 8], [12, 6], [16, 2], [23, 2], [27, 6], [33, 7], [35, 12], [31, 17]], c, WHITE, 1.4, { roundness: { type: 2 } }), R(x + 2, y + 22, 36, 13, c, WHITE, 1.5, false), ...[11, 20, 29].map((d) => P(x, y, [[d, 22], [d, 35]], c, 1))],
  queuedead: (x, y, c) => [...ICONS.queue(x, y, c).slice(0, 4), ell(x + 24, y + 22, 16, 16, { strokeColor: "#e03131", backgroundColor: WHITE, strokeWidth: 1.5 }), P(x, y, [[28, 26], [36, 34]], "#e03131", 2), P(x, y, [[36, 26], [28, 34]], "#e03131", 2)],
  cdc: (x, y, c) => [...miniDb(x + 1, y + 7, c, 20, 26), P(x, y, [[24, 20], [38, 20]], c, 2), P(x, y, [[33, 15], [38, 20], [33, 25]], c, 2), ...[27, 32].map((a) => E(x + a, y + 8, 3, 3, c, c, 1))],
  chip: (x, y, c) => [R(x + 10, y + 10, 20, 20, c, WHITE, 1.5, false), R(x + 15, y + 15, 10, 10, c, c, 1, false), ...[14, 20, 26].flatMap((d) => [P(x, y, [[d, 4], [d, 10]], c), P(x, y, [[d, 30], [d, 36]], c), P(x, y, [[4, d], [10, d]], c), P(x, y, [[30, d], [36, d]], c)])],
  embed: (x, y, c) => [T2(x + 1, y + 11, "Aa", c, 13, 2), P(x, y, [[18, 20], [25, 20]], c, 1.6), P(x, y, [[22, 17], [25, 20], [22, 23]], c, 1.6), ...[[30, 10], [36, 16], [30, 24], [36, 30]].map(([a, b]) => E(x + a - 2.5, y + b - 2.5, 5, 5, c, c, 1))],
  gpu: (x, y, c) => [R(x + 1, y + 9, 38, 22, c, WHITE, 1.5, false), E(x + 6, y + 13, 14, 14, c), E(x + 22, y + 13, 14, 14, c), P(x, y, [[13, 13], [13, 27]], c, 1), P(x, y, [[29, 13], [29, 27]], c, 1), ...[8, 14, 20, 26, 32].map((a) => P(x, y, [[a, 31], [a, 36]], c, 1.4))],
  eye: (x, y, c) => [PC(x, y, [[1, 20], [8, 12], [20, 8], [32, 12], [39, 20], [32, 28], [20, 32], [8, 28]], c, WHITE, 1.5, { roundness: { type: 2 } }), E(x + 13, y + 13, 14, 14, c, "#a5d8ff"), E(x + 17.5, y + 17.5, 5, 5, c, c, 1)],
  imagegen: (x, y, c) => [...ICONS.picture(x, y + 3, c).slice(0, 2), PC(x, y, [[33, 0], [35, 5], [40, 7], [35, 9], [33, 14], [31, 9], [26, 7], [31, 5]], c, "#ffe066", 1.2)],
  robotcrown: (x, y, c) => [...ICONS.robot(x, y + 4, c).filter((e, i) => i !== 1 && i !== 2), PC(x, y, [[12, 9], [12, 1], [17, 5], [20, 0], [23, 5], [28, 1], [28, 9]], c, "#ffe066", 1.3)],
  robots: (x, y, c) => [R(x + 1, y + 14, 17, 15, c), R(x + 22, y + 14, 17, 15, c), ...[[5, 19], [11, 19], [26, 19], [32, 19]].map(([a, b]) => E(x + a, y + b, 3.5, 3.5, c, c, 1)), P(x, y, [[9.5, 14], [9.5, 9]], c), P(x, y, [[30.5, 14], [30.5, 9]], c), E(x + 8, y + 6, 3.5, 3.5, c, c, 1), E(x + 29, y + 6, 3.5, 3.5, c, c, 1), P(x, y, [[6, 25], [13, 25]], c, 1.4), P(x, y, [[27, 25], [34, 25]], c, 1.4)],
  a2a: (x, y, c) => [R(x + 1, y + 12, 13, 13, c), R(x + 26, y + 12, 13, 13, c), ...[[4, 17], [8.5, 17], [29, 17], [33.5, 17]].map(([a, b]) => E(x + a, y + b, 3, 3, c, c, 1)), P(x, y, [[15, 15], [25, 15]], c, 1.5), P(x, y, [[22, 12.5], [25, 15], [22, 17.5]], c, 1.5), P(x, y, [[25, 22], [15, 22]], c, 1.5), P(x, y, [[18, 19.5], [15, 22], [18, 24.5]], c, 1.5)],
  brain: (x, y, c) => [PC(x, y, [[20, 5], [13, 4], [7, 8], [4, 15], [5, 23], [9, 30], [16, 34], [20, 33], [24, 34], [31, 30], [35, 23], [36, 15], [33, 8], [27, 4]], c, "#f3d9fa", 1.5, { roundness: { type: 2 } }), P(x, y, [[20, 5], [20, 33]], c, 1.2), P(x, y, [[11, 13], [16, 16], [12, 22]], c, 1.1, { roundness: { type: 2 } }), P(x, y, [[29, 13], [24, 17], [29, 23]], c, 1.1, { roundness: { type: 2 } })],
  disk: (x, y, c) => [PC(x, y, [[3, 3], [31, 3], [37, 9], [37, 37], [3, 37]], c), R(x + 10, y + 3, 16, 10, c, WHITE, 1.2, false), R(x + 9, y + 22, 22, 15, c, "#e9ecef", 1.2, false), P(x, y, [[21, 5], [21, 11]], c, 2)],
  folder: (x, y, c) => [PC(x, y, [[2, 9], [14, 9], [18, 13], [38, 13], [38, 34], [2, 34]], c, "#fff3bf"), P(x, y, [[2, 17], [38, 17]], c, 1)],
  context: (x, y, c) => [T2(x - 1, y + 7, "[", c, 24, 2), T2(x + 31, y + 7, "]", c, 24, 2), ...[[9, 22], [9, 16], [9, 10]].map(([a, b]) => R(x + a, y + b, 22, 5, c, b === 10 ? "#d8f5a2" : WHITE, 1.2, false))],
  textaa: (x, y, c) => [R(x + 1, y + 6, 38, 28, c), T2(x + 7, y + 11, "Aa", c, 16, 2)],
  merge: (x, y, c) => [P(x, y, [[2, 8], [16, 8], [24, 20], [38, 20]], c, 2, { roundness: { type: 2 } }), P(x, y, [[2, 32], [16, 32], [24, 20]], c, 2, { roundness: { type: 2 } }), P(x, y, [[33, 15], [38, 20], [33, 25]], c, 2), E(x - 1, y + 5, 6, 6, c, c, 1), E(x - 1, y + 29, 6, 6, c, c, 1)],
  target: (x, y, c) => [E(x + 2, y + 2, 36, 36, c), E(x + 9, y + 9, 22, 22, c, "#ffc9c9"), E(x + 16, y + 16, 8, 8, c, "#e03131", 1), P(x, y, [[30, 10], [38, 2]], c, 2), P(x, y, [[33, 2], [38, 2], [38, 7]], c, 1.6)],
  idcard: (x, y, c) => [R(x + 1, y + 7, 38, 26, c), E(x + 6, y + 13, 10, 10, c, "#d0bfff", 1.2), P(x, y, [[5, 29], [17, 29]], c, 1.2), P(x, y, [[21, 15], [34, 15]], c, 1.2), P(x, y, [[21, 21], [34, 21]], c, 1.2), P(x, y, [[21, 27], [29, 27]], c, 1.2)],
  siren: (x, y, c) => [PC(x, y, [[10, 30], [10, 18], [13, 11], [20, 8], [27, 11], [30, 18], [30, 30]], c, "#ffc9c9", 1.5, { roundness: { type: 2 } }), R(x + 6, y + 30, 28, 6, c, WHITE, 1.4, false), P(x, y, [[20, 1], [20, 4]], c, 1.6), P(x, y, [[6, 6], [8.5, 8.5]], c, 1.6), P(x, y, [[34, 6], [31.5, 8.5]], c, 1.6)],
  invindex: (x, y, c) => [...[8, 15, 22, 29].flatMap((d) => [R(x + 1, y + d - 2, 4, 4, c, c, 1, false), P(x, y, [[8, d], [22, d]], c, 1.2)]), E(x + 21, y + 17, 13, 13, c, WHITE, 1.8), P(x, y, [[32, 28], [38, 34]], c, 2.4)],
  lbai: (x, y, c) => [...ICONS.lb(x, y, c), PC(x, y, [[33, 0], [34.8, 4.2], [39, 6], [34.8, 7.8], [33, 12], [31.2, 7.8], [27, 6], [31.2, 4.2]], c, "#ffe066", 1.1)],
  fallback: (x, y, c) => [P(x, y, [[2, 20], [14, 20]], c, 2), P(x, y, [[14, 20], [20, 8], [32, 8]], "#868e96", 1.6, { strokeStyle: "dashed" }), P(x, y, [[14, 20], [20, 32], [36, 32]], c, 2), P(x, y, [[31, 27], [36, 32], [31, 37]], c, 2), E(x + 30, y + 4, 8, 8, "#e03131", "#ffc9c9", 1.2)],
  webhook: (x, y, c) => [P(x, y, [[20, 4], [20, 22], [16, 28], [10, 28], [6, 24], [8, 19]], c, 2.4, { roundness: { type: 2 } }), E(x + 16, y + 1, 8, 8, c, WHITE, 1.6), P(x, y, [[24, 30], [36, 30]], c, 1.8), P(x, y, [[32, 26], [36, 30], [32, 34]], c, 1.8)],
  tasks: (x, y, c) => [...[6, 15, 24].map((d, i) => R(x + 2, y + d, 28, 7, c, i === 0 ? "#eebefa" : WHITE, 1.3, false)), P(x, y, [[30, 27.5], [38, 27.5]], c, 1.6), P(x, y, [[35, 24.5], [38, 27.5], [35, 30.5]], c, 1.6), E(x + 30, y + 3, 9, 9, c, c, 1)],
  calendar: (x, y, c) => [R(x + 2, y + 6, 36, 31, c), rect(x + 2, y + 6, 36, 8, { strokeColor: c, backgroundColor: c, strokeWidth: 1, roundness: null }), P(x, y, [[11, 2], [11, 9]], c, 2), P(x, y, [[29, 2], [29, 9]], c, 2), ...[[8, 19], [17, 19], [26, 19], [8, 27], [17, 27]].map(([a, b]) => R(x + a, y + b, 6, 5, c, WHITE, 1, false)), R(x + 26, y + 27, 6, 5, c, "#e03131", 1, false)],
  sandbox: (x, y, c) => [PC(x, y, [[4, 10], [36, 10], [36, 36], [4, 36]], c), P(x, y, [[4, 10], [12, 3], [28, 3], [36, 10]], c, 1.4), T2(x + 9, y + 15, "</>", c, 13)],
  scissors: (x, y, c) => [E(x + 3, y + 24, 12, 12, c), E(x + 25, y + 24, 12, 12, c), P(x, y, [[13, 26], [30, 2]], c, 2), P(x, y, [[27, 26], [10, 2]], c, 2)],
  parse: (x, y, c) => [...ICONS.doc(x - 5, y, c).slice(0, 2), P(x, y, [[22, 20], [30, 20]], c, 1.6), P(x, y, [[27, 17], [30, 20], [27, 23]], c, 1.6), ...[12, 20, 28].map((d) => R(x + 32, y + d - 2.5, 7, 5, c, d === 12 ? "#d8f5a2" : WHITE, 1, false))],
  learncurve: (x, y, c) => [P(x, y, [[3, 3], [3, 37], [38, 37]], c, 1.5), P(x, y, [[6, 33], [12, 30], [17, 22], [23, 14], [30, 9], [37, 7]], "#e64980", 2.2, { roundness: { type: 2 } }), ...[[12, 30], [23, 14], [37, 7]].map(([a, b]) => E(x + a - 2.5, y + b - 2.5, 5, 5, c, WHITE, 1.2))],
  sortarrows: (x, y, c) => [...[[4, 9, 24], [4, 19, 17], [4, 29, 10]].map(([a, b, w]) => R(x + a, y + b - 3, w, 6, c, b === 9 ? "#ffe066" : WHITE, 1.2, false)), P(x, y, [[34, 30], [34, 6]], c, 1.8), P(x, y, [[30, 10], [34, 5], [38, 10]], c, 1.8)],
  spans: (x, y, c) => [...[[2, 8, 34], [7, 17, 18], [12, 26, 10], [26, 26, 12]].map(([a, d, w], i) => R(x + a, y + d - 3, w, 6, c, i === 0 ? "#bac8ff" : WHITE, 1.3, false)), PC(x, y, [[34, 0], [35.6, 3.6], [39, 5], [35.6, 6.4], [34, 10], [32.4, 6.4], [29, 5], [32.4, 3.6]], c, "#ffe066", 1.1)],
  coins: (x, y, c) => [...[30, 24, 18].map((d) => E(x + 3, y + d, 22, 8, c, "#ffe066", 1.3)), E(x + 22, y + 6, 16, 16, c, WHITE, 1.4), T2(x + 26, y + 8, "#", c, 11)],
  policy: (x, y, c) => [...ICONS.doc(x - 3, y, c).slice(0, 2), ...[14, 20].map((d) => P(x, y, [[3, d], [17, d]], c, 1)), PC(x, y, [[30, 18], [39, 21], [38, 30], [30, 38], [22, 30], [21, 21]], c, "#bac8ff", 1.3)],
  leader: (x, y, c) => [P(x, y, [[20, 10], [7, 31]], c, 1.2), P(x, y, [[20, 10], [33, 31]], c, 1.2), P(x, y, [[7, 31], [33, 31]], c, 1.2), E(x + 13, y + 3, 14, 14, c, "#ffe066"), E(x + 1, y + 25, 12, 12, c), E(x + 27, y + 25, 12, 12, c)],
  prompt: (x, y, c) => [R(x + 1, y + 5, 38, 30, c, WHITE, 1.5), P(x, y, [[7, 14], [12, 19], [7, 24]], c, 2), P(x, y, [[16, 25], [26, 25]], c, 2), P(x, y, [[1, 11], [39, 11]], c, 1)],
  files: (x, y, c) => [R(x + 12, y + 1, 24, 30, c, "#e9ecef", 1.2, false), R(x + 8, y + 5, 24, 30, c, "#f8f9fa", 1.2, false), ...ICONS.doc(x - 2, y + 2, c).slice(0, 2).map((e) => ({ ...e }))],
  conveyor: (x, y, c) => [E(x + 2, y + 24, 10, 10, c), E(x + 28, y + 24, 10, 10, c), P(x, y, [[7, 24], [33, 24]], c, 1.5), P(x, y, [[7, 34], [33, 34]], c, 1.5), ...[[6, 13], [16, 13], [26, 13]].map(([a, b], i) => R(x + a, y + b, 8, 8, c, i === 2 ? "#d8f5a2" : WHITE, 1.2, false)), P(x, y, [[30, 6], [36, 6]], c, 1.4)],
  hnsw: (x, y, c) => [...[[6, 34], [6, 22], [6, 10]].map(([a, b], i) => PC(x, y, [[a, b], [a + 28, b], [a + 32, b - 6], [a + 4, b - 6]], c, i === 0 ? WHITE : "#f4fce3", 1.1)), ...[[14, 31], [28, 31], [20, 19], [26, 7]].map(([a, b]) => E(x + a - 2, y + b - 2, 4, 4, c, c, 1)), P(x, y, [[14, 31], [20, 19], [26, 7]], c, 1, { strokeStyle: "dashed" })],
  map: (x, y, c) => [PC(x, y, [[2, 8], [14, 4], [26, 8], [38, 4], [38, 32], [26, 36], [14, 32], [2, 36]], c, "#ebfbee", 1.4), P(x, y, [[14, 4], [14, 32]], c, 1), P(x, y, [[26, 8], [26, 36]], c, 1), PC(x, y, [[20, 28], [15, 20], [15, 15], [20, 11], [25, 15], [25, 20]], "#c92a2a", "#fa5252", 1.2, { roundness: { type: 2 } })],
  bank: (x, y, c) => [PC(x, y, [[20, 2], [38, 12], [2, 12]], c), ...[7, 15, 23, 31].map((a) => R(x + a, y + 15, 3, 15, c, WHITE, 1.2, false)), R(x + 2, y + 32, 36, 5, c, WHITE, 1.4, false)],
  send: (x, y, c) => [PC(x, y, [[2, 18], [38, 3], [28, 37], [19, 23]], c), P(x, y, [[19, 23], [38, 3]], c, 1.2)],
  phonebell: (x, y, c) => [R(x + 3, y + 2, 18, 36, c), P(x, y, [[9, 33], [15, 33]], c, 1.4), PC(x, y, [[31, 9], [36, 12], [37, 20], [40, 23], [22, 23], [25, 20], [26, 12]], c, "#ffe066", 1.3, { roundness: { type: 2 } }), E(x + 29, y + 24, 4, 4, c, c, 1)],
});
Object.assign(ICONS, {
  quote: (x, y, c) => [R(x + 1, y + 4, 38, 26, c), PC(x, y, [[8, 30], [8, 37], [15, 30]], c, WHITE, 1.4), T2(x + 7, y + 3, "“”", c, 24, 2)],
  clipboard: (x, y, c) => [R(x + 6, y + 4, 28, 34, c), R(x + 14, y + 1, 12, 7, c, "#e9ecef", 1.3), P(x, y, [[12, 23], [17, 28], [28, 16]], "#2f9e44", 2.6)],
});

// ---------- v1.4 polish: break visual near-duplicates ----------
Object.assign(ICONS, {
  sensor: (x, y, c) => [E(x + 15, y + 22, 10, 10, c, c), ...[[9, 5], [4, 10]].flatMap(([r, w]) => [
    P(x, y, [[20 - r - 2, 22 - r + 2], [20 - r + 3, 22 - r - 3], [20, 22 - r - 4], [20 + r - 3, 22 - r - 3], [20 + r + 2, 22 - r + 2]], c, 1.8, { roundness: { type: 2 } })]),
    P(x, y, [[20, 32], [20, 38]], c, 2), P(x, y, [[13, 38], [27, 38]], c, 2)],
  waveform: (x, y, c) => [E(x + 2, y + 2, 36, 36, c, WHITE, 1.5), ...[[10, 6], [15, 12], [20, 18], [25, 12], [30, 6]].map(([a, h]) => P(x, y, [[a, 20 - h / 2], [a, 20 + h / 2]], c, 2.5))],
  stt: (x, y, c) => [R(x + 3, y + 3, 10, 18, c, WHITE, 1.8), P(x, y, [[0, 14], [2, 22], [8, 25], [14, 22], [16, 14]], c, 1.6, { roundness: { type: 2 } }), P(x, y, [[8, 25], [8, 31]], c, 1.6),
    P(x, y, [[19, 15], [24, 15]], c, 1.6), P(x, y, [[22, 12], [25, 15], [22, 18]], c, 1.6), R(x + 27, y + 6, 12, 18, c, WHITE, 1.2, false), P(x, y, [[30, 11], [36, 11]], c, 1), P(x, y, [[30, 15], [36, 15]], c, 1), P(x, y, [[30, 19], [34, 19]], c, 1)],
  tts: (x, y, c) => [T2(x - 1, y + 10, "Aa", c, 15, 2), P(x, y, [[19, 18], [23, 18]], c, 1.6), P(x, y, [[21, 15], [24, 18], [21, 21]], c, 1.6),
    PC(x, y, [[26, 14], [30, 14], [35, 9], [35, 27], [30, 22], [26, 22]], c, WHITE, 1.5), P(x, y, [[38, 13], [40, 18], [38, 23]], c, 1.4, { roundness: { type: 2 } })],
  smarttv: (x, y, c) => [R(x + 1, y + 7, 38, 25, c, WHITE, 2, false), P(x, y, [[13, 1], [20, 7], [27, 1]], c, 1.6), PC(x, y, [[16, 14], [26, 19.5], [16, 25]], c, c, 1), P(x, y, [[12, 36], [28, 36]], c, 2)],
  cicd2: (x, y, c) => [P(x, y, [[20, 20], [14, 12], [6, 11], [2, 20], [6, 29], [14, 28], [20, 20], [26, 12], [34, 11], [38, 20], [34, 29], [26, 28], [20, 20]], c, 2.2, { roundness: { type: 2 } }),
    P(x, y, [[30, 7], [34, 11], [30, 15]], c, 2)],
  conveyor2: (x, y, c) => [R(x, y + 26, 40, 10, c, WHITE, 1.6), E(x + 3, y + 28, 6, 6, c, c, 1), E(x + 31, y + 28, 6, 6, c, c, 1),
    R(x + 2, y + 12, 10, 12, c, WHITE, 1.4, false), R(x + 15, y + 12, 10, 12, c, WHITE, 1.4, false), R(x + 28, y + 12, 10, 12, c, "#d8f5a2", 1.4, false),
    P(x, y, [[4, 16], [10, 16]], c, 1), P(x, y, [[4, 19], [9, 19]], c, 1), ...[0, 3, 6].map((o) => E(x + 17 + o, y + 16, 2.2, 2.2, c, c, 0.5)), P(x, y, [[8, 5], [32, 5]], c, 1.6), P(x, y, [[28, 2], [32, 5], [28, 8]], c, 1.6)],
});
Object.assign(ICONS, {
  semcache: (x, y, c) => [PC(x, y, [[2, 4], [30, 4], [30, 24], [12, 24], [6, 30], [6, 24], [2, 24]], c, WHITE, 1.6),
    PC(x, y, [[22, 10], [15, 22], [21, 22], [18, 34], [28, 19], [22, 19], [26, 10]], c, "#ffec99", 1.4), P(x, y, [[34, 2], [34, 10]], c, 1.4), P(x, y, [[30, 6], [38, 6]], c, 1.4)],
});
Object.assign(ICONS, {
  tsdb: (x, y, c) => [...miniDb(x + 2, y + 4, c, 24, 32), P(x, y, [[22, 34], [28, 24], [33, 28], [39, 14]], c, 2), E(x + 37, y + 12, 4, 4, c, c, 1)],
  mcpserver: (x, y, c) => [R(x + 2, y + 18, 36, 9, c, WHITE, 1.5, false), R(x + 2, y + 29, 36, 9, c, WHITE, 1.5, false), E(x + 30, y + 21, 3, 3, c, c, 1), E(x + 30, y + 32, 3, 3, c, c, 1),
    P(x, y, [[15, 1], [15, 7]], c, 2.2), P(x, y, [[25, 1], [25, 7]], c, 2.2), R(x + 11, y + 7, 18, 8, c, WHITE, 1.5), P(x, y, [[20, 15], [20, 18]], c, 2)],
  kg: (x, y, c) => [P(x, y, [[8, 10], [30, 8], [20, 22], [8, 10]], c, 1.3), P(x, y, [[20, 22], [10, 34], [32, 32], [20, 22]], c, 1.3), P(x, y, [[30, 8], [32, 32]], c, 1.3),
    E(x + 3, y + 5, 10, 10, c, "#d8f5a2", 1.5), E(x + 25, y + 3, 10, 10, c, WHITE, 1.5), E(x + 15, y + 17, 10, 10, c, c, 1.5), E(x + 5, y + 29, 10, 10, c, WHITE, 1.5), E(x + 27, y + 27, 10, 10, c, "#d8f5a2", 1.5)],
  agentsvc: (x, y, c) => [...ICONS.robot(x - 3, y, c), R(x + 26, y + 24, 14, 14, c, WHITE, 1.2), P(x, y, [[29, 31], [32, 34], [37, 28]], c, 1.6)],
});
Object.assign(ICONS, {
  computeruse: (x, y, c) => [R(x + 1, y + 3, 36, 24, c, WHITE, 1.8, false), P(x, y, [[19, 27], [19, 33]], c, 1.8), P(x, y, [[11, 34], [27, 34]], c, 1.8),
    PC(x, y, [[22, 12], [22, 30], [26.5, 25.5], [30, 33], [33, 31.5], [29.5, 24.5], [35, 24]], c, "#ffd43b", 1.3), E(x + 6, y + 8, 5, 5, c, c, 1), P(x, y, [[6, 18], [16, 18]], c, 1.2)],
});
const BOLT = (x, y, c, fill = "#ffd43b") => PC(x, y, [[8, 0], [0, 10], [6, 10], [3, 18], [12, 7], [6, 7]], c, fill, 1.2);
Object.assign(ICONS, {
  mesh: (x, y, c) => [P(x, y, [[13, 9], [27, 9]], c, 1.2), P(x, y, [[9, 14], [17, 29]], c, 1.2), P(x, y, [[31, 14], [23, 29]], c, 1.2),
    R(x + 1, y + 3, 13, 11, c, WHITE, 1.5), R(x + 26, y + 3, 13, 11, c, WHITE, 1.5), R(x + 13, y + 26, 14, 11, c, WHITE, 1.5),
    R(x + 10, y + 6, 5, 5, c, c, 1, false), R(x + 25, y + 6, 5, 5, c, c, 1, false), R(x + 17.5, y + 23, 5, 5, c, c, 1, false)],
  dlock: (x, y, c) => [P(x, y, [[9, 17], [9, 10], [13, 4], [20, 4], [24, 10], [24, 17]], c, 2.2, { roundness: { type: 2 } }), R(x + 3, y + 17, 27, 20, c, WHITE, 1.5),
    E(x + 13, y + 23, 6, 6, c, c, 1), E(x + 25, y + 22, 14, 14, c, "#fff3bf", 1.4), P(x, y, [[32, 25], [32, 29], [35, 31]], c, 1.4)],
  autoscale: (x, y, c) => [R(x + 1, y + 20, 11, 17, c, WHITE, 1.5), R(x + 14, y + 14, 11, 23, c, WHITE, 1.5), R(x + 27, y + 24, 11, 13, c, WHITE, 1.2, true),
    P(x, y, [[32, 19], [32, 3]], c, 2), P(x, y, [[27, 8], [32, 2], [37, 8]], c, 2)],
  edgefn: (x, y, c) => [E(x + 1, y + 1, 38, 38, c, WHITE, 1.5), P(x, y, [[1, 20], [39, 20]], c, 1), P(x, y, [[20, 1], [20, 39]], c, 1, { opacity: 40 }),
    E(x + 10, y + 10, 20, 20, c, "#e3fafc", 1.2), P(x, y, [[14, 27], [20, 16], [17.5, 12]], c, 2.2), P(x, y, [[20, 16], [26, 27]], c, 2.2)],
  olap: (x, y, c) => [R(x + 2, y + 24, 7, 13, c, WHITE, 1.4, false), R(x + 11, y + 16, 7, 21, c, "#d3f9d8", 1.4, false), R(x + 20, y + 8, 7, 29, c, WHITE, 1.4, false),
    P(x, y, [[0, 38], [30, 38]], c, 1.5), BOLT(x + 28, y + 2, c)],
  lakehouse: (x, y, c) => [PC(x, y, [[3, 17], [20, 3], [37, 17]], c, "#d3f9d8", 1.5), R(x + 7, y + 17, 26, 12, c, WHITE, 1.5, false), R(x + 17, y + 21, 6, 8, c, c, 1, false),
    P(x, y, [[2, 33], [8, 31], [14, 33], [20, 31], [26, 33], [32, 31], [38, 33]], c, 1.5, { roundness: { type: 2 } }), P(x, y, [[6, 38], [12, 36], [18, 38], [24, 36], [30, 38], [34, 36]], c, 1.2, { roundness: { type: 2 } })],
  bloom: (x, y, c) => [E(x + 16, y + 1, 8, 8, c, c, 1), P(x, y, [[20, 9], [7, 25]], c, 1.2), P(x, y, [[20, 9], [20, 25]], c, 1.2), P(x, y, [[20, 9], [33, 25]], c, 1.2),
    ...[0, 1, 2, 3, 4, 5].map((i) => R(x + 1 + i * 6.4, y + 26, 6.4, 9, c, [1, 3, 5].includes(i) ? c : WHITE, 1.2, false))],
  promptcache: (x, y, c) => [R(x + 2, y + 3, 25, 33, c, WHITE, 1.5), ...[10, 16, 22].map((a) => P(x, y, [[7, a], [22, a]], c, 1.2)), P(x, y, [[7, 28], [16, 28]], c, 1.2),
    E(x + 20, y + 18, 19, 19, c, "#fff0f6", 1.4), BOLT(x + 24, y + 19, c)],
  batchinf: (x, y, c) => [R(x + 1, y + 14, 22, 22, c, WHITE, 1.3), R(x + 6, y + 9, 22, 22, c, WHITE, 1.3), R(x + 11, y + 4, 22, 22, c, WHITE, 1.5),
    PC(x, y, [[22, 8], [24, 13], [29, 15], [24, 17], [22, 22], [20, 17], [15, 15], [20, 13]], c, "#ffe066", 1.2), P(x, y, [[30, 32], [38, 32]], c, 1.6), P(x, y, [[35, 29], [38, 32], [35, 35]], c, 1.6)],
  skills: (x, y, c) => [PC(x, y, [[6, 2], [26, 2], [33, 9], [33, 38], [6, 38]], c, WHITE, 1.5), P(x, y, [[26, 2], [26, 9], [33, 9]], c, 1.2),
    ...[14, 19].map((a) => P(x, y, [[11, a], [28, a]], c, 1.2)), PC(x, y, [[19, 23], [21, 28], [26, 28], [22, 31], [23.5, 36], [19, 33], [14.5, 36], [16, 31], [12, 28], [17, 28]], c, "#ffe066", 1.1)],
  idem: (x, y, c) => [E(x + 2, y + 2, 36, 36, c, WHITE, 1.5), E(x + 7, y + 7, 26, 26, c, "#f3f0ff", 1), T2(x + 11, y + 13, "1x", c, 13)],
});
Object.assign(ICONS, {
  answereng: (x, y, c) => [R(x + 1, y + 3, 30, 22, c, WHITE, 1.5), P(x, y, [[8, 25], [6, 32], [14, 25]], c, 1.5), ...[10, 15, 20].map((a) => P(x, y, [[6, a], [22, a - 0]], c, 1.1)),
    E(x + 24, y + 22, 15, 15, c, "#fff0f6", 1.3), P(x, y, [[28, 30], [30.5, 32.5], [35, 27]], c, 1.5)],
  lateint: (x, y, c) => [...[3, 13, 23, 33].map((a) => R(x + a, y + 3, 6, 6, c, "#d8f5a2", 1.1, false)), ...[3, 13, 23, 33].map((a) => R(x + a, y + 31, 6, 6, c, WHITE, 1.1, false)),
    P(x, y, [[6, 9], [16, 31]], c, 1), P(x, y, [[16, 9], [6, 31]], c, 1), P(x, y, [[26, 9], [36, 31]], c, 1.6), P(x, y, [[36, 9], [26, 31]], c, 1), P(x, y, [[6, 9], [26, 31]], c, 1, { opacity: 50 })],
  browserfarm: (x, y, c) => [R(x + 9, y + 1, 30, 20, c, WHITE, 1.2, false), R(x + 5, y + 7, 30, 20, c, WHITE, 1.3, false), R(x + 1, y + 13, 30, 22, c, WHITE, 1.5, false), P(x, y, [[1, 19], [31, 19]], c, 1.2),
    E(x + 4, y + 15, 2.5, 2.5, c, c, 1), E(x + 8, y + 15, 2.5, 2.5, c, c, 1), P(x, y, [[10, 30], [14, 25], [18, 28], [24, 22]], c, 1.4)],
});

// AI tutor blocks (v1.6): WebRTC SFU, turn detector, realtime sync, generative UI, spaced repetition, learner model.
Object.assign(ICONS, {
  sfu: (x, y, c) => [P(x, y, [[20, 20], [5, 5]], c, 1.3), P(x, y, [[20, 20], [35, 5]], c, 1.3), P(x, y, [[20, 20], [5, 35]], c, 1.3), P(x, y, [[20, 20], [35, 35]], c, 1.3),
    E(x, y, 9, 9, c, "#d0ebff", 1.2), E(x + 31, y, 9, 9, c, "#d0ebff", 1.2), E(x, y + 31, 9, 9, c, "#d0ebff", 1.2), E(x + 31, y + 31, 9, 9, c, "#d0ebff", 1.2), R(x + 12, y + 12, 16, 16, c, WHITE, 1.6, false), P(x, y, [[16, 20], [24, 20]], c, 1.4)],
  vad: (x, y, c) => [...[[2, 16, 8], [8, 10, 20], [14, 6, 28], [20, 12, 16]].map(([a, b, h]) => R(x + a, y + b, 4, h, c, "#c5f6fa", 1.1, false)),
    P(x, y, [[27, 4], [27, 36]], c, 1.4, { strokeStyle: "dashed" }), R(x + 31, y + 15, 3, 10, c, c, 1, false), R(x + 36, y + 15, 3, 10, c, c, 1, false)],
  crdt: (x, y, c) => [R(x + 1, y + 6, 22, 20, c, WHITE, 1.4, false), R(x + 17, y + 14, 22, 20, c, "#e5dbff", 1.4, false),
    PC(x, y, [[6, 10], [6, 19], [8.5, 16.5], [11, 21], [12.5, 20.3], [10, 15.5], [13.5, 15.5]], c, "#ffe066", 1), PC(x, y, [[29, 19], [29, 28], [31.5, 25.5], [34, 30], [35.5, 29.3], [33, 24.5], [36.5, 24.5]], c, "#96f2d7", 1),
    P(x, y, [[8, 2], [30, 2], [34, 6]], c, 1.2, { roundness: { type: 2 } }), P(x, y, [[31, 6], [34, 6], [34, 3]], c, 1.2)],
  genui: (x, y, c) => [R(x + 1, y + 6, 32, 30, c, WHITE, 1.5, false), P(x, y, [[1, 12], [33, 12]], c, 1.2), R(x + 5, y + 16, 11, 8, c, "#d3f9d8", 1, false), R(x + 19, y + 16, 10, 16, c, "#d0ebff", 1, false), R(x + 5, y + 27, 11, 5, c, "#fff3bf", 1, false),
    PC(x, y, [[34, 0], [35.8, 4.2], [40, 6], [35.8, 7.8], [34, 12], [32.2, 7.8], [28, 6], [32.2, 4.2]], c, "#ffe066", 1.1)],
  fsrs: (x, y, c) => [P(x, y, [[3, 3], [3, 37], [39, 37]], c, 1.3), P(x, y, [[5, 8], [9, 22], [13, 26]], c, 1.6, { roundness: { type: 2 } }), P(x, y, [[13, 8], [18, 18], [23, 21]], c, 1.6, { roundness: { type: 2 } }), P(x, y, [[23, 8], [30, 14], [37, 16]], c, 1.6, { roundness: { type: 2 } }),
    E(x + 11, y + 6, 4, 4, c, "#ff8787", 1), E(x + 21, y + 6, 4, 4, c, "#ff8787", 1), P(x, y, [[13, 26], [13, 8]], c, 1, { strokeStyle: "dashed" }), P(x, y, [[23, 21], [23, 8]], c, 1, { strokeStyle: "dashed" })],
  learner: (x, y, c) => [E(x + 3, y + 3, 12, 12, c, "#ffec99", 1.4), PC(x, y, [[1, 33], [2, 23], [9, 18], [16, 23], [17, 33]], c, WHITE, 1.4, { roundness: { type: 2 } }),
    R(x + 22, y + 26, 4, 10, c, "#b2f2bb", 1, false), R(x + 28, y + 19, 4, 17, c, "#8ce99a", 1, false), R(x + 34, y + 10, 4, 26, c, "#51cf66", 1, false), P(x, y, [[20, 37], [40, 37]], c, 1.2)],
});

// 28 Oct: SSR web app, typed classifier, visual renderer, agent harness, error tracking, uptime.
Object.assign(ICONS, {
  ssr: (x, y, c) => [R(x + 1, y + 8, 14, 24, c, "#e7f5ff", 1.4, false), P(x, y, [[4, 14], [12, 14]], c, 1.1), P(x, y, [[4, 19], [12, 19]], c, 1.1), P(x, y, [[16, 20], [22, 20]], c, 1.5, { endArrowhead: "arrow" }),
    R(x + 23, y + 6, 17, 28, c, WHITE, 1.4, false), R(x + 26, y + 10, 11, 6, c, "#d3f9d8", 1, false), P(x, y, [[26, 21], [37, 21]], c, 1), P(x, y, [[26, 25], [35, 25]], c, 1), P(x, y, [[26, 29], [33, 29]], c, 1)],
  classify: (x, y, c) => [R(x + 1, y + 14, 10, 12, c, "#fff3bf", 1.3, false), P(x, y, [[11, 20], [17, 8]], c, 1.2), P(x, y, [[11, 20], [17, 20]], c, 1.2), P(x, y, [[11, 20], [17, 32]], c, 1.2),
    R(x + 17, y + 3, 18, 9, c, "#b2f2bb", 1.2, false), R(x + 17, y + 16, 12, 8, c, WHITE, 1.2, false), R(x + 17, y + 28, 8, 8, c, WHITE, 1.2, false), P(x, y, [[36, 6], [38, 9], [40, 4]], c, 1.4)],
  render3d: (x, y, c) => [PC(x, y, [[12, 6], [26, 2], [38, 8], [24, 12]], c, "#e5dbff", 1.3), PC(x, y, [[12, 6], [24, 12], [24, 28], [12, 22]], c, "#d0bfff", 1.3), PC(x, y, [[24, 12], [38, 8], [38, 24], [24, 28]], c, "#b197fc", 1.3),
    P(x, y, [[2, 38], [2, 26]], c, 1.2, { endArrowhead: "arrow" }), P(x, y, [[2, 38], [14, 38]], c, 1.2, { endArrowhead: "arrow" }), P(x, y, [[18, 36], [24, 32], [30, 35], [38, 30]], c, 1.4, { roundness: { type: 2 } })],
  harness: (x, y, c) => [R(x + 1, y + 1, 38, 38, c, "transparent", 1.2, true), R(x + 11, y + 9, 18, 14, c, "#ffd8a8", 1.4, true), E(x + 15, y + 13, 3, 3, c, c, 1), E(x + 22, y + 13, 3, 3, c, c, 1), P(x, y, [[20, 5], [20, 9]], c, 1.2),
    R(x + 5, y + 27, 8, 7, c, "#d0ebff", 1, false), R(x + 16, y + 27, 8, 7, c, "#d3f9d8", 1, false), R(x + 27, y + 27, 8, 7, c, "#fff3bf", 1, false), P(x, y, [[20, 23], [9, 27]], c, 1), P(x, y, [[20, 23], [20, 27]], c, 1), P(x, y, [[20, 23], [31, 27]], c, 1)],
  bugtrack: (x, y, c) => [E(x + 6, y + 10, 16, 22, c, "#ffc9c9", 1.4), E(x + 9, y + 3, 10, 9, c, "#ffa8a8", 1.3), P(x, y, [[14, 12], [14, 32]], c, 1),
    P(x, y, [[6, 16], [1, 13]], c, 1.2), P(x, y, [[6, 22], [1, 22]], c, 1.2), P(x, y, [[7, 28], [2, 32]], c, 1.2), P(x, y, [[22, 16], [26, 13]], c, 1.2), P(x, y, [[22, 22], [26, 22]], c, 1.2), P(x, y, [[21, 28], [25, 32]], c, 1.2),
    R(x + 28, y + 8, 12, 26, c, WHITE, 1.2, false), P(x, y, [[30, 13], [38, 13]], c, 1), P(x, y, [[30, 18], [37, 18]], c, 1), P(x, y, [[30, 23], [38, 23]], c, 1), P(x, y, [[30, 28], [35, 28]], c, 1)],
  uptime: (x, y, c) => [R(x + 1, y + 4, 38, 32, c, WHITE, 1.4, true), P(x, y, [[4, 22], [12, 22], [16, 12], [21, 30], [25, 18], [28, 22], [36, 22]], c, 1.6),
    E(x + 31, y + 6, 6, 6, c, "#51cf66", 1)],
});

// 28 Nov: storage internals blocks (Consistent Hash Ring, Quorum Replication, Write-Ahead Log, Presigned Upload URL).
Object.assign(ICONS, {
  quorum: (x, y, c) => [E(x + 14, y + 1, 10, 10, c, "#fff3bf", 1.3), ...[[2, 26], [14, 26], [26, 26]].map(([px, py], k) => R(x + px, y + py, 10, 10, c, k < 2 ? "#d3f9d8" : WHITE, 1.2, true)),
    P(x, y, [[17, 11], [7, 26]], c, 1.3, { endArrowhead: "arrow" }), P(x, y, [[19, 11], [19, 26]], c, 1.3, { endArrowhead: "arrow" }), P(x, y, [[21, 11], [31, 26]], c, 1.1, { strokeStyle: "dashed", endArrowhead: "arrow" }),
    T2(x + 26, y + 13, "2/3", c, 7, 3)],
  wal: (x, y, c) => [R(x + 1, y + 2, 24, 34, c, WHITE, 1.3, false), ...[8, 14, 20, 26].map((v, k) => P(x, y, [[4, v], [k === 3 ? 14 : 22, v]], c, 1)), R(x + 3, y + 29, 20, 5, c, "#ffd8a8", 1, false),
    P(x, y, [[25, 31], [30, 31]], c, 1.3, { endArrowhead: "arrow" }), PC(x, y, [[30, 26], [38, 26], [38, 36], [30, 36]], c, "#d0ebff", 1.2), P(x, y, [[29, 6], [37, 6]], c, 1.6, { endArrowhead: "arrow" }), T2(x + 28, y + 9, "seq", c, 6, 3)],
  hashring: (x, y, c) => [E(x + 3, y + 3, 32, 32, c, WHITE, 1.5),
    ...[[35, 19], [27, 32.9], [11, 32.9], [3, 19], [11, 5.1], [27, 5.1]].map(([px, py], k) => E(x + px - 3.5, y + py - 3.5, 7, 7, c, ["#d0ebff", "#d3f9d8", "#ffd8a8"][k % 3], 1.2)),
    E(x + 16.5, y + 16.5, 5, 5, c, "#fff3bf", 1.1), P(x, y, [[21, 17], [25, 9.5]], c, 1.2, { endArrowhead: "arrow" })],
  presign: (x, y, c) => [R(x + 1, y + 3, 22, 12, c, "#fff3bf", 1.3, true), T2(x + 3.5, y + 5, "URL", c, 7, 3), E(x + 26, y + 2, 12, 12, c, WHITE, 1.2), P(x, y, [[32, 4.5], [32, 8], [35, 9.5]], c, 1.1),
    R(x + 2, y + 20, 10, 16, c, WHITE, 1.3, true), P(x, y, [[13, 27], [19, 27]], c, 1.4, { endArrowhead: "arrow" }),
    PC(x, y, [[20, 21], [38, 21], [35, 37], [23, 37]], c, "#d0ebff", 1.4), P(x, y, [[20, 21], [29, 24.5], [38, 21]], c, 1)],
});

// 21 Nov: coding-agent blocks (Git Worktree, Code Search Index, AGENTS.md Rules File, Preview Environment).
Object.assign(ICONS, {
  worktree: (x, y, c) => [E(x + 3, y + 3, 7, 7, c, "#ffd8a8", 1.2), P(x, y, [[6.5, 10], [6.5, 34]], c, 1.6), P(x, y, [[6.5, 16], [14, 16], [20, 10]], c, 1.4, { roundness: { type: 2 } }), P(x, y, [[6.5, 24], [14, 24], [20, 30]], c, 1.4, { roundness: { type: 2 } }),
    R(x + 20, y + 3, 17, 13, c, "#d3f9d8", 1.2, true), R(x + 20, y + 24, 17, 13, c, "#d0ebff", 1.2, true), P(x, y, [[23, 8], [34, 8]], c, 1), P(x, y, [[23, 11.5], [30, 11.5]], c, 1), P(x, y, [[23, 29], [34, 29]], c, 1), P(x, y, [[23, 32.5], [30, 32.5]], c, 1), E(x + 3, y + 31, 7, 7, c, WHITE, 1.2)],
  codeidx: (x, y, c) => [R(x + 1, y + 2, 24, 30, c, WHITE, 1.3, false), T2(x + 4, y + 5, "</>", c, 9, 3), P(x, y, [[4, 19], [18, 19]], c, 1), P(x, y, [[4, 24], [14, 24]], c, 1), P(x, y, [[4, 28], [20, 28]], c, 1),
    E(x + 17, y + 16, 15, 15, c, "#fff3bf", 1.6), P(x, y, [[30, 29], [38, 37]], c, 2.4), T2(x + 20, y + 19, "lim", c, 6, 3)],
  mergeq: (x, y, c) => [...[4, 14, 24].map((v, k) => R(x + v, y + 3, 8, 10, c, ["#d3f9d8", "#d3f9d8", "#fff3bf"][k], 1.1, true)), P(x, y, [[2, 18], [36, 18]], c, 1, { strokeStyle: "dashed" }),
    P(x, y, [[8, 13], [8, 24], [20, 32]], c, 1.4, { roundness: { type: 2 } }), P(x, y, [[18, 13], [18, 24], [20, 32]], c, 1.4, { roundness: { type: 2 } }), P(x, y, [[28, 13], [28, 24], [20, 32]], c, 1.4, { roundness: { type: 2 } }),
    P(x, y, [[20, 32], [36, 32]], c, 2, { endArrowhead: "arrow" }), E(x + 17, y + 29, 6, 6, c, "#b2f2bb", 1.2)],
  previewenv: (x, y, c) => [R(x + 1, y + 3, 30, 24, c, WHITE, 1.4, true), P(x, y, [[1, 9], [31, 9]], c, 1), E(x + 3.5, y + 5, 2.5, 2.5, c, "#ffc9c9", 0.8), E(x + 7, y + 5, 2.5, 2.5, c, "#ffec99", 0.8), E(x + 10.5, y + 5, 2.5, 2.5, c, "#b2f2bb", 0.8),
    P(x, y, [[6, 15], [20, 15]], c, 1), P(x, y, [[6, 20], [16, 20]], c, 1), E(x + 22, y + 20, 16, 16, c, "#d0ebff", 1.4), P(x, y, [[30, 23], [30, 28], [34, 30]], c, 1.3), P(x, y, [[6, 33], [18, 33]], c, 1.2, { strokeStyle: "dashed" })],
});

// 14 Nov: observability + security blocks (OTel Collector, SLO / Error Budget, Audit Log, Policy Engine).
Object.assign(ICONS, {
  otelcol: (x, y, c) => [R(x + 1, y + 4, 8, 7, c, "#d0ebff", 1.1, false), R(x + 1, y + 16, 8, 7, c, "#d3f9d8", 1.1, false), R(x + 1, y + 28, 8, 7, c, "#fff3bf", 1.1, false),
    P(x, y, [[9, 8], [14, 16]], c, 1), P(x, y, [[9, 20], [14, 20]], c, 1), P(x, y, [[9, 32], [14, 24]], c, 1),
    R(x + 14, y + 10, 14, 20, c, WHITE, 1.4, true), P(x, y, [[18, 14], [18, 26]], c, 1), P(x, y, [[21, 14], [21, 26]], c, 1), P(x, y, [[24, 14], [24, 26]], c, 1),
    P(x, y, [[28, 16], [34, 9]], c, 1.2, { endArrowhead: "arrow" }), P(x, y, [[28, 24], [34, 31]], c, 1.2, { endArrowhead: "arrow" }), E(x + 34, y + 3, 5, 5, c, "#bac8ff", 1), E(x + 34, y + 31, 5, 5, c, "#bac8ff", 1)],
  slogauge: (x, y, c) => [P(x, y, [[3, 26], [5, 17], [11, 10], [20, 7], [29, 10], [35, 17], [37, 26]], c, 2, { roundness: { type: 2 } }), P(x, y, [[29, 10], [35, 17], [37, 26]], c, 3.2, { strokeColor: "#e03131", roundness: { type: 2 } }),
    P(x, y, [[20, 26], [12, 14]], c, 1.6), E(x + 18, y + 24, 4, 4, c, c, 1), R(x + 3, y + 31, 34, 6, c, WHITE, 1.2, false), R(x + 3, y + 31, 22, 6, c, "#b2f2bb", 0.8, false)],
  auditlog: (x, y, c) => [R(x + 1, y + 2, 26, 34, c, WHITE, 1.4, false), ...[8, 14, 20, 26].map(v => P(x, y, [[4, v], [6, v]], c, 1.2)), ...[8, 14, 20, 26].map((v, i) => P(x, y, [[9, v], [i % 2 ? 20 : 23, v]], c, 1)),
    P(x, y, [[4, 31], [24, 31]], c, 1, { strokeStyle: "dashed" }), R(x + 25, y + 22, 14, 12, c, "#ffd8a8", 1.3, true), P(x, y, [[28, 22], [28, 18], [32, 15], [36, 18], [36, 22]], c, 1.3, { roundness: { type: 2 } })],
  opa: (x, y, c) => [P(x, y, [[1, 20], [9, 20]], c, 1.2, { endArrowhead: "arrow" }), PC(x, y, [[19, 6], [30, 20], [19, 34], [8, 20]], c, "#e5dbff", 1.4), T2(x + 15, y + 13, "?", c, 12, 2),
    P(x, y, [[30, 20], [33, 12]], c, 1.1), P(x, y, [[30, 20], [33, 28]], c, 1.1), E(x + 32, y + 5, 7, 7, c, "#b2f2bb", 1.1), E(x + 32, y + 27, 7, 7, c, "#ffc9c9", 1.1),
    P(x, y, [[34, 8.5], [35.3, 10], [37.5, 7]], c, 1), P(x, y, [[34, 29], [37, 32]], c, 1), P(x, y, [[37, 29], [34, 32]], c, 1)],
});

// 29 Oct: production agent blocks (context compaction, agent filesystem, context hub, run config, channels, auth handler, credential broker, agent eval harness).
Object.assign(ICONS, {
  compact: (x, y, c) => [R(x + 1, y + 2, 16, 36, c, WHITE, 1.3, false), ...[7, 12, 17, 22, 27, 32].map(v => P(x, y, [[4, v], [14, v]], c, 1)), P(x, y, [[19, 20], [25, 20]], c, 1.6, { endArrowhead: "arrow" }),
    R(x + 27, y + 12, 12, 16, c, "#d3f9d8", 1.3, false), P(x, y, [[30, 17], [36, 17]], c, 1), P(x, y, [[30, 22], [35, 22]], c, 1)],
  agentfs: (x, y, c) => [PC(x, y, [[1, 8], [13, 8], [16, 12], [39, 12], [39, 36], [1, 36]], c, "#fff3bf", 1.4), R(x + 6, y + 16, 9, 12, c, WHITE, 1, false), R(x + 18, y + 16, 9, 12, c, WHITE, 1, false), R(x + 30, y + 16, 6, 12, c, "#d0ebff", 1, false),
    P(x, y, [[8, 20], [13, 20]], c, 0.9), P(x, y, [[8, 24], [12, 24]], c, 0.9), P(x, y, [[20, 20], [25, 20]], c, 0.9), P(x, y, [[20, 24], [24, 24]], c, 0.9)],
  ctxhub: (x, y, c) => [E(x + 14, y + 13, 12, 12, c, "#e5dbff", 1.4), ...[[20, 2], [4, 30], [36, 30]].map(([a, b]) => E(x + a - 4, y + b - 2, 8, 8, c, WHITE, 1.2)), P(x, y, [[20, 13], [20, 6]], c, 1.1), P(x, y, [[16, 23], [6, 29]], c, 1.1), P(x, y, [[24, 23], [34, 29]], c, 1.1),
    R(x + 30, y + 0, 10, 6, c, "#ffd8a8", 0.9, false)],
  runcfg: (x, y, c) => [R(x + 1, y + 4, 26, 32, c, WHITE, 1.3, false), P(x, y, [[5, 11], [14, 11]], c, 1), P(x, y, [[5, 18], [18, 18]], c, 1), P(x, y, [[5, 25], [12, 25]], c, 1), E(x + 16, y + 9, 4, 4, c, "#4dabf7", 1), E(x + 20, y + 16, 4, 4, c, "#69db7c", 1),
    E(x + 26, y + 20, 13, 13, c, "#ffec99", 1.3), P(x, y, [[30.5, 24], [30.5, 30], [35.5, 27], [30.5, 24]], c, 1.1)],
  channels: (x, y, c) => [R(x + 1, y + 2, 15, 11, c, "#d0ebff", 1.2, true), R(x + 1, y + 15, 15, 11, c, "#d3f9d8", 1.2, true), R(x + 1, y + 28, 15, 11, c, "#ffe3e3", 1.2, true),
    P(x, y, [[16, 7], [26, 20]], c, 1.1), P(x, y, [[16, 20], [26, 20]], c, 1.1), P(x, y, [[16, 33], [26, 20]], c, 1.1), E(x + 26, y + 13, 13, 13, c, "#e5dbff", 1.4)],
  principal: (x, y, c) => [E(x + 4, y + 4, 12, 12, c, "#ffec99", 1.3), PC(x, y, [[2, 34], [3, 24], [10, 19], [17, 24], [18, 34]], c, WHITE, 1.3, { roundness: { type: 2 } }),
    P(x, y, [[20, 20], [26, 20]], c, 1.5, { endArrowhead: "arrow" }), R(x + 27, y + 10, 12, 20, c, "#e7f5ff", 1.2, false), P(x, y, [[29, 15], [37, 15]], c, 1), P(x, y, [[29, 20], [36, 20]], c, 1), P(x, y, [[29, 25], [35, 25]], c, 1)],
  credbroker: (x, y, c) => [R(x + 10, y + 14, 20, 22, c, "#e9ecef", 1.4, true), P(x, y, [[14, 14], [14, 9], [20, 4], [26, 9], [26, 14]], c, 1.4, { roundness: { type: 2 } }),
    E(x + 17, y + 20, 6, 6, c, c, 1), P(x, y, [[20, 26], [20, 31]], c, 1.4), E(x + 0, y + 26, 9, 9, c, "#ffec99", 1.1), E(x + 31, y + 26, 9, 9, c, "#d0bfff", 1.1)],
  microvm: (x, y, c) => [R(x + 1, y + 1, 38, 38, c, "#f1f3f5", 1.4, false), R(x + 6, y + 6, 28, 28, c, WHITE, 1.2, false), R(x + 11, y + 11, 18, 18, c, "#ffe8cc", 1.3, false),
    T2(x + 13, y + 14, ">_", c, 10), ...[8, 20, 32].map((a) => P(x, y, [[a, 0], [a, -3]], c, 1)), ...[8, 20, 32].map((a) => P(x, y, [[a, 40], [a, 43]], c, 1))],
  tracereplay: (x, y, c) => [R(x + 2, y + 3, 30, 5, c, "#d0ebff", 1.1, false), R(x + 8, y + 11, 20, 5, c, WHITE, 1.1, false), R(x + 14, y + 19, 12, 5, c, WHITE, 1.1, false), R(x + 8, y + 27, 16, 5, c, WHITE, 1.1, false),
    E(x + 24, y + 22, 16, 16, c, "#ffec99", 1.3), PC(x, y, [[34, 26], [29, 30], [34, 34]], c, c, 1), PC(x, y, [[30, 26], [25, 30], [30, 34]], c, c, 1)],
  spendcap: (x, y, c) => [E(x + 1, y + 6, 26, 26, c, "#ffec99", 1.4), T2(x + 9, y + 11, "$", c, 14), R(x + 30, y + 4, 8, 32, c, WHITE, 1.2, false), R(x + 30, y + 18, 8, 18, c, "#ffc9c9", 1, false),
    P(x, y, [[27, 10], [40, 10]], "#e03131", 1.8)],
  mcpgw: (x, y, c) => [R(x + 13, y + 4, 14, 32, c, "#e5dbff", 1.5, false), P(x, y, [[1, 12], [13, 12]], c, 1.2, { endArrowhead: "arrow" }), P(x, y, [[1, 28], [13, 28]], c, 1.2, { endArrowhead: "arrow" }),
    P(x, y, [[27, 8], [39, 8]], c, 1.1), P(x, y, [[27, 20], [39, 20]], c, 1.1), P(x, y, [[27, 32], [39, 32]], c, 1.1), ...[8, 20, 32].map((a) => E(x + 36, y + a - 3, 6, 6, c, WHITE, 1)), P(x, y, [[17, 14], [23, 14]], c, 1), P(x, y, [[17, 20], [23, 20]], c, 1), P(x, y, [[17, 26], [23, 26]], c, 1)],
  evalenv: (x, y, c) => [R(x + 1, y + 3, 26, 26, c, "#f1f3f5", 1.3, false), P(x, y, [[4, 9], [24, 9]], c, 1), PC(x, y, [[6, 14], [11, 17], [6, 20]], c, c, 1), P(x, y, [[13, 20], [20, 20]], c, 1),
    E(x + 22, y + 20, 18, 18, c, "#b2f2bb", 1.4), P(x, y, [[26, 29], [30, 33], [36, 25]], c, 1.6)],
});

// v1.7 frontend system design: one distinct icon per frontend block.
const WIN = (x, y, c, fill = WHITE, w = 38, h = 30, oy = 5) => [R(x + 1, y + oy, w, h, c, fill, 1.5, false), P(x, y, [[1, oy + 7], [1 + w, oy + 7]], c, 1.2), E(x + 4, y + oy + 2, 3, 3, c, c, 1), E(x + 9, y + oy + 2, 3, 3, c, c, 1)];
Object.assign(ICONS, {
  spa: (x, y, c) => [...WIN(x, y, c), T2(x + 12, y + 18, "JS", c, 13), P(x, y, [[30, 30], [35, 25]], c, 1.2)],
  ssg: (x, y, c) => [R(x + 10, y + 1, 26, 24, c, WHITE, 1.2, false), R(x + 6, y + 6, 26, 24, c, WHITE, 1.3, false), R(x + 2, y + 11, 26, 26, c, "#e7f5ff", 1.5, false), T2(x + 5, y + 18, "</>", c, 11)],
  isr: (x, y, c) => [R(x + 2, y + 2, 22, 30, c, WHITE, 1.5, false), ...[9, 15, 21].map((a) => P(x, y, [[6, a], [19, a]], c, 1.1)),
    P(x, y, [[37, 26], [36, 32], [31, 37], [24, 37], [19, 33]], c, 1.8, { roundness: { type: 2 } }), P(x, y, [[34, 23], [37, 27], [40, 23]], c, 1.6)],
  streamssr: (x, y, c) => [R(x + 1, y + 6, 20, 28, c, WHITE, 1.5, false), ...[[25, 9, 14], [25, 18, 10], [25, 27, 6]].map(([a, b, w]) => R(x + a, y + b, w, 5, c, "#d0ebff", 1.1, false)),
    P(x, y, [[5, 13], [17, 13]], c, 1.1), P(x, y, [[5, 19], [14, 19]], c, 1.1)],
  rsc: (x, y, c) => [ell(x + 3, y + 13, 34, 13, { strokeColor: c, backgroundColor: "transparent", strokeWidth: 1.3 }), ell(x + 3, y + 13, 34, 13, { strokeColor: c, backgroundColor: "transparent", strokeWidth: 1.3, angle: 1.05 }),
    ell(x + 3, y + 13, 34, 13, { strokeColor: c, backgroundColor: "transparent", strokeWidth: 1.3, angle: -1.05 }), E(x + 17, y + 17, 6, 6, c, c, 1), R(x + 28, y + 28, 12, 10, c, "#e9ecef", 1.2, false), P(x, y, [[30, 33], [38, 33]], c, 1)],
  islands: (x, y, c) => [P(x, y, [[1, 30], [7, 27], [13, 30], [19, 27], [25, 30], [31, 27], [39, 30]], c, 1.4, { roundness: { type: 2 } }),
    PC(x, y, [[3, 27], [8, 14], [15, 27]], c, "#b2f2bb", 1.4), PC(x, y, [[22, 27], [29, 8], [37, 27]], c, "#d0ebff", 1.4), BOLT(x + 25, y + 13, c), P(x, y, [[3, 36], [37, 36]], c, 1, { strokeStyle: "dashed" })],
  router: (x, y, c) => [R(x + 13, y + 1, 14, 11, c, "#d0ebff", 1.4), T2(x + 17, y + 0, "/", c, 11), P(x, y, [[20, 12], [20, 18], [7, 18], [7, 25]], c, 1.3), P(x, y, [[20, 18], [33, 18], [33, 25]], c, 1.3),
    R(x + 1, y + 25, 13, 11, c, WHITE, 1.3), R(x + 26, y + 25, 13, 11, c, WHITE, 1.3), P(x, y, [[20, 18], [20, 25]], c, 1.3), R(x + 14, y + 25, 12, 11, c, WHITE, 1.3)],
  mfe: (x, y, c) => [R(x + 1, y + 1, 17, 17, c, "#d0ebff", 1.4, false), R(x + 21, y + 1, 17, 17, c, "#ffec99", 1.4, false), R(x + 1, y + 21, 17, 17, c, "#b2f2bb", 1.4, false), R(x + 23, y + 23, 17, 17, c, "#fcc2d7", 1.4, false),
    E(x + 15, y + 7, 6, 6, c, "#d0ebff", 1), E(x + 7, y + 15, 6, 6, c, "#b2f2bb", 1)],
  dsys: (x, y, c) => [R(x + 1, y + 2, 22, 10, c, c, 1.2), E(x + 27, y + 1, 12, 12, c, "#ffec99", 1.3), R(x + 1, y + 17, 16, 9, c, WHITE, 1.2), E(x + 12, y + 18.5, 6, 6, c, c, 1),
    PC(x, y, [[22, 17], [39, 17], [39, 26], [22, 26]], c, "#d0ebff", 1.2), R(x + 1, y + 31, 38, 7, c, WHITE, 1.2), P(x, y, [[4, 34.5], [16, 34.5]], c, 1)],
  store: (x, y, c) => [E(x + 12, y + 12, 16, 16, c, "#d0ebff", 1.6), E(x + 16.5, y + 16.5, 7, 7, c, c, 1), ...[[3, 3], [33, 3], [18, 35]].map(([a, b]) => R(x + a - 3, y + b - 3, 9, 7, c, WHITE, 1.2)),
    P(x, y, [[6, 8], [13, 14]], c, 1.2), P(x, y, [[33, 8], [27, 14]], c, 1.2), P(x, y, [[20, 28], [20, 32]], c, 1.2)],
  querycache: (x, y, c) => [R(x + 1, y + 3, 26, 30, c, WHITE, 1.5), T2(x + 4, y + 7, "[k]", c, 10), ...[19, 25].map((a) => P(x, y, [[5, a], [22, a]], c, 1.1)),
    E(x + 22, y + 20, 18, 18, c, "#d0ebff", 1.3), P(x, y, [[35, 25], [31, 23], [27, 26], [27, 31], [31, 34], [35, 32]], c, 1.4, { roundness: { type: 2 } }), P(x, y, [[33, 21], [35.5, 25], [31.5, 26]], c, 1.2)],
  normcache: (x, y, c) => [R(x + 16, y + 3, 23, 34, c, WHITE, 1.5, false), ...[12, 20, 28].map((a) => P(x, y, [[16, a + 1], [39, a + 1]], c, 1)), P(x, y, [[24, 3], [24, 37]], c, 1),
    T2(x + 17, y + 5, "id", c, 8), E(x + 1, y + 6, 8, 8, c, "#ffec99", 1.2), E(x + 1, y + 24, 8, 8, c, "#ffec99", 1.2), P(x, y, [[9, 10], [16, 17]], c, 1.2), P(x, y, [[9, 28], [16, 25]], c, 1.2)],
  gql: (x, y, c) => [PC(x, y, [[20, 2], [36, 11], [36, 29], [20, 38], [4, 29], [4, 11]], c, "transparent", 1.3), PC(x, y, [[20, 6], [33, 28], [7, 28]], c, "transparent", 1.3),
    ...[[20, 2], [36, 11], [36, 29], [20, 38], [4, 29], [4, 11]].map(([a, b]) => E(x + a - 3, y + b - 3, 6, 6, c, "#fcc2d7", 1))],
  form: (x, y, c) => [R(x + 3, y + 1, 30, 38, c, WHITE, 1.5), R(x + 7, y + 6, 22, 7, c, WHITE, 1.1), R(x + 7, y + 17, 22, 7, c, WHITE, 1.1), R(x + 7, y + 29, 13, 6, c, c, 1),
    E(x + 26, y + 26, 14, 14, c, "#b2f2bb", 1.2), P(x, y, [[29.5, 33], [32, 35.5], [36.5, 30]], c, 1.6)],
  urlstate: (x, y, c) => [R(x + 1, y + 9, 38, 14, c, WHITE, 1.5), T2(x + 4, y + 11, "?q=", c, 10), P(x, y, [[22, 16], [33, 16]], c, 1.2), R(x + 4, y + 27, 9, 9, c, "#d0ebff", 1.1, false), R(x + 16, y + 27, 9, 9, c, WHITE, 1.1, false), R(x + 28, y + 27, 9, 9, c, "#d0ebff", 1.1, false)],
  optimistic: (x, y, c) => [E(x + 1, y + 6, 26, 26, c, "#b2f2bb", 1.5), P(x, y, [[7, 19], [12, 25], [21, 13]], c, 2), ell(x + 25, y + 21, 15, 15, { strokeColor: c, backgroundColor: WHITE, strokeWidth: 1.2, strokeStyle: "dashed" }),
    P(x, y, [[32.5, 24], [32.5, 29], [36, 31]], c, 1.2)],
  apiclient: (x, y, c) => [R(x + 1, y + 12, 16, 16, c, "#d0ebff", 1.5), T2(x + 3, y + 14, "{}", c, 11), P(x, y, [[17, 17], [36, 17]], c, 1.6), P(x, y, [[32, 13], [36, 17], [32, 21]], c, 1.6),
    P(x, y, [[36, 25], [36, 33], [24, 33], [24, 27]], c, 1.2, { strokeStyle: "dashed" }), P(x, y, [[21, 30], [24, 26.5], [27, 30]], c, 1.2), P(x, y, [[6, 5], [12, 11]], c, 1.4)],
  wsclient: (x, y, c) => [...WIN(x, y, c, WHITE, 22, 20, 10), P(x, y, [[25, 17], [39, 17]], c, 1.5), P(x, y, [[35, 14], [39, 17], [35, 20]], c, 1.5), P(x, y, [[25, 25], [39, 25]], c, 1.5), P(x, y, [[29, 22], [25, 25], [29, 28]], c, 1.5), BOLT(x + 28, y + 1, c)],
  sse: (x, y, c) => [...[8, 20, 32].map((a) => P(x, y, [[a, 1], [a, 14]], c, 1.5)), ...[8, 20, 32].map((a) => P(x, y, [[a - 3, 11], [a, 15], [a + 3, 11]], c, 1.5)), ...WIN(x, y + 13, c, "#e7f5ff", 38, 22, 4)],
  poll: (x, y, c) => [P(x, y, [[1, 30], [39, 30]], c, 1.5), ...[6, 18, 30].map((a) => P(x, y, [[a, 30], [a, 13]], c, 1.4)), ...[6, 18, 30].map((a) => P(x, y, [[a - 3, 16], [a, 12], [a + 3, 16]], c, 1.4)),
    E(x + 30, y + 1, 9, 9, c, "#ffec99", 1.1), T2(x + 11, y + 32, "...", c, 10)],
  offlineq: (x, y, c) => [PC(x, y, [[9, 15], [5, 11], [7, 6], [12, 4], [16, 1], [23, 1], [27, 4], [33, 5], [35, 10], [31, 15]], c, WHITE, 1.3, { roundness: { type: 2 } }), P(x, y, [[8, 0], [32, 17]], "#e03131", 1.6),
    ...[2, 15, 28].map((a) => R(x + a, y + 24, 10, 12, c, a === 28 ? "#ffec99" : WHITE, 1.3, false)), P(x, y, [[12, 30], [15, 30]], c, 1), P(x, y, [[25, 30], [28, 30]], c, 1)],
  sw: (x, y, c) => [...WIN(x, y, c), E(x + 12, y + 16, 16, 16, c, "#d0ebff", 1.4), ...[[20, 13], [20, 35], [9, 24], [31, 24]].map(([a, b]) => P(x, y, [[a, b - 1.5], [a, b + 1.5]], c, 2.4)), T2(x + 14, y + 19, "SW", c, 8)],
  idb: (x, y, c) => [...WIN(x, y, c), ...miniDb(x + 11, y + 14, c, 18, 18, "#d3f9d8")],
  cookie: (x, y, c) => [E(x + 2, y + 2, 36, 36, c, "#ffe8cc", 1.5), ...[[10, 10], [24, 8], [14, 22], [27, 22], [9, 28], [21, 30]].map(([a, b]) => E(x + a, y + b, 4.5, 4.5, c, c, 1)), PC(x, y, [[30, 2], [38, 4], [38, 11]], c, WHITE, 1.2)],
  webworker: (x, y, c) => [T2(x + 0, y + 0, "main", c, 8), P(x, y, [[1, 11], [39, 11]], c, 1.5), R(x + 8, y + 7, 9, 8, c, "#ffc9c9", 1, false), P(x, y, [[1, 31], [39, 31]], c, 1.5), R(x + 18, y + 26, 18, 10, c, "#d0ebff", 1.2, false),
    P(x, y, [[12, 15], [20, 25]], c, 1.2, { strokeStyle: "dashed" }), P(x, y, [[17, 23], [20, 26], [21, 22]], c, 1.1), T2(x + 0, y + 33, "w", c, 8)],
  httpcache: (x, y, c) => [PC(x, y, [[4, 1], [26, 1], [34, 9], [34, 39], [4, 39]], c, WHITE, 1.5), P(x, y, [[26, 1], [26, 9], [34, 9]], c, 1.2), T2(x + 7, y + 14, "304", c, 12), R(x + 8, y + 30, 14, 4, c, "#d3f9d8", 1, false)],
  bundle: (x, y, c) => [...[[1, 2], [15, 2], [29, 2]].map(([a, b]) => R(x + a, y + b, 10, 9, c, "#ffec99", 1.2, false)), P(x, y, [[6, 11], [14, 22]], c, 1.1), P(x, y, [[20, 11], [20, 22]], c, 1.1), P(x, y, [[34, 11], [26, 22]], c, 1.1),
    PC(x, y, [[6, 22], [34, 22], [34, 38], [6, 38]], c, "#e7f5ff", 1.5), P(x, y, [[20, 22], [20, 38]], c, 1, { strokeStyle: "dashed" })],
  virtual: (x, y, c) => [...[1, 8, 15, 22, 29, 36].map((a) => R(x + 6, y + a, 24, 4, c, a >= 12 && a <= 26 ? "#a5d8ff" : WHITE, 1, false)), P(x, y, [[3, 12], [1, 12], [1, 28], [3, 28]], c, 1.6), P(x, y, [[35, 12], [38, 12], [38, 28], [35, 28]], c, 1.6)],
  infscroll: (x, y, c) => [...[2, 10, 18].map((a) => R(x + 2, y + a, 26, 6, c, WHITE, 1.2, false)), ...[6, 15, 24].map((a) => E(x + a, y + 28, 3, 3, c, c, 1)), P(x, y, [[35, 4], [35, 36]], c, 1.6), P(x, y, [[31, 31], [35, 37], [39, 31]], c, 1.6)],
  imgopt: (x, y, c) => [R(x + 1, y + 2, 38, 34, c, WHITE, 1.4, false), R(x + 1, y + 13, 25, 23, c, "#e7f5ff", 1.2, false), R(x + 1, y + 24, 14, 12, c, "#a5d8ff", 1.2, false), PC(x, y, [[18, 34], [24, 26], [30, 34]], c, "#b2f2bb", 1), E(x + 30, y + 6, 5, 5, c, "#ffe066", 1)],
  prefetch: (x, y, c) => [PC(x, y, [[16, 1], [32, 1], [38, 7], [38, 27], [16, 27]], c, WHITE, 1.4, { strokeStyle: "dashed" }), PC(x, y, [[2, 22], [12, 30], [2, 38]], c, "#a5d8ff", 1.3), PC(x, y, [[12, 22], [22, 30], [12, 38]], c, "#a5d8ff", 1.3),
    P(x, y, [[21, 10], [33, 10]], c, 1), P(x, y, [[21, 16], [30, 16]], c, 1)],
  debounce: (x, y, c) => [P(x, y, [[1, 15], [3, 5], [5, 15], [7, 6], [9, 15], [11, 4], [13, 15], [15, 7], [17, 15]], c, 1.2), P(x, y, [[1, 15], [39, 15]], c, 0.8, { strokeStyle: "dotted" }),
    P(x, y, [[1, 36], [27, 36], [27, 22], [33, 22], [33, 36], [39, 36]], c, 1.6), P(x, y, [[17, 18], [24, 25]], c, 1, { strokeStyle: "dashed" })],
  cwv: (x, y, c) => [...[["L", 1, "#b2f2bb"], ["I", 14, "#ffec99"], ["C", 27, "#d0ebff"]].flatMap(([s, a, f]) => [R(x + a, y + 2, 12, 26, c, f, 1.3, false), T2(x + a + 3, y + 8, s, c, 12)]),
    P(x, y, [[1, 35], [39, 35]], c, 1.5), P(x, y, [[1, 31], [10, 33], [20, 30], [30, 33], [39, 31]], c, 1, { roundness: { type: 2 } })],
  rum: (x, y, c) => [E(x + 2, y + 2, 11, 11, c, WHITE, 1.4), PC(x, y, [[0, 30], [1, 19], [7.5, 15], [14, 19], [15, 30]], c, WHITE, 1.4, { roundness: { type: 2 } }),
    P(x, y, [[17, 24], [22, 24], [25, 14], [29, 34], [32, 20], [34, 24], [40, 24]], c, 1.6), P(x, y, [[17, 38], [40, 38]], c, 1)],
  a11y: (x, y, c) => [E(x + 1, y + 1, 38, 38, c, WHITE, 1.5), E(x + 17, y + 6, 6, 6, c, c, 1), P(x, y, [[9, 15], [20, 17], [31, 15]], c, 1.8), P(x, y, [[20, 17], [20, 25]], c, 1.8), P(x, y, [[14, 33], [20, 25], [26, 33]], c, 1.8)],
  i18n: (x, y, c) => [PC(x, y, [[2, 3], [38, 3], [38, 27], [16, 27], [9, 35], [10, 27], [2, 27]], c, WHITE, 1.5), T2(x + 6, y + 6, "A", c, 15, 2), T2(x + 17, y + 9, "<->", c, 8), T2(x + 28, y + 6, "Z", c, 15, 2)],
  csp: (x, y, c) => [PC(x, y, [[20, 1], [36, 7], [35, 22], [28, 32], [20, 38], [12, 32], [5, 22], [4, 7]], c, "#e7f5ff", 1.5, { roundness: { type: 2 } }), T2(x + 9, y + 12, "</>", c, 11), P(x, y, [[10, 27], [30, 11]], "#e03131", 1.6)],
  tokenauth: (x, y, c) => [E(x + 1, y + 5, 16, 16, c, "#ffec99", 1.5), E(x + 6, y + 10, 6, 6, c, WHITE, 1), P(x, y, [[17, 13], [37, 13]], c, 2), P(x, y, [[31, 13], [31, 19]], c, 2), P(x, y, [[36, 13], [36, 18]], c, 2),
    E(x + 17, y + 24, 15, 15, c, "#ffe8cc", 1.3), E(x + 21, y + 28, 3, 3, c, c, 1), E(x + 26, y + 32, 3, 3, c, c, 1)],
  flags: (x, y, c) => [P(x, y, [[4, 2], [4, 38]], c, 2), PC(x, y, [[4, 3], [24, 3], [20, 9], [24, 15], [4, 15]], c, "#b2f2bb", 1.4), R(x + 16, y + 24, 23, 12, c, "#a5d8ff", 1.3), E(x + 28, y + 25.5, 9, 9, c, WHITE, 1.2)],
});

// v1.7: Angular + hybrid mobile + fintech frontend blocks.
const PHONE = (x, y, c, fill = WHITE, w = 22, h = 38) => [R(x, y, w, h, c, fill, 1.5), P(x, y, [[w / 2 - 3, h - 4], [w / 2 + 3, h - 4]], c, 1.2)];
Object.assign(ICONS, {
  signals: (x, y, c) => [E(x + 15, y + 15, 10, 10, c, c, 1), P(x, y, [[11, 9], [8, 14], [8, 26], [11, 31]], c, 1.6, { roundness: { type: 2 } }), P(x, y, [[29, 9], [32, 14], [32, 26], [29, 31]], c, 1.6, { roundness: { type: 2 } }),
    P(x, y, [[5, 4], [1, 12], [1, 28], [5, 36]], c, 1.4, { roundness: { type: 2 } }), P(x, y, [[35, 4], [39, 12], [39, 28], [35, 36]], c, 1.4, { roundness: { type: 2 } })],
  defer: (x, y, c) => [PC(x, y, [[4, 2], [22, 2], [13, 19]], c, "#fff3bf", 1.4), PC(x, y, [[4, 36], [22, 36], [13, 19]], c, "#ffe066", 1.4), P(x, y, [[2, 2], [24, 2]], c, 2), P(x, y, [[2, 36], [24, 36]], c, 2),
    rect(x + 26, y + 10, 13, 18, { strokeColor: c, backgroundColor: WHITE, strokeWidth: 1.3, strokeStyle: "dashed", roundness: null })],
  rxjs: (x, y, c) => [P(x, y, [[1, 20], [39, 20]], c, 1.5), P(x, y, [[35, 16], [39, 20], [35, 24]], c, 1.5), E(x + 3, y + 14, 11, 11, c, "#fcc2d7", 1.3), E(x + 15, y + 14, 11, 11, c, "#a5d8ff", 1.3), E(x + 26, y + 14, 7, 11, c, "#b2f2bb", 1.3),
    P(x, y, [[6, 33], [26, 33]], c, 1.2), P(x, y, [[30, 29], [30, 37]], c, 1.6), P(x, y, [[8, 4], [16, 10]], c, 1, { strokeStyle: "dashed" })],
  hybrid: (x, y, c) => [...PHONE(x + 9, y + 1, c), R(x + 11, y + 6, 18, 24, c, "#e7f5ff", 1.1, false), P(x, y, [[11, 11], [29, 11]], c, 1), T2(x + 13, y + 14, "</>", c, 8),
    R(x + 0, y + 16, 7, 9, c, "#ffec99", 1.1), R(x + 33, y + 16, 7, 9, c, "#ffec99", 1.1), P(x, y, [[7, 20.5], [9, 20.5]], c, 1.2), P(x, y, [[31, 20.5], [33, 20.5]], c, 1.2)],
  ota: (x, y, c) => [PC(x, y, [[9, 15], [5, 11], [7, 6], [12, 4], [16, 1], [23, 1], [27, 4], [33, 5], [35, 10], [31, 15]], c, "#e7f5ff", 1.3, { roundness: { type: 2 } }), P(x, y, [[20, 8], [20, 26]], c, 1.6), P(x, y, [[16, 22], [20, 26], [24, 22]], c, 1.6),
    ...PHONE(x + 12, y + 27, c, WHITE, 16, 13)],
  deeplink: (x, y, c) => [R(x + 2, y + 15, 18, 10, c, WHITE, 1.8), R(x + 14, y + 15, 18, 10, c, WHITE, 1.8), P(x, y, [[14, 20], [20, 20]], c, 1.8), P(x, y, [[27, 8], [38, 8], [38, 3]], c, 1.4), P(x, y, [[30, 3], [38, 3]], c, 1.4),
    T2(x + 3, y + 28, "app://", c, 8)],
  pushnote: (x, y, c) => [...PHONE(x + 6, y + 2, c), R(x + 9, y + 9, 16, 6, c, "#d0ebff", 1, false), E(x + 24, y + 0, 14, 14, c, "#ff8787", 1.3), T2(x + 28.5, y + 1.5, "1", WHITE, 10)],
  biometric: (x, y, c) => [ell(x + 2, y + 2, 28, 34, { strokeColor: c, backgroundColor: WHITE, strokeWidth: 1.4 }), ell(x + 7, y + 8, 18, 24, { strokeColor: c, backgroundColor: "transparent", strokeWidth: 1.3 }),
    ell(x + 12, y + 14, 8, 13, { strokeColor: c, backgroundColor: "transparent", strokeWidth: 1.2 }), P(x, y, [[16, 18], [16, 32]], c, 1.3), R(x + 26, y + 26, 13, 12, c, "#ffec99", 1.2), P(x, y, [[29, 26], [29, 22], [32.5, 19], [36, 22], [36, 26]], c, 1.2, { roundness: { type: 2 } })],
  money: (x, y, c) => [E(x + 1, y + 26, 22, 8, c, "#ffe066", 1.3), E(x + 1, y + 20, 22, 8, c, "#ffe066", 1.3), E(x + 1, y + 14, 22, 8, c, "#ffd43b", 1.3), R(x + 25, y + 4, 14, 11, c, WHITE, 1.2, false), T2(x + 26.5, y + 5, "00", c, 9),
    P(x, y, [[22, 10], [25, 10]], c, 1)],
  harden: (x, y, c) => [...PHONE(x + 1, y + 1, c), PC(x, y, [[29, 12], [39, 16], [38, 27], [29, 36], [20, 27], [19, 16]], c, "#d3f9d8", 1.4, { roundness: { type: 2 } }), P(x, y, [[24.5, 23], [28, 27], [34, 19]], c, 1.6)],
});

// v1.8: LangChain Deep Agents blocks.
Object.assign(ICONS, {
  todolist: (x, y, c) => [R(x + 3, y + 1, 30, 38, c, WHITE, 1.5), ...[[8, "#b2f2bb", true], [18, "#ffec99", false], [28, WHITE, false]].flatMap(([b, f, done]) => [R(x + 7, y + b, 7, 7, c, f, 1.1, false), P(x, y, [[17, b + 3.5], [29, b + 3.5]], c, 1.1),
    ...(done ? [P(x, y, [[8, b + 3.5], [10, b + 6], [14, b + 1]], c, 1.4)] : [])]), E(x + 30, y + 14, 9, 9, c, "#ffec99", 1.1)],
  tasktool: (x, y, c) => [R(x + 1, y + 2, 16, 14, c, "#eebefa", 1.4), E(x + 5, y + 6, 3, 3, c, c, 1), E(x + 10, y + 6, 3, 3, c, c, 1), P(x, y, [[9, 16], [9, 22], [30, 22], [30, 26]], c, 1.4), P(x, y, [[27, 23], [30, 27], [33, 23]], c, 1.4),
    R(x + 22, y + 27, 17, 12, c, WHITE, 1.4), E(x + 26, y + 31, 2.5, 2.5, c, c, 1), E(x + 31, y + 31, 2.5, 2.5, c, c, 1), rect(x + 20, y + 25, 21, 16, { strokeColor: c, backgroundColor: "transparent", strokeWidth: 1, strokeStyle: "dashed", roundness: null })],
  asyncsub: (x, y, c) => [R(x + 13, y + 1, 14, 11, c, "#eebefa", 1.4), ...[2, 15, 28].flatMap((a) => [R(x + a, y + 27, 10, 11, c, WHITE, 1.3), P(x, y, [[20, 12], [a + 5, 26]], c, 1.1, { strokeStyle: "dashed" })]),
    P(x, y, [[2, 22], [10, 22]], c, 1), P(x, y, [[30, 22], [38, 22]], c, 1)],
  backend: (x, y, c) => [R(x + 13, y + 1, 14, 10, c, "#eebefa", 1.4), T2(x + 16.5, y + 1.5, "/", c, 9), P(x, y, [[20, 11], [20, 16], [6, 16], [6, 21]], c, 1.2), P(x, y, [[20, 16], [34, 16], [34, 21]], c, 1.2), P(x, y, [[20, 16], [20, 21]], c, 1.2),
    R(x + 1, y + 22, 10, 9, c, "#d0ebff", 1.1, false), ...miniDb(x + 15, y + 21, c, 10, 14), R(x + 29, y + 22, 10, 13, c, "#e9ecef", 1.1, false), P(x, y, [[31, 26], [37, 26]], c, 0.8)],
  agentsmd: (x, y, c) => [PC(x, y, [[5, 1], [26, 1], [34, 9], [34, 39], [5, 39]], c, WHITE, 1.5), P(x, y, [[26, 1], [26, 9], [34, 9]], c, 1.2), T2(x + 8, y + 12, "AGENTS", c, 6), T2(x + 12, y + 20, ".md", c, 9), P(x, y, [[9, 33], [26, 33]], c, 1), E(x + 27, y + 27, 12, 12, c, "#ffec99", 1.1)],
  middleware: (x, y, c) => [R(x + 14, y + 1, 12, 9, c, "#eebefa", 1.3), ...[13, 20, 27].map((b, i) => R(x + 3, y + b, 34, 5, c, ["#d0ebff", "#b2f2bb", "#ffec99"][i], 1.1, false)), R(x + 14, y + 34, 12, 6, c, WHITE, 1.2), P(x, y, [[20, 10], [20, 13]], c, 1.2), P(x, y, [[20, 32], [20, 34]], c, 1.2)],
  fsperm: (x, y, c) => [PC(x, y, [[2, 6], [13, 6], [16, 10], [32, 10], [32, 30], [2, 30]], c, "#fff3bf", 1.4), P(x, y, [[2, 14], [32, 14]], c, 1), E(x + 22, y + 22, 17, 17, c, WHITE, 1.3), P(x, y, [[25, 30], [29, 34], [36, 25]], c, 1.5)],
  interp: (x, y, c) => [R(x + 1, y + 4, 38, 30, c, "#212529", 1.5, false), T2(x + 5, y + 9, "eval(", "#69db7c", 10), T2(x + 5, y + 20, "js)", "#69db7c", 10), P(x, y, [[26, 24], [33, 24]], "#ffd43b", 1.4), E(x + 30, y + 6, 8, 8, c, "#ffd43b", 1)],
  agentserver: (x, y, c) => [R(x + 3, y + 3, 26, 10, c, WHITE, 1.4), R(x + 3, y + 15, 26, 10, c, WHITE, 1.4), R(x + 3, y + 27, 26, 10, c, WHITE, 1.4), ...[8, 20, 32].map((b) => E(x + 22, y + b - 2, 3.5, 3.5, c, c, 1)),
    R(x + 28, y + 1, 11, 10, c, "#eebefa", 1.2), E(x + 30.5, y + 4, 2, 2, c, c, 1), E(x + 35, y + 4, 2, 2, c, c, 1)],
  agentstream: (x, y, c) => [R(x + 1, y + 13, 12, 12, c, "#eebefa", 1.4), ...[[16, 8, 16], [16, 18, 22], [16, 28, 12]].map(([a, b, w]) => R(x + a, y + b, w, 4, c, "#d0ebff", 1, false)), P(x, y, [[13, 19], [16, 10]], c, 1), P(x, y, [[13, 19], [16, 20]], c, 1), P(x, y, [[13, 19], [16, 30]], c, 1)],
  acp: (x, y, c) => [R(x + 1, y + 4, 26, 24, c, WHITE, 1.5, false), P(x, y, [[1, 10], [27, 10]], c, 1), T2(x + 4, y + 13, "</>", c, 10), R(x + 25, y + 20, 14, 12, c, "#eebefa", 1.3), E(x + 28, y + 24, 2.5, 2.5, c, c, 1), E(x + 33, y + 24, 2.5, 2.5, c, c, 1),
    P(x, y, [[27, 16], [31, 20]], c, 1.2), P(x, y, [[20, 34], [28, 34]], c, 1.2), T2(x + 4, y + 30, "ACP", c, 8)],
});
