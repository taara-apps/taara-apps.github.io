{
// ---------- colour maths ----------
const hx = h => { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
const toHex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const lin = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
const lum = h => { const [r, g, b] = hx(h); return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b); };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const mix = (a, b, p) => { const A = hx(a), B = hx(b); return toHex(A.map((v, i) => v + (B[i] - v) * p)); };
const rgba = (h, a) => { const [r, g, b] = hx(h); return `rgba(${r},${g},${b},${a})`; };
// Move a colour toward black or white until it reaches the contrast target on bg.
const fixText = (fg, bg, min) => { let c = fg, dark = lum(bg) > 0.4; for (let i = 0; i < 40 && ratio(c, bg) < min; i++) c = mix(c, dark ? '#000000' : '#ffffff', 0.06); return c; };
const onColor = bg => ratio('#ffffff', bg) >= ratio('#241f31', bg) ? '#ffffff' : '#241f31';
window.C = { hx, toHex, lum, ratio, mix, rgba, fixText, onColor };

// ---------- escaping ----------
window.esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- icons (24px grid, drawn with the chosen icon style) ----------
const P = {
  home: ['M4 11l8-6.5 8 6.5v8.5a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z', 1],
  search: ['M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.5 15.5L20 20', 0],
  heart: ['M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z', 1],
  music: ['M9 17.5V6l10-2v11.5M9 17.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM19 15.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z', 0],
  play: ['M8 5.5v13l11-6.5z', 1],
  pause: ['M7 5h3.5v14H7zM13.5 5H17v14h-3.5z', 1],
  next: ['M6 6l9 6-9 6zM17 6v12', 1],
  prev: ['M18 6l-9 6 9 6zM7 6v12', 1],
  check: ['M5 12.5l4.5 4.5L19 7.5', 0],
  chev: ['M9.5 6l6 6-6 6', 0],
  down: ['M6 9.5l6 6 6-6', 0],
  up: ['M6 14.5l6-6 6 6', 0],
  close: ['M6.5 6.5l11 11M17.5 6.5l-11 11', 0],
  plus: ['M12 5v14M5 12h14', 0],
  minus: ['M5 12h14', 0],
  menu: ['M4.5 7h15M4.5 12h15M4.5 17h15', 0],
  back: ['M14.5 6l-6 6 6 6', 0],
  gear: ['M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8', 0],
  user: ['M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4.5 20.5c.9-3.8 4-5.8 7.5-5.8s6.6 2 7.5 5.8z', 1],
  folder: ['M3.5 7a1.5 1.5 0 0 1 1.5-1.5h4.5l2 2H19a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 19 19.5H5A1.5 1.5 0 0 1 3.5 18z', 1],
  star: ['M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z', 1],
  trash: ['M5 7h14M9.5 7V4.5h5V7M7 7l1 13h8l1-13', 0],
  info: ['M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17zM12 11v5.5M12 7.8v.4', 0],
  bell: ['M6.5 16v-5a5.5 5.5 0 0 1 11 0v5l1.5 2h-14zM10 20.5h4', 1],
  cal: ['M5 6h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zM4 10h16M8.5 3.5v4M15.5 3.5v4', 0],
  edit: ['M4.5 19.5h4l10-10-4-4-10 10z', 1],
  more: ['M6 10.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM12 10.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM18 10.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z', 1],
  grid: ['M4.5 4.5h6v6h-6zM13.5 4.5h6v6h-6zM4.5 13.5h6v6h-6zM13.5 13.5h6v6h-6z', 1],
  grip: ['M5 9.5h14M5 14.5h14', 0],
  repeat: ['M4 12V9.5a3 3 0 0 1 3-3h12M16.5 4l2.5 2.5-2.5 2.5M20 12v2.5a3 3 0 0 1-3 3H5M7.5 20L5 17.5 7.5 15', 0],
  lyric: ['M5 6.5h14M5 10.5h14M5 14.5h9M5 18.5h6', 0],
  output: ['M7 3.5h10v17H7zM12 11.5a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM12 7v.5', 0],
  ext: ['M13.5 4.5h6v6M19.5 4.5l-8 8M17.5 13.5v5a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1h5', 0],
  list: ['M9 7h11M9 12h11M9 17h11M4.5 7h.5M4.5 12h.5M4.5 17h.5', 0],
  upload: ['M12 15.5V4.5M7.5 9l4.5-4.5L16.5 9M4.5 19.5h15', 0],
  eye: ['M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9.2a2.8 2.8 0 1 1 0 5.6 2.8 2.8 0 0 1 0-5.6z', 0],
  clock: ['M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17zM12 7.5V12l3 2', 0],
  shuffle: ['M4 7h3.5c3 0 4 10 7 10H20M4 17h3.5c1.5 0 2.4-2.5 3.2-5M14.5 7H20M17.5 4.5L20 7l-2.5 2.5M17.5 14.5L20 17l-2.5 2.5', 0],
  vol: ['M4.5 9.5h3l4.5-4v13l-4.5-4h-3zM15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11', 0],
  image: ['M5 5h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM4.5 16l4.5-4.5 3.5 3.5 2.5-2.5 4.5 4.5M15.5 8.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z', 0],
  lock: ['M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3', 0],
  pin: ['M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11zM12 7.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z', 1],
  copy: ['M8.5 8.5h10v11h-10zM5.5 15.5v-10h10', 0],
  side: ['M4.5 5h15a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM9.5 5v14', 0],
  warn: ['M12 4l9 15.5H3zM12 10v4.5M12 17v.3', 0],
  ok: ['M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17zM8 12.3l2.8 2.8L16 9.8', 0],
  kbd: ['M4 7h16v10H4zM7.5 10.5h.5M11 10.5h2M15.5 10.5h1M8 14h8', 0],
  wifi: ['M3 9.5a13.5 13.5 0 0 1 18 0M6 12.8a9 9 0 0 1 12 0M9 16a4.5 4.5 0 0 1 6 0M12 19.2v.3', 0],
  battery: ['M4 8h14v8H4zM18 10.5h2v3h-2M6 10h7v4H6z', 0],
  moon: ['M19 14.5A7.5 7.5 0 1 1 9.5 5a6 6 0 0 0 9.5 9.5z', 1]
};
// s = icon style option {sw, cap, fill, duo, acc}
window.ic = (name, size, color, s, accent) => {
  const p = P[name] || P.info; s = s || { sw: 1.8, cap: 'round' };
  const col = s.acc && accent ? accent : color;
  const filled = s.fill && p[1];
  const duo = s.duo && p[1] ? `<path d="${p[0]}" fill="${accent || col}" opacity=".35" stroke="none"/>` : '';
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" style="flex:none;display:block">${duo}<path d="${p[0]}" fill="${filled ? col : 'none'}" stroke="${col}" stroke-width="${s.sw}" stroke-linecap="${s.cap}" stroke-linejoin="${s.cap === 'square' ? 'miter' : 'round'}"/></svg>`;
};

// ---------- element registry ----------
// def(id, opts, render): opts = [{n:name, d:note, f:"inspired by", gk:1|2|3, ...params}]
// gk = how GTK can do it: 1 plain libadwaita CSS, 2 heavy CSS or a small custom widget, 3 GTK CSS can't do it (needs custom drawing).
window.EL = {};
window.def = (id, opts, r, extra) => { EL[id] = Object.assign({ id, opts, r }, extra || {}); };

// ---------- picks and tokens ----------
window.S = { picks: {}, mode: 'light', view: 'choose', cur: 'accent' };
window.opt = id => { const e = EL[id]; if (!e) return {}; const i = S.picks[id]; return e.opts[i != null && e.opts[i] ? i : 0]; };
window.pickedOpt = id => { const e = EL[id]; const i = S.picks[id]; return e && i != null ? e.opts[i] : null; };

window.tok = (mode, over) => {
  over = over || {};
  const get = id => over[id] || opt(id);
  const sf = get('surface'), a = get('accent'), f = get('font');
  const P = sf[mode] || sf.light;
  const acc = mode === 'dark' && a.dk ? a.dk : a.c;
  const t = Object.assign({ mode }, P);
  t.acc = acc; t.onAcc = onColor(acc); t.accT = fixText(acc, P.view, 4.5);
  t.tint = rgba(acc, mode === 'dark' ? 0.28 : 0.14); t.hover = rgba(acc, mode === 'dark' ? 0.10 : 0.07);
  t.font = f.stack || 'Inter,sans-serif';
  t.is = get('icons'); t.sh = n => shadowCss(Object.assign({ c: acc }, get('shadow')), n, mode);
  t.ring = get('focus'); t.mo = get('motion'); t.sel = get('selcolor'); t.ty = get('type');
  t.red = mode === 'dark' ? '#ff7b63' : '#c01c28'; t.redBg = mode === 'dark' ? '#c01c28' : '#e01b24'; t.inkline = '#2b2a33'; t.thumb = mode === 'dark' ? '#48474f' : '#ffffff';
  t.green = mode === 'dark' ? '#8ff0a4' : '#1b8553'; t.greenBg = '#1b8553'; t.edge = mode === 'dark' ? '#77767f' : '#7c838c'; t.yellow = mode === 'dark' ? '#f8e45c' : '#9c6e03';
  t.i = (n, s, c) => ic(n, s || 16, c || t.ink, t.is, t.acc);
  t.selBg = selBg(t);
  // Inkline: the shared dark pill (tooltips, toasts, tips). Level 2 shadow; in dark mode t.sh adds the light edge.
  t.inkSh = t.sh(2) === 'none' ? `0 4px 14px rgba(0,0,0,.25)${mode === 'dark' ? ',0 0 0 1px rgba(255,255,255,.12)' : ''}` : t.sh(2);
  t.inklineCss = h => `background:${t.inkline};color:#fff;border-radius:999px;box-shadow:${t.inkSh};${h ? `min-height:${h}px;` : ''}`;
  return t;
};
const selBg = t => { const s = t.sel || {}; return s.k === 'fill' ? t.acc : s.k === 'ink' ? rgba(t.ink, 0.12) : s.k === 'neutral' ? t.fill : rgba(t.acc, t.mode === 'dark' ? (s.a || 0.3) + 0.06 : (s.a || 0.16)); };
window.shadowCss = (s, n, mode) => {
  const v = shadowCss0(s, n, mode);
  // On a dark background a shadow alone doesn't show, so raised surfaces get a light edge.
  return mode === 'dark' && v !== 'none' && !/255,255,255|#55535c/.test(v) && s.k !== 'hard' ? `0 0 0 1px rgba(255,255,255,.12), ${v}` : v;
};
window.shadowCss0 = (s, n, mode) => {
  if (!s || !s.k || n === 0) return 'none';
  const d = mode === 'dark' ? 1.8 : 1, k = s.k, x = s.s || 1;
  if (k === 'none') return 'none';
  if (k === 'border') return `0 0 0 1px ${mode === 'dark' ? 'rgba(255,255,255,.12)' : 'rgba(0,0,0,.12)'}`;
  if (k === 'crisp') return `0 ${n}px 0 rgba(0,0,0,${0.12 * d * x}), 0 0 0 1px rgba(0,0,0,${0.06 * d})`;
  if (k === 'long') return `0 ${n * 6}px ${n * 18}px -${n * 4}px rgba(0,0,0,${0.35 * d * x})`;
  if (k === 'tinted') return `0 ${n * 3}px ${n * 10}px ${rgba(s.c || '#1c71d8', 0.22 * x * (mode === 'dark' ? 1.4 : 1))}`;
  if (k === 'glow') return mode === 'dark' ? `0 0 ${n * 10}px rgba(255,255,255,${0.06 * x}), 0 0 0 1px rgba(255,255,255,.08)` : `0 ${n * 2}px ${n * 8}px rgba(0,0,0,${0.08 * x})`;
  if (k === 'layered') return `0 1px 1px rgba(0,0,0,${0.08 * d}), 0 ${n * 2}px ${n * 4}px rgba(0,0,0,${0.06 * d * x}), 0 ${n * 6}px ${n * 14}px rgba(0,0,0,${0.08 * d * x})`;
  if (k === 'hard') return `${n * 2}px ${n * 2}px 0 ${mode === 'dark' ? '#000' : '#241f31'}`;
  if (k === 'outline') return `0 0 0 1px ${mode === 'dark' ? '#55535c' : '#c0bfc6'}, 0 ${n}px ${n * 3}px rgba(0,0,0,${0.06 * d})`;
  // soft (libadwaita-like)
  return `0 ${n}px ${n * 3}px rgba(0,0,0,${0.07 * d * x}), 0 ${n * 2}px ${n * 8}px rgba(0,0,0,${0.07 * d * x}), 0 0 0 1px rgba(0,0,0,${0.03 * d})`;
};
// focus ring css for a focused control (as box-shadow so it follows radius)
window.ringCss = t => {
  const f = t.ring || {}; const w = f.w || 2, off = f.off ?? 2;
  const col = f.col === 'ink' ? t.ink : f.col === 'star' ? '#f5c211' : f.col === 'white' ? '#ffffff' : rgba(t.acc, f.a || 1);
  if (f.k === 'dual') return `0 0 0 ${off}px ${t.view}, 0 0 0 ${off + w}px ${t.ink}, 0 0 0 ${off + w + 2}px ${t.view}`;
  if (f.k === 'glow') return `0 0 0 ${w}px ${rgba(t.acc, 0.35)}, 0 0 14px 2px ${rgba(t.acc, 0.45)}`;
  if (f.k === 'inset') return `inset 0 0 0 ${w}px ${col}`;
  return `0 0 0 ${off}px ${t.view}, 0 0 0 ${off + w}px ${col}`;
};
window.ringOutline = t => { const f = t.ring || {}; return f.k === 'dashed' ? `outline:${f.w || 2}px dashed ${t.accT};outline-offset:${f.off ?? 2}px;` : f.k === 'under' ? `box-shadow:inset 0 -${f.w || 3}px 0 ${t.acc};` : `box-shadow:${ringCss(t)};`; };

// ---------- small shared render helpers ----------
window.H = {
  // generic radius value: 999 means pill
  r: v => (v >= 999 ? '999px' : v + 'px'),
  box: (t, css, inner) => `<div style="font-family:${t.font};color:${t.ink};${css}">${inner}</div>`,
  txt: (t, s, css) => `<span style="font-family:${t.font};${css || ''}">${esc(s)}</span>`,
  art: (k, css) => { const g = { a: 'linear-gradient(135deg,#f5c211,#e66100)', b: 'linear-gradient(135deg,#62a0ea,#613583)', c: 'linear-gradient(135deg,#57e389,#1c71d8)', d: 'linear-gradient(135deg,#dc8add,#c01c28)', e: 'linear-gradient(135deg,#241f31,#62a0ea)', f: 'linear-gradient(135deg,#ffbe6f,#986a44)' }; return `<span style="display:block;background:${g[k] || g.a};${css || ''}"></span>`; },
  w: (px) => `width:${px}px;max-width:100%;`
};
}
