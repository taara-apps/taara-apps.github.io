{
const R = H.r;
// Progress bar
def('progress', [
  { n: 'Adwaita thin', h: 4, r: 999, f: 'GtkProgressBar .osd', d: 'Thin accent bar.' },
  { n: 'Thick', h: 8, r: 999, f: 'Material 3 linear progress' },
  { n: 'Square', h: 6, r: 0, f: 'IBM Carbon progress bar' },
  { n: 'With label', h: 8, r: 999, lab: 1, f: 'Ant Progress', d: 'Percent at the right.' },
  { n: 'Gap and stop dot', h: 4, r: 999, m3: 1, f: 'Material 3 Expressive', d: 'A gap and a dot at the end of the track.' },
  { n: 'Gradient', h: 8, r: 999, grad: 1, f: 'Ant Progress gradient' },
  { n: 'Striped', h: 10, r: 999, stripe: 1, f: 'Bootstrap, KDE', d: 'Moving stripes.' },
  { n: 'Circle', k: 'ring', f: 'Apple download, Ant circle', d: 'Ring around a percent.' },
  { n: 'Wavy', k: 'wave', gk: 3, f: 'Material 3 Expressive wavy', d: 'Wave line while busy.' },
  { n: 'Steps', k: 'steps', f: 'Ant Progress steps', d: 'Separate blocks.' },
  { n: 'Fluent', h: 3, r: 999, f: 'Windows ProgressBar', d: 'Very thin, track only 1 px.' }
], (o, t) => { const v = 0.62; const W = 200;
  if (o.k === 'ring') { const r = 22, c = 2 * Math.PI * r; return `<svg width="60" height="60" viewBox="0 0 60 60"><circle cx="30" cy="30" r="${r}" fill="none" stroke="${C.rgba(t.ink, 0.12)}" stroke-width="5"/><circle cx="30" cy="30" r="${r}" fill="none" stroke="${t.acc}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${c * v} ${c}" transform="rotate(-90 30 30)"/><text x="30" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="${t.ink}">62%</text></svg>`; }
  if (o.k === 'wave') return `<svg width="${W}" height="14"><path d="M0 7 ${Array.from({ length: 12 }, (_, i) => `Q ${i * 10 + 5} ${i % 2 ? 12 : 2} ${i * 10 + 10} 7`).join(' ')}" fill="none" stroke="${t.acc}" stroke-width="4" stroke-linecap="round"/><line x1="128" y1="7" x2="${W - 2}" y2="7" stroke="${C.rgba(t.acc, 0.25)}" stroke-width="4" stroke-linecap="round"/></svg>`;
  if (o.k === 'steps') return `<div style="display:flex;gap:4px">${Array.from({ length: 10 }, (_, i) => `<span style="width:16px;height:8px;background:${i < 6 ? t.acc : C.rgba(t.ink, 0.12)}"></span>`).join('')}</div>`;
  const fill = o.grad ? `linear-gradient(90deg,${C.mix(t.acc, '#ffffff', 0.4)},${t.acc})` : o.stripe ? `repeating-linear-gradient(45deg,${t.acc} 0 8px,${C.mix(t.acc, '#ffffff', 0.25)} 8px 16px)` : t.acc;
  const track = o.m3 ? `<span style="position:absolute;left:${W * v + 4}px;right:0;top:0;bottom:0;border-radius:999px;background:${C.rgba(t.acc, 0.25)}"></span><span style="position:absolute;right:0;top:0;width:${o.h}px;height:${o.h}px;border-radius:50%;background:${t.acc}"></span>` : '';
  const bar = `<div style="position:relative;width:${W}px;height:${o.h}px;border-radius:${R(o.r)};${o.m3 ? '' : `background:${C.rgba(t.ink, o.h <= 3 ? 0.2 : 0.12)};`}overflow:hidden">${track}<span style="position:absolute;left:0;top:0;bottom:0;width:${W * v}px;border-radius:${R(o.r)};background:${fill}"></span></div>`;
  return `<div style="text-align:left"><div style="font-size:12px;color:${t.ink2};margin-bottom:8px">Importing 243 payments</div>${o.lab ? `<div style="display:flex;align-items:center;gap:8px">${bar}<span style="font-size:12px">62%</span></div>` : bar}</div>`; });

// Spinner
def('spinner', [
  { n: 'Adwaita', k: 'arc', f: 'libadwaita AdwSpinner', d: 'A short arc that turns and grows.' },
  { n: 'Apple spokes', k: 'spokes', f: 'iOS and macOS activity indicator' },
  { n: 'Windows dots', k: 'dots', f: 'Windows ProgressRing (older), Windows boot', d: 'Dots that chase round.' },
  { n: 'Material ring', k: 'ring', f: 'Material circular progress', d: 'Arc on a faint track.' },
  { n: 'Three dots', k: 'three', f: 'Chat apps, Ant Spin dots', d: 'Dots that bounce.' },
  { n: 'Pulse', k: 'pulse', f: 'Skeleton pulse', d: 'A dot that grows and fades.' },
  { n: 'HarmonyOS', k: 'arc', w: 4, f: 'HarmonyOS LoadingProgress', d: 'Thicker arc.' },
  { n: 'Bars', k: 'bars', f: 'Audio apps', d: 'Bars that go up and down.' },
  { n: 'Carbon', k: 'arc', w: 2, f: 'IBM Carbon loading', d: 'Thin, square ends.' },
  { n: 'Dual ring', k: 'dual', d: 'Two arcs turning opposite ways.' }
], (o, t) => { const c = t.ink2, a = t.acc, s = 34; const spin = `animation:tspin 1s linear 5`;
  const css = `<style>@keyframes tspin{to{transform:rotate(360deg)}}@keyframes tbob{0%,100%{transform:translateY(0);opacity:.4}50%{transform:translateY(-5px);opacity:1}}@keyframes tpul{0%{transform:scale(.4);opacity:1}100%{transform:scale(1.2);opacity:0}}@keyframes tbar{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}</style>`;
  let g = '';
  if (o.k === 'arc') g = `<svg width="${s}" height="${s}" viewBox="0 0 34 34" style="${spin}"><path d="M17 4 A13 13 0 0 1 30 17" fill="none" stroke="${c}" stroke-width="${o.w || 3}" stroke-linecap="${o.w === 2 ? 'butt' : 'round'}"/></svg>`;
  if (o.k === 'ring' || o.k === 'dual') g = `<svg width="${s}" height="${s}" viewBox="0 0 34 34" style="${spin}"><circle cx="17" cy="17" r="13" fill="none" stroke="${o.k === 'ring' ? C.rgba(a, 0.2) : 'none'}" stroke-width="4"/><path d="M17 4 A13 13 0 0 1 30 17" fill="none" stroke="${a}" stroke-width="4" stroke-linecap="round"/>${o.k === 'dual' ? `<path d="M17 30 A13 13 0 0 1 4 17" fill="none" stroke="${C.rgba(a, 0.5)}" stroke-width="4" stroke-linecap="round"/>` : ''}</svg>`;
  if (o.k === 'spokes') g = `<svg width="${s}" height="${s}" viewBox="0 0 34 34" style="animation:tspin 1s steps(8) 5">${Array.from({ length: 8 }, (_, i) => `<line x1="17" y1="5" x2="17" y2="11" stroke="${c}" stroke-width="3" stroke-linecap="round" opacity="${0.2 + i * 0.1}" transform="rotate(${i * 45} 17 17)"/>`).join('')}</svg>`;
  if (o.k === 'dots') g = `<svg width="${s}" height="${s}" viewBox="0 0 34 34" style="${spin}">${Array.from({ length: 6 }, (_, i) => `<circle cx="17" cy="5" r="${1.5 + i * 0.35}" fill="${a}" transform="rotate(${i * 50} 17 17)"/>`).join('')}</svg>`;
  if (o.k === 'three') g = `<span style="display:flex;gap:4px">${[0, 1, 2].map(i => `<span style="width:9px;height:9px;border-radius:50%;background:${a};animation:tbob 1s ${i * 0.15}s 4"></span>`).join('')}</span>`;
  if (o.k === 'pulse') g = `<span style="display:block;width:30px;height:30px;border-radius:50%;background:${a};animation:tpul 1.2s ease-out 4"></span>`;
  if (o.k === 'bars') g = `<span style="display:flex;gap:4px;align-items:center;height:28px">${[0, 1, 2, 3].map(i => `<span style="width:5px;height:28px;border-radius:2px;background:${a};animation:tbar .9s ${i * 0.12}s 4"></span>`).join('')}</span>`;
  return `${css}<div style="display:flex;flex-direction:column;align-items:center;gap:8px">${g}<span style="font-size:12px;color:${t.ink2}">Loading library\u2026</span></div>`; });

// Level bar
def('levelbar', [
  { n: 'Adwaita', k: 'bar', segs: 0, f: 'GtkLevelBar', d: 'Colour changes from low to full.' },
  { n: 'Blocks', k: 'bar', segs: 5, f: 'GtkLevelBar discrete mode' },
  { n: 'Password strength', k: 'pw', f: 'Ant, TDesign, every sign-up page', d: 'Segments with a word.' },
  { n: 'Battery', k: 'batt', f: 'iOS and Android battery', d: 'Battery shape.' },
  { n: 'Signal bars', k: 'sig', f: 'Phones, Wi-Fi', d: 'Rising bars.' },
  { n: 'Storage', k: 'stack', f: 'macOS and iOS storage', d: 'Coloured parts in one bar.' },
  { n: 'Volume', k: 'vol', f: 'Audio meters', d: 'Green, yellow, red.' },
  { n: 'Ring', k: 'ring', f: 'Apple Watch rings, WHOOP', d: 'Circle that fills.' },
  { n: 'Gauge', k: 'gauge', f: 'Ant Dashboard progress, Fiori', d: 'Half circle.' },
  { n: 'Dots', k: 'dots', f: 'Skill levels, Ant Rate-like', d: 'Five dots.' }
], (o, t) => { const v = 0.6; const lvl = v < 0.25 ? t.redBg : v < 0.5 ? '#e5a50a' : t.greenBg;
  if (o.k === 'bar') return `<div style="display:flex;gap:${o.segs ? 3 : 0}px;width:180px;height:8px;border-radius:999px;overflow:hidden;background:${o.segs ? 'none' : C.rgba(t.ink, 0.12)}">${o.segs ? Array.from({ length: o.segs }, (_, i) => `<span style="flex:1;border-radius:2px;background:${i < 3 ? lvl : C.rgba(t.ink, 0.12)}"></span>`).join('') : `<span style="width:${v * 100}%;background:${lvl}"></span>`}</div>`;
  if (o.k === 'pw') return `<div style="width:190px;text-align:left"><div style="display:flex;gap:4px">${[0, 1, 2, 3].map(i => `<span style="flex:1;height:5px;border-radius:4px;background:${i < 3 ? t.greenBg : C.rgba(t.ink, 0.12)}"></span>`).join('')}</div><div style="font-size:12px;color:${C.fixText(t.green, t.win, 4.5)};margin-top:4px;font-weight:600">Strong</div></div>`;
  if (o.k === 'batt') return `<div style="display:flex;align-items:center;gap:2px"><span style="display:block;width:44px;height:20px;border-radius:8px;box-shadow:inset 0 0 0 1.5px ${t.ink2};padding:2.4px"><span style="display:block;height:100%;width:${v * 100}%;border-radius:2.5px;background:${t.ink}"></span></span><span style="width:2px;height:7px;border-radius:1px;background:${t.ink2}"></span><span style="margin-left:8px;font-size:14px;font-weight:600">60%</span></div>`;
  if (o.k === 'sig') return `<div style="display:flex;align-items:flex-end;gap:4px;height:24px">${[8, 13, 18, 24].map((h, i) => `<span style="width:5px;height:${h}px;border-radius:1px;background:${i < 3 ? t.ink : C.rgba(t.ink, 0.2)}"></span>`).join('')}</div>`;
  if (o.k === 'stack') return `<div style="width:200px;text-align:left"><div style="display:flex;height:12px;border-radius:4px;overflow:hidden;gap:1px">${[['#e01b24', 28], ['#1c71d8', 18], ['#e5a50a', 10], [C.rgba(t.ink, 0.15), 44]].map(([c, w]) => `<span style="width:${w}%;background:${c}"></span>`).join('')}</div><div style="font-size:12px;color:${t.ink2};margin-top:4px">Photos \u00b7 Music \u00b7 Apps</div></div>`;
  if (o.k === 'vol') return `<div style="display:flex;gap:2px">${Array.from({ length: 14 }, (_, i) => `<span style="width:9px;height:12px;border-radius:1px;background:${i < 9 ? (i < 6 ? t.greenBg : i < 8 ? '#e5a50a' : '#e01b24') : C.rgba(t.ink, 0.12)}"></span>`).join('')}</div>`;
  if (o.k === 'ring') { const r = 22, c = 2 * Math.PI * r; return `<svg width="56" height="56" viewBox="0 0 56 56"><circle cx="28" cy="28" r="${r}" fill="none" stroke="${C.rgba(t.acc, 0.2)}" stroke-width="7"/><circle cx="28" cy="28" r="${r}" fill="none" stroke="${t.acc}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${c * v} ${c}" transform="rotate(-90 28 28)"/></svg>`; }
  if (o.k === 'gauge') { const r = 32, c = Math.PI * r; return `<svg width="80" height="48" viewBox="0 0 80 48"><path d="M8 42 A32 32 0 0 1 72 42" fill="none" stroke="${C.rgba(t.ink, 0.12)}" stroke-width="8" stroke-linecap="round"/><path d="M8 42 A32 32 0 0 1 72 42" fill="none" stroke="${t.acc}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${c * v} ${c}"/><text x="40" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="${t.ink}">60%</text></svg>`; }
  return `<div style="display:flex;gap:4px">${[0, 1, 2, 3, 4].map(i => `<span style="width:12px;height:12px;border-radius:50%;background:${i < 3 ? t.acc : C.rgba(t.ink, 0.15)}"></span>`).join('')}</div>`; });

// Toast
window.toastHtml = (o, t, msg, act) => { msg = msg || 'Song removed'; act = act === undefined ? 'Undo' : act; let bg = t.inkline, fg = '#fff', ab = 'rgba(255,255,255,.15)', ac = '#fff';
  if (o.k === 'light') { bg = t.view; fg = t.ink; ab = t.fill; ac = t.ink; } if (o.k === 'acc') { bg = t.acc; fg = t.onAcc; ab = C.rgba(t.onAcc, 0.2); ac = t.onAcc; } if (o.k === 'tint') { bg = C.mix(t.view, t.acc, 0.15); fg = t.ink; ab = 'transparent'; ac = t.accT; }
  if (o.k === 'm3') { bg = t.mode === 'dark' ? '#e6e0e9' : '#322f35'; fg = t.mode === 'dark' ? '#322f35' : '#f5eff7'; ab = 'transparent'; ac = t.mode === 'dark' ? '#6750a4' : '#d0bcff'; }
  const sh = o.k === 'light' || o.k === 'tint' ? (t.sh(2) === 'none' ? `0 0 0 1px ${t.sep}` : `0 0 0 1px ${t.sep},` + t.sh(2)) : t.inkSh;
  const icon = o.icon ? t.i('ok', 16, o.k === 'light' ? t.green : fg) : '';
  const h = o.h || 40, ins = (h - 28) / 2, ar = o.r >= 999 ? 999 : Math.max(o.r - ins, 0);
  return `<div style="display:inline-flex;align-items:center;gap:12px;min-height:${h}px;padding:0 ${act || o.close ? ins : 16}px 0 ${o.icon ? 12 : 16}px;border-radius:${R(o.r)};background:${bg};color:${fg};box-shadow:${o.k === 'line' ? `inset 3px 0 0 ${t.acc},0 0 0 1px ${t.sep}` : sh};font-size:14px;${o.k === 'line' ? `background:${t.view};color:${t.ink};` : ''}">${icon}<span>${msg}</span>${act ? `<span style="display:inline-flex;align-items:center;height:28px;padding:0 12px;border-radius:${R(ar)};background:${o.k === 'line' ? t.fill : ab};color:${o.k === 'line' ? t.accT : ac};font-weight:700">${act}</span>` : ''}${o.close ? `<span style="display:grid;place-items:center;width:28px;height:28px">${ic('close', 16, o.k === 'light' || o.k === 'line' ? t.ink2 : fg, { sw: 1.8, cap: 'round' })}</span>` : ''}</div>`; };
def('toast', [
  { n: 'Adwaita', k: 'dark', r: 999, f: 'libadwaita AdwToast', d: 'Dark pill near the bottom, Undo button.' },
  { n: 'Material snackbar', k: 'm3', r: 4, h: 48, f: 'Material 3 snackbar', d: 'Square-ish, coloured action text.' },
  { n: 'Windows', k: 'light', r: 8, icon: 1, close: 1, f: 'Windows InfoBar / toast', d: 'Light card with an icon and close.' },
  { n: 'iOS HUD', k: 'light', r: 999, icon: 1, act: '', f: 'iOS banners, Dynamic Island alerts', d: 'Pill with an icon, no button.' },
  { n: 'Ant message', k: 'light', r: 8, icon: 1, act: '', f: 'Ant Design message', d: 'Small white box at the top.' },
  { n: 'HarmonyOS', k: 'dark', r: 999, act: '', f: 'HarmonyOS promptAction.showToast', d: 'Short text, no action.' },
  { n: 'Accent', k: 'acc', r: 12, d: 'Accent background.' },
  { n: 'Tinted', k: 'tint', r: 12, icon: 1, f: 'Arco, TDesign message' },
  { n: 'Carbon', k: 'line', r: 0, close: 1, f: 'IBM Carbon toast', d: 'Coloured edge on the left.' },
  { n: 'Rounded box', k: 'dark', r: 12, f: 'Sonner (web), Linear' }
], (o, t) => toastHtml(o, t, 'Song removed', o.act !== undefined ? o.act : 'Undo'));

// Banner
def('banner', [
  { n: 'Adwaita banner', k: 'adw', f: 'libadwaita AdwBanner', d: 'Strip under the header bar with a button.' },
  { n: 'Windows InfoBar', k: 'win', r: 6, f: 'Windows InfoBar', d: 'Icon, title, message, close.' },
  { n: 'Ant Alert', k: 'ant', r: 8, f: 'Ant Design Alert', d: 'Tinted box with border.' },
  { n: 'Carbon inline', k: 'carbon', r: 0, f: 'IBM Carbon inline notification', d: 'Coloured edge.' },
  { n: 'Material banner', k: 'm3', f: 'Material banner', d: 'Text and two text buttons.' },
  { n: 'Accent strip', k: 'acc', f: 'Websites, macOS Ventura', d: 'Solid accent strip.' },
  { n: 'Warning yellow', k: 'warn', r: 10, f: 'Every system', d: 'For problems to fix.' },
  { n: 'Floating card', k: 'float', r: 14, f: 'HarmonyOS, iOS', d: 'Rounded card at the top.' },
  { n: 'Quiet', k: 'quiet', r: 8, f: 'GitHub, Notion', d: 'Grey box, small text.' },
  { n: 'Spectrum', k: 'spec', r: 4, f: 'Adobe Spectrum in-line alert', d: 'Border all round, icon at right.' }
], (o, t) => { const msg = 'Library folder not found'; const sub = 'Music was moved or the drive is not plugged in.';
  if (o.k === 'adw') return `<div style="width:236px;border-radius:12px;overflow:hidden;box-shadow:0 0 0 1px ${t.sep}"><div style="height:30px;background:${t.win};box-shadow:inset 0 -1px 0 ${t.sep}"></div><div style="display:flex;align-items:center;gap:8px;padding:8px 12px;background:${C.mix(t.view, t.acc, 0.18)};font-size:12px"><span style="flex:1;text-align:center">${msg}</span>${btnHtml({ k: 'fill', r: 999, h: 26, fs: 12 }, t, 'pri', 'Choose')}</div><div style="height:40px;background:${t.view}"></div></div>`;
  if (o.k === 'acc') return `<div style="width:236px;padding:8px 12px;background:${t.acc};color:${t.onAcc};font-size:12px;display:flex;justify-content:space-between;align-items:center;border-radius:8px"><b>${msg}</b><u>Fix</u></div>`;
  if (o.k === 'm3') return `<div style="width:236px;text-align:left;background:${t.view};box-shadow:inset 0 -1px 0 ${t.sep};padding:12px 12px;font-size:14px"><div style="display:flex;gap:12px">${t.i('folder', 20, t.accT)}<div>${msg}</div></div><div style="display:flex;justify-content:flex-end;gap:12px;margin-top:8px;color:${t.accT};font-weight:700;font-size:14px"><span>Dismiss</span><span>Choose</span></div></div>`;
  const c = o.k === 'warn' ? '#e5a50a' : o.k === 'carbon' || o.k === 'spec' ? t.acc : t.acc; const tc = o.k === 'warn' ? C.fixText('#c88800', t.view, 4.5) : t.accT;
  let st = `width:236px;display:flex;gap:8px;padding:12px 12px;border-radius:${R(o.r)};text-align:left;font-size:14px;`;
  if (o.k === 'win') st += `background:${C.mix(t.view, c, 0.1)};box-shadow:0 0 0 1px ${C.rgba(c, 0.3)};`;
  if (o.k === 'ant') st += `background:${C.mix(t.view, c, 0.1)};box-shadow:0 0 0 1px ${C.rgba(c, 0.4)};`;
  if (o.k === 'carbon') st += `background:${C.mix(t.view, c, 0.08)};box-shadow:inset 3px 0 0 ${c};`;
  if (o.k === 'warn') st += `background:${C.rgba('#f5c211', 0.22)};`;
  if (o.k === 'float') return `<div style="width:300px;padding:12px 8px 8px 16px;border-radius:16px;text-align:left;font-size:14px;background:${t.view};box-shadow:${t.sh(2) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(2)}"><div style="display:flex;gap:12px;align-items:flex-start">${t.i('info', 20, tc)}<div style="flex:1"><b>${msg}</b><div style="font-size:12px;color:${t.ink2}">${sub}</div></div>${iconBtn({ k: 'flat', r: 999, s: 34 }, t, 'close')}</div><div style="display:flex;justify-content:flex-end;margin-top:8px">${btnHtml(opt('button'), t, 'sec', 'Choose Folder')}</div></div>`;
  if (o.k === 'quiet') st += `background:${t.fill};`;
  if (o.k === 'spec') st += `background:${t.view};box-shadow:inset 0 0 0 2px ${c};flex-direction:row-reverse;`;
  return `<div style="${st}">${t.i(o.k === 'warn' ? 'warn' : 'info', 20, tc)}<div style="flex:1"><b>${msg}</b><div style="font-size:12px;color:${t.ink2}">${sub}</div></div>${o.k === 'win' || o.k === 'carbon' ? t.i('close', 16, t.ink2) : ''}</div>`; });

// Badge
def('badge', [
  { n: 'Accent count', k: 'count', bg: 'acc', f: 'GNOME, Ant Badge' },
  { n: 'Red count', k: 'count', bg: 'red', f: 'iOS, Android, Windows', d: 'Red circle with a number.' },
  { n: 'Dot', k: 'dot', bg: 'red', f: 'Material small badge, Ant dot' },
  { n: 'Accent dot', k: 'dot', bg: 'acc', f: 'macOS, HarmonyOS' },
  { n: 'Tinted pill', k: 'pill', f: 'Fluent, GitHub labels', d: 'Soft tint with text.' },
  { n: 'Outlined', k: 'outline', f: 'Carbon tag, Spectrum badge' },
  { n: 'Text badge', k: 'text', f: 'Ant Ribbon, Apple \u201cNew\u201d', d: 'A word such as New.' },
  { n: 'Square', k: 'sq', f: 'IBM Carbon', d: 'Sharp corners.' },
  { n: 'Ring cut-out', k: 'count', bg: 'red', ring: 1, f: 'iOS, Material', d: 'Gap ring around the badge.' },
  { n: 'Neutral', k: 'count', bg: 'grey', f: 'GNOME sidebar counts', d: 'Grey number, for less urgent counts.' }
], (o, t) => { const bgc = o.bg === 'red' ? t.redBg : o.bg === 'grey' ? C.rgba(t.ink, 0.12) : t.acc; const fgc = o.bg === 'grey' ? t.ink : o.bg === 'red' ? '#fff' : t.onAcc;
  const host = (b, n) => `<span style="position:relative;display:inline-block">${iconBtn({ k: 'neutral', r: 999, s: 34 }, t, n || 'bell')}${b}</span>`;
  const pos = `position:absolute;right:-4px;top:-4px;${o.ring ? `box-shadow:0 0 0 2px ${t.view};` : ''}`;
  let a;
  if (o.k === 'count') a = host(`<span style="${pos}min-width:18px;height:18px;padding:0 4px;border-radius:9px;background:${bgc};color:${fgc};font-size:12px;font-weight:800;display:grid;place-items:center;box-sizing:border-box">3</span>`);
  else if (o.k === 'dot') a = host(`<span style="position:absolute;right:2px;top:2px;width:9px;height:9px;border-radius:50%;background:${bgc};box-shadow:0 0 0 2px ${t.view}"></span>`);
  else { const chip = { pill: `background:${t.tint};color:${t.accT};border-radius:999px;`, outline: `box-shadow:inset 0 0 0 1px ${t.accT};color:${t.accT};border-radius:999px;`, text: `background:${t.acc};color:${t.onAcc};border-radius:4px;text-transform:uppercase;letter-spacing:.04em;font-size:12px;`, sq: `background:${t.acc};color:${t.onAcc};` }[o.k];
    a = `<span style="display:inline-flex;align-items:center;gap:8px;font-size:14px">Inbox<span style="padding:2px 8px;font-size:12px;font-weight:800;${chip}">${o.k === 'text' ? 'New' : '12'}</span></span>`; }
  return `<div style="display:flex;gap:16px;align-items:center">${a}${o.k === 'count' || o.k === 'dot' ? `<span style="display:inline-flex;align-items:center;gap:8px;font-size:14px">Inbox${o.k === 'dot' ? `<span style="width:8px;height:8px;border-radius:50%;background:${bgc}"></span>` : `<span style="min-width:20px;padding:1px 8px;border-radius:999px;background:${bgc};color:${fgc};font-size:12px;font-weight:800;text-align:center">12</span>`}</span>` : ''}</div>`; });

// Empty state
def('statuspage', [
  { n: 'Adwaita', k: 'icon', f: 'libadwaita AdwStatusPage', d: 'Large grey icon, title, text, pill button.' },
  { n: 'Apple', k: 'icon', small: 1, f: 'ContentUnavailableView', d: 'Smaller icon, quiet text.' },
  { n: 'Illustration', k: 'illus', f: 'Material, Ant Empty, TDesign' },
  { n: 'Ant Empty', k: 'ant', f: 'Ant Design Empty', d: 'Small grey box drawing, short text.' },
  { n: 'Icon in circle', k: 'circle', f: 'HarmonyOS, Fluent', d: 'Icon in a tinted circle.' },
  { n: 'Accent icon', k: 'icon', acc: 1, d: 'Icon in the accent colour.' },
  { n: 'Steps to start', k: 'steps', f: 'Notion, Linear onboarding', d: 'Two or three first steps.' },
  { n: 'Drop zone', k: 'drop', f: 'Upload pages, Raag import', d: 'Dashed area to drop files.' },
  { n: 'Text only', k: 'text', f: 'Carbon, terminal-like apps' },
  { n: 'Big emoji', k: 'emoji', f: 'Friendly apps', d: 'One large emoji.' }
], (o, t) => { const title = 'No music yet', sub = 'Add a folder to start listening.';
  const btn = btnHtml({ k: 'fill', r: 999, h: 34 }, t, 'pri', 'Add Folder');
  if (o.k === 'text') return `<div style="text-align:left;max-width:220px"><b>${title}</b><div style="font-size:14px;color:${t.ink2};margin:2px 0 8px">${sub}</div><span style="color:${t.accT};font-weight:700;font-size:14px">Add folder \u2192</span></div>`;
  if (o.k === 'drop') return `<div style="width:220px;padding:16px 12px;border-radius:16px;box-shadow:inset 0 0 0 2px ${C.rgba(t.ink, 0.15)};background-image:none;outline:2px dashed ${C.rgba(t.ink, 0.25)};outline-offset:-2px;text-align:center">${t.i('upload', 30, t.ink2)}<b style="display:block;margin-top:8px">Drop music here</b><div style="font-size:12px;color:${t.ink2}">or <span style="color:${t.accT};font-weight:700">choose a folder</span></div></div>`;
  if (o.k === 'steps') return `<div style="width:240px;text-align:left"><b style="font-size:16px">${title}</b><div style="font-size:14px;color:${t.ink2};margin-top:2px">Raag plays the music files on this computer.</div><div style="margin-top:12px;display:flex;flex-direction:column;gap:8px;font-size:14px">${['Add a music folder', 'Pick a song to play', 'Like songs to make mixes'].map((s, i) => `<div><div style="display:flex;gap:8px;align-items:center"><span style="width:20px;height:20px;border-radius:50%;background:${i ? t.fill : t.acc};color:${i ? t.ink2 : t.onAcc};display:grid;place-items:center;font-size:12px;font-weight:700;flex:none">${i + 1}</span>${s}</div>${i ? '' : `<div style="margin:8px 0 4px 28px">${btn}</div>`}</div>`).join('')}</div></div>`;
  const top = o.k === 'icon' ? t.i('music', o.small ? 40 : 64, o.acc ? t.accT : C.rgba(t.ink, 0.35)) : o.k === 'circle' ? `<span style="display:grid;place-items:center;width:64px;height:64px;border-radius:50%;background:${t.tint};margin:0 auto">${t.i('music', 30, t.accT)}</span>` : o.k === 'emoji' ? '<div style="font-size:46px">\u{1F3B5}</div>' : o.k === 'ant' ? `<svg width="64" height="40" viewBox="0 0 64 40"><ellipse cx="32" cy="34" rx="28" ry="5" fill="${C.rgba(t.ink, 0.07)}"/><path d="M12 14 L20 4 H44 L52 14 V30 H12 Z" fill="none" stroke="${C.rgba(t.ink, 0.25)}" stroke-width="1.5"/><path d="M12 14 H24 a8 4 0 0 0 16 0 H52" fill="${t.fill}" stroke="${C.rgba(t.ink, 0.25)}" stroke-width="1.5"/></svg>` : `<div style="position:relative;width:80px;height:60px;margin:0 auto">${H.art('c', 'position:absolute;inset:10px 0 0 16px;border-radius:12px;transform:rotate(-8deg)')}${H.art('d', 'position:absolute;inset:0 18px 10px 0;border-radius:12px')}</div>`;
  return `<div style="text-align:center;max-width:220px">${top}<b style="display:block;font-size:16px;margin-top:8px">${title}</b><div style="font-size:14px;color:${t.ink2};margin:2px 0 12px">${sub}</div>${o.k === 'ant' ? btnHtml({ k: 'fill', r: 6, h: 30 }, t, 'pri', 'Add Folder') : btn}</div>`; });

// Skeleton
def('skeleton', [
  { n: 'Pulse', k: 'pulse', r: 6, f: 'Material, Ant Skeleton active', d: 'Grey shapes gently fade.' },
  { n: 'Shimmer', k: 'shim', r: 6, f: 'Facebook, YouTube, TDesign', d: 'Light sweeps across.' },
  { n: 'Still', k: 'still', r: 6, f: 'Carbon skeleton (no motion)', d: 'For reduced motion.' },
  { n: 'Round', k: 'pulse', r: 999, f: 'HarmonyOS, iOS', d: 'Pill-shaped lines.' },
  { n: 'Square', k: 'still', r: 0, f: 'IBM Carbon' },
  { n: 'Tinted', k: 'pulse', r: 6, tint: 1, d: 'Shapes tinted with the accent.' },
  { n: 'Card layout', k: 'card', r: 12, f: 'Feeds, Raag home', d: 'Matches a cover grid.' },
  { n: 'Blurred preview', k: 'blur', r: 8, f: 'BlurHash, Apple Photos', d: 'Blurry version of the image.' },
  { n: 'Spinner instead', k: 'spin', f: 'GNOME (no skeletons)', d: 'Just a spinner in the middle.' },
  { n: 'Text lines only', k: 'lines', r: 4, f: 'Notion, docs', d: 'Lines for text.' }
], (o, t) => { const g = o.tint ? C.rgba(t.acc, 0.18) : C.rgba(t.ink, 0.1);
  const anim = o.k === 'pulse' || o.k === 'card' || o.k === 'lines' ? 'animation:tpls 1.4s ease-in-out 3;' : o.k === 'shim' ? `background:linear-gradient(90deg,${g} 30%,${C.rgba(t.ink, 0.03)} 50%,${g} 70%) 0 0/300% 100%;animation:tshm 1.4s linear 3;` : '';
  const css = '<style>@keyframes tpls{0%,100%{opacity:1}50%{opacity:.45}}@keyframes tshm{from{background-position:100% 0}to{background-position:0 0}}@keyframes tspin{to{transform:rotate(360deg)}}</style>';
  const b = (w, h, r) => `<span style="display:block;width:${w};height:${h}px;border-radius:${R(r ?? o.r)};background:${g};${anim}"></span>`;
  if (o.k === 'spin') return `${css}<div style="width:200px;height:90px;display:grid;place-items:center">${ic('more', 1, 'transparent')}<svg width="30" height="30" viewBox="0 0 34 34" style="animation:tspin 1s linear 5"><path d="M17 4 A13 13 0 0 1 30 17" fill="none" stroke="${t.ink2}" stroke-width="3" stroke-linecap="round"/></svg></div>`;
  if (o.k === 'blur') return `<div style="width:200px;height:96px;border-radius:${R(o.r)};overflow:hidden">${H.art('d', 'width:100%;height:100%;filter:blur(10px);transform:scale(1.2)')}</div>`;
  if (o.k === 'card') return `${css}<div style="display:flex;gap:8px">${[0, 1, 2].map(() => `<div style="width:62px">${b('62px', 62)}<div style="height:6px"></div>${b('50px', 8, 4)}<div style="height:4px"></div>${b('34px', 8, 4)}</div>`).join('')}</div>`;
  if (o.k === 'lines') return `${css}<div style="width:200px;display:flex;flex-direction:column;gap:8px">${b('70%', 14)}${b('100%', 10)}${b('92%', 10)}${b('60%', 10)}</div>`;
  return `${css}<div style="width:210px;display:flex;flex-direction:column;gap:12px">${[0, 1].map(() => `<div style="display:flex;gap:12px;align-items:center">${b('40px', 40, o.r >= 999 ? 999 : 8)}<div style="flex:1;display:flex;flex-direction:column;gap:8px">${b('80%', 10)}${b('50%', 10)}</div></div>`).join('')}</div>`; });

// Statistic
def('statistic', [
  { n: 'Big number', k: 'big', f: 'Ant Statistic, Fiori KPI', d: 'Label above, big value below.' },
  { n: 'With trend', k: 'trend', f: 'Dashboards everywhere', d: 'Green or red change.' },
  { n: 'Card', k: 'card', r: 12, f: 'Material, HarmonyOS cards' },
  { n: 'With sparkline', k: 'spark', r: 12, f: 'Stripe, Linear', d: 'Small line chart beside it.' },
  { n: 'Ring', k: 'ring', f: 'Apple Fitness, WHOOP', d: 'Number inside a ring.' },
  { n: 'Row of three', k: 'row', f: 'App Store ratings strip', d: 'Values side by side with dividers.' },
  { n: 'Accent tile', k: 'acc', r: 16, f: 'HarmonyOS service widget' },
  { n: 'Carbon tile', k: 'card', r: 0, f: 'IBM Carbon' },
  { n: 'Countdown', k: 'count', f: 'Ant Statistic.Countdown', d: 'Time left, ticking.' },
  { n: 'Compact', k: 'compact', f: 'Status bars, GNOME', d: 'Icon and value on one line.' }
], (o, t) => { const L = 'Spent this month', V = '\u20b918,450';
  const trend = `<span style="font-size:12px;font-weight:700;color:${t.green}">\u25B2 8%</span>`;
  if (o.k === 'ring') { const r = 30, c = 2 * Math.PI * r; return `<svg width="76" height="76" viewBox="0 0 76 76"><circle cx="38" cy="38" r="${r}" fill="none" stroke="${C.rgba(t.acc, 0.2)}" stroke-width="7"/><circle cx="38" cy="38" r="${r}" fill="none" stroke="${t.acc}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${c * 0.62} ${c}" transform="rotate(-90 38 38)"/><text x="38" y="38" text-anchor="middle" font-size="15" font-weight="800" fill="${t.ink}">62%</text><text x="38" y="52" text-anchor="middle" font-size="9" fill="${t.ink2}">of budget</text></svg>`; }
  if (o.k === 'row') return `<div style="display:flex;font-size:12px;color:${t.ink2};text-align:center">${[['4.8', 'Rating'], ['12', 'Songs'], ['#3', 'Chart']].map(([v, l], i) => `<div style="padding:0 12px;${i ? `box-shadow:inset 1px 0 0 ${t.sep}` : ''}"><b style="display:block;font-size:32px;line-height:1.1;font-variant-numeric:tabular-nums;color:${t.ink}">${v}</b>${l}</div>`).join('')}</div>`;
  if (o.k === 'compact') return `<span style="display:inline-flex;gap:8px;align-items:center;font-size:14px">${t.i('clock', 16, t.ink2)}<b>41 h</b><span style="color:${t.ink2}">played</span></span>`;
  if (o.k === 'count') return `<div style="text-align:left"><div style="font-size:12px;color:${t.ink2}">Bill due in</div><b style="font-size:26px;font-variant-numeric:tabular-nums;letter-spacing:.02em">02:14:37</b></div>`;
  const spark = `<svg width="60" height="24"><polyline points="0,20 10,16 20,18 30,10 40,12 50,4 60,6" fill="none" stroke="${t.acc}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const inner = `<div style="font-size:12px;color:${o.k === 'acc' ? t.onAcc : t.ink2}">${L}</div><div style="display:flex;align-items:baseline;gap:8px"><b style="font-size:26px">${V}</b>${o.k === 'trend' || o.k === 'spark' ? trend : ''}</div>`;
  if (o.k === 'big' || o.k === 'trend') return `<div style="text-align:left">${inner}</div>`;
  const st = o.k === 'acc' ? `background:${t.acc};color:${t.onAcc};` : `background:${t.view};box-shadow:0 0 0 1px ${t.sep};`;
  return `<div style="width:210px;padding:12px;border-radius:${R(o.r)};${st}text-align:left;display:flex;justify-content:space-between;align-items:flex-end"><div>${inner}</div>${o.k === 'spark' ? spark : ''}</div>`; });

// Inline loading
def('inlineload', [
  { n: 'Spinner in button', k: 'btn', f: 'libadwaita, Ant Button loading', d: 'Spinner replaces the label.' },
  { n: 'Spinner and text', k: 'btntext', f: 'Material, Fluent', d: 'Spinner beside \u201cSaving\u2026\u201d.' },
  { n: 'Spinner in row', k: 'row', f: 'GNOME Settings rows' },
  { n: 'Status text', k: 'carbon', f: 'IBM Carbon InlineLoading', d: 'Spinner, then a check and \u201cSaved\u201d.' },
  { n: 'Progress in button', k: 'fill', f: 'App Store download, HarmonyOS', d: 'Button fills from left to right.' },
  { n: 'Ring button', k: 'ring', f: 'App Store download ring' },
  { n: 'Dots in text', k: 'dots', f: 'Chat apps', d: 'Saving with animated dots.' },
  { n: 'Field spinner', k: 'field', f: 'Search fields, Ant Input loading', d: 'Spinner inside the field.' },
  { n: 'Bar under header', k: 'bar', f: 'Web browsers, GNOME Web', d: 'Thin bar at the top.' },
  { n: 'Disabled only', k: 'dis', f: 'Older apps', d: 'Button greys out; no spinner.' }
], (o, t) => { const css = '<style>@keyframes tspin{to{transform:rotate(360deg)}}@keyframes tbob{0%,100%{opacity:.3}50%{opacity:1}}</style>';
  const sp = (c, s) => `<svg width="${s || 16}" height="${s || 16}" viewBox="0 0 34 34" style="animation:tspin 1s linear 5;flex:none"><path d="M17 4 A13 13 0 0 1 30 17" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/></svg>`;
  const base = `display:inline-flex;align-items:center;justify-content:center;gap:8px;height:36px;padding:0 16px;border-radius:999px;font-weight:700;font-size:14px;`;
  let g;
  if (o.k === 'btn') g = `<span style="${base}min-width:96px;background:${t.acc};color:${t.onAcc}">${sp(t.onAcc)}</span>`;
  if (o.k === 'btntext') g = `<span style="${base}background:${t.acc};color:${t.onAcc}">${sp(t.onAcc)}Saving\u2026</span>`;
  if (o.k === 'row') g = rowsHtml({ k: 'boxed', r: 12, h: 42 }, t, [{ t: 'Scanning library', end: sp(t.ink2, 18) }]);
  if (o.k === 'carbon') g = `<div style="display:flex;flex-direction:column;gap:8px;font-size:14px;text-align:left"><span style="display:flex;gap:8px;align-items:center">${sp(t.acc)}Saving\u2026</span><span style="display:flex;gap:8px;align-items:center;color:${t.green}">${t.i('ok', 16, t.green)}Saved</span></div>`;
  if (o.k === 'fill') g = `<span style="${base}position:relative;overflow:hidden;background:${t.tint};color:${t.accT};width:120px"><span style="position:absolute;left:0;top:0;bottom:0;width:58%;background:${C.rgba(t.acc, 0.35)}"></span><span style="position:relative">58%</span></span>`;
  if (o.k === 'ring') { const r = 13, c = 2 * Math.PI * r; g = `<svg width="34" height="34" viewBox="0 0 34 34"><circle cx="17" cy="17" r="${r}" fill="none" stroke="${C.rgba(t.ink, 0.15)}" stroke-width="2.5"/><circle cx="17" cy="17" r="${r}" fill="none" stroke="${t.acc}" stroke-width="2.5" stroke-dasharray="${c * 0.4} ${c}" transform="rotate(-90 17 17)"/><rect x="13" y="13" width="8" height="8" rx="1.5" fill="${t.acc}"/></svg>`; }
  if (o.k === 'dots') g = `<span style="font-size:14px">Saving${[0, 1, 2].map(i => `<span style="animation:tbob 1s ${i * 0.2}s 4">.</span>`).join('')}</span>`;
  if (o.k === 'field') g = fieldHtml(opt('search'), t, `${t.i('search', 16, t.ink2)}<span style="flex:1">powfu</span>${sp(t.ink2)}`, 1);
  if (o.k === 'bar') g = `<div style="width:220px;border-radius:8px;overflow:hidden;box-shadow:0 0 0 1px ${t.sep}"><div style="height:30px;background:${t.win}"></div><div style="height:3px;background:${C.rgba(t.acc, 0.2)}"><span style="display:block;width:45%;height:100%;background:${t.acc}"></span></div><div style="height:50px;background:${t.view}"></div></div>`;
  if (o.k === 'dis') g = `<span style="${base}background:${t.fill};color:${t.ink2};opacity:.6">Save</span>`;
  return css + g; });
}
