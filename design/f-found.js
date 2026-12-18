{
const btn = (t, txt, r) => `<span style="display:inline-flex;align-items:center;gap:8px;height:34px;padding:0 16px;border-radius:${r || 999}px;background:${t.acc};color:${t.onAcc};font-weight:600;font-size:14px">${t.i('play', 16, t.onAcc)}${txt}</span>`;
const sw = (t, on) => switchHtml(opt('switch'), t, on);

// Accent colour
def('accent', [
  { n: 'Taara blue', c: '#1c71d8', dk: '#3584e4', f: 'GNOME default accent', d: 'Calm, familiar on Linux.' },
  { n: 'Teal', c: '#2190a4', dk: '#2190a4', f: 'GNOME accent set' },
  { n: 'Green', c: '#3a944a', dk: '#3a944a', f: 'GNOME accent set' },
  { n: 'Amber', c: '#c88800', dk: '#c88800', f: 'GNOME accent set' },
  { n: 'Orange', c: '#ed5b00', dk: '#ed5b00', f: 'GNOME accent set, Ubuntu' },
  { n: 'Red', c: '#e62d42', dk: '#e62d42', f: 'GNOME accent set' },
  { n: 'Pink', c: '#d56199', dk: '#d56199', f: 'GNOME accent set' },
  { n: 'Purple', c: '#9141ac', dk: '#9141ac', f: 'GNOME accent set' },
  { n: 'Slate', c: '#6f8396', dk: '#6f8396', f: 'GNOME accent set', d: 'Quiet, almost neutral.' },
  { n: 'Star gold', c: '#f5c211', dk: '#f5c211', f: 'Taara brand star', d: 'Dark text on gold. Bold and warm.' },
  { n: 'Ember', c: '#c64600', dk: '#ffa348', f: 'Taara brand ember' },
  { n: 'Ink', c: '#241f31', dk: '#deddda', f: 'Monochrome apps', d: 'No colour at all: black in light, white in dark.' },
  { n: 'Apple blue', c: '#007aff', dk: '#0a84ff', f: 'Apple system blue' },
  { n: 'Windows blue', c: '#0067c0', dk: '#4cc2ff', f: 'Windows 11 default accent' },
  { n: 'Material purple', c: '#6750a4', dk: '#d0bcff', f: 'Material 3 baseline' },
  { n: 'HarmonyOS blue', c: '#0a59f7', dk: '#317af7', f: 'HarmonyOS brand blue' },
  { n: 'Ant blue', c: '#1677ff', dk: '#1668dc', f: 'Ant Design primary' }
], (o, t) => { const tt = tok(t.mode, { accent: o });
  return `<div style="display:flex;flex-direction:column;gap:12px;align-items:center"><div style="display:flex;gap:12px;align-items:center"><span style="width:40px;height:40px;border-radius:50%;background:${tt.acc};box-shadow:inset 0 0 0 1px #0002"></span>${btn(tt, 'Play')}</div><div style="display:flex;gap:12px;align-items:center">${sw(tt, 1)}<span style="color:${tt.accT};font-weight:600;font-size:14px;text-decoration:underline">Open folder</span></div></div>`; });

// Typeface
def('font', [
  { n: 'Inter', stack: 'Inter,sans-serif', f: 'GNOME 48 Adwaita Sans is based on it; close to SF Pro and Segoe UI', d: 'Neutral, very readable.' },
  { n: 'Cantarell', stack: 'Cantarell,sans-serif', f: 'GNOME before version 48' },
  { n: 'Noto Sans', stack: '"Noto Sans",sans-serif', f: 'KDE Plasma, Android, ChromeOS', d: 'Covers almost every script, including Hindi and Urdu.' },
  { n: 'Noto Sans SC', stack: '"Noto Sans SC","Noto Sans",sans-serif', f: 'Chinese UIs: like PingFang and HarmonyOS Sans', d: 'Made for Chinese with Latin to match.' },
  { n: 'IBM Plex Sans', stack: '"IBM Plex Sans",sans-serif', f: 'IBM Carbon' },
  { n: 'Figtree', stack: 'Figtree,sans-serif', f: 'Modern product UIs' },
  { n: 'Manrope', stack: 'Manrope,sans-serif', f: 'Modern product UIs' },
  { n: 'Plus Jakarta Sans', stack: '"Plus Jakarta Sans",sans-serif', f: 'Modern product UIs' },
  { n: 'DM Sans', stack: '"DM Sans",sans-serif', f: 'Google products' },
  { n: 'Outfit', stack: 'Outfit,sans-serif', wide: 1, f: 'Geometric, like Samsung One UI headings', d: 'Round and wide.' },
  { n: 'Nunito', stack: 'Nunito,sans-serif', f: 'Friendly, rounded ends' },
  { n: 'Rubik', stack: 'Rubik,sans-serif', f: 'Soft corners' },
  { n: 'Work Sans', stack: '"Work Sans",sans-serif', f: 'Open web systems' },
  { n: 'Lexend', stack: 'Lexend,sans-serif', wide: 1, f: 'Designed for reading ease', d: 'Wide letters, easy to read.' },
  { n: 'Atkinson Hyperlegible', stack: '"Atkinson Hyperlegible",sans-serif', f: 'Braille Institute, for low vision', d: 'Every letter is easy to tell apart.' }
], (o, t) => `<div style="font-family:${o.stack};color:${t.ink};text-align:left;width:100%"><div style="font-size:44px;font-weight:700;line-height:1">Aa</div><div style="font-size:16px;font-weight:700;margin-top:8px">Rule Breakers</div><div style="font-size:14px;color:${t.ink2};font-variant-numeric:tabular-nums">693 songs \u00b7 0:21 / 2:37 \u00b7 Il1 0O</div><div style="font-size:12px;color:${t.ink2};margin-top:4px">Display sample, not a text style</div></div>`);

// Surfaces
const sfc = (l, d) => ({ light: l, dark: d });
const P6 = (win, view, fill, ink, ink2, sep) => ({ win, view, fill, ink, ink2, sep });
def('surface', [
  Object.assign({ n: 'Taara neutral', f: 'libadwaita', d: 'Soft grey window, white content.' }, sfc(P6('#fafafb', '#ffffff', '#ebebed', '#2e2e33', '#5e5c64', '#dedde2'), P6('#222226', '#2e2e32', '#38383d', '#ffffff', '#c0bfc4', '#45454b'))),
  Object.assign({ n: 'Pure white', f: 'Apple macOS and iOS', d: 'White everywhere, black in dark.' }, sfc(P6('#ffffff', '#ffffff', '#f2f2f7', '#000000', '#6e6e73', '#e5e5ea'), P6('#000000', '#1c1c1e', '#2c2c2e', '#ffffff', '#98989f', '#38383a'))),
  Object.assign({ n: 'Grouped grey', f: 'Apple Settings and iOS lists', d: 'Grey page, white boxes on top.' }, sfc(P6('#f2f2f7', '#ffffff', '#e5e5ea', '#000000', '#6e6e73', '#d8d8dc'), P6('#000000', '#1c1c1e', '#2c2c2e', '#ffffff', '#98989f', '#38383a'))),
  Object.assign({ n: 'Mica', f: 'Windows 11', d: 'Light grey layers, very flat.' }, sfc(P6('#f3f3f3', '#fbfbfb', '#e9e9e9', '#1a1a1a', '#5d5d5d', '#e0e0e0'), P6('#202020', '#2b2b2b', '#383838', '#ffffff', '#c5c5c5', '#3b3b3b'))),
  Object.assign({ n: 'Tonal', f: 'Material 3', d: 'Surfaces tinted by the brand colour.' }, sfc(P6('#fef7ff', '#ffffff', '#f3edf7', '#1d1b20', '#49454f', '#cac4d0'), P6('#141218', '#1d1b20', '#2b2930', '#e6e0e9', '#cac4d0', '#49454f'))),
  Object.assign({ n: 'Breeze', f: 'KDE Plasma', d: 'Cool grey with crisp lines.' }, sfc(P6('#eff0f1', '#fcfcfc', '#e3e5e7', '#232629', '#626a73', '#d1d5d9'), P6('#202326', '#292c30', '#31363b', '#fcfcfc', '#a1a9b1', '#3d4349'))),
  Object.assign({ n: 'HarmonyOS', f: 'HarmonyOS', d: 'Very light blue-grey, true black in dark.' }, sfc(P6('#f1f3f5', '#ffffff', '#e5e8eb', '#182431', '#5b6672', '#e3e6ea'), P6('#000000', '#1c1c1e', '#2e2e2e', '#ffffff', '#a3a3a3', '#333333'))),
  Object.assign({ n: 'Ant', f: 'Ant Design', d: 'Plain grey page, white panels.' }, sfc(P6('#f5f5f5', '#ffffff', '#f0f0f0', '#1f1f1f', '#595959', '#e8e8e8'), P6('#000000', '#141414', '#1f1f1f', '#e8e8e8', '#a6a6a6', '#303030'))),
  Object.assign({ n: 'Taara night', f: 'Taara brand', d: 'Purple-tinted, deep night in dark.' }, sfc(P6('#f4f2f8', '#ffffff', '#e8e4f0', '#241f31', '#5e5670', '#dcd6e6'), P6('#1a1724', '#241f31', '#322b42', '#f6f5f4', '#bab4c8', '#3d3550'))),
  Object.assign({ n: 'Warm paper', f: 'Reading apps', d: 'Cream and brown, easy on the eyes.' }, sfc(P6('#f7f3ec', '#fffdf8', '#ece5d8', '#2b2620', '#6b6255', '#e2d9c8'), P6('#1f1c18', '#2a2621', '#38322b', '#f4eee4', '#bdb3a3', '#453e35'))),
  Object.assign({ n: 'High contrast', f: 'GNOME high contrast mode', d: 'Pure black and white with strong lines.' }, sfc(P6('#ffffff', '#ffffff', '#ffffff', '#000000', '#1f1f1f', '#000000'), P6('#000000', '#000000', '#000000', '#ffffff', '#f0f0f0', '#ffffff')))
], (o, t) => { const p = o[t.mode];
  return `<div style="width:220px;max-width:100%;border-radius:12px;overflow:hidden;box-shadow:0 0 0 1px ${p.sep};font-size:12px;color:${p.ink};text-align:left"><div style="background:${p.win};padding:8px 12px;font-weight:700;border-bottom:1px solid ${p.sep}">Library</div><div style="display:flex"><div style="background:${p.win};width:70px;padding:8px;border-right:1px solid ${p.sep}"><div style="background:${t.acc};color:${t.onAcc};font-weight:600;border-radius:8px;padding:4px 8px">Songs</div><div style="padding:4px 8px;color:${p.ink2}">Albums</div></div><div style="background:${p.view};flex:1;padding:8px"><div>Rule Breakers</div><div style="color:${p.ink2}">Powfu</div><div style="height:1px;background:${p.sep};margin:8px 0"></div><div>ML4U</div><div style="color:${p.ink2}">Powfu</div></div></div></div>`; });

// Text styles
def('type', [
  { n: 'Adwaita', h: 26, hw: 800, s: 15, sw: 400, cp: 13, f: 'libadwaita title-1 and body' },
  { n: 'Apple', h: 34, hw: 700, s: 17, sw: 400, cp: 13, f: 'Apple large title and body' },
  { n: 'Fluent', h: 28, hw: 600, s: 14, sw: 400, cp: 12, f: 'Windows 11 title and body' },
  { n: 'Material', h: 32, hw: 400, s: 16, sw: 400, cp: 12, f: 'Material 3 headline and body' },
  { n: 'HarmonyOS', h: 26, hw: 500, s: 16, sw: 400, cp: 12, f: 'HarmonyOS title and body' },
  { n: 'Ant', h: 24, hw: 600, s: 14, sw: 400, cp: 12, f: 'Ant Design heading 3 and body' },
  { n: 'Carbon', h: 28, hw: 400, s: 14, sw: 400, cp: 12, tr: '.16px', f: 'IBM Carbon productive' },
  { n: 'Compact', h: 20, hw: 700, s: 13, sw: 400, cp: 11, d: 'Dense, for tools with lots of data.' },
  { n: 'Editorial', h: 40, hw: 800, s: 17, sw: 400, cp: 13, tr: '-0.02em', d: 'Big confident titles.' },
  { n: 'Light and airy', h: 30, hw: 300, s: 16, sw: 400, cp: 13, d: 'Thin titles, soft feel.' },
  { n: 'Heavy', h: 26, hw: 900, s: 15, sw: 500, cp: 13, d: 'Everything a little bolder.' }
], (o, t) => `<div style="text-align:left;width:100%"><div style="font-size:${o.h}px;font-weight:${o.hw};line-height:1.1;letter-spacing:${o.tr || 0}">Library</div><div style="font-size:${o.s}px;font-weight:${o.sw};margin-top:8px">Your music, sorted by album.</div><div style="font-size:14px;font-weight:600;margin-top:8px">Show lyrics <span style="font-weight:400;color:${t.ink2}">(label)</span></div><div style="font-size:${o.cp}px;color:${t.ink2};margin-top:4px">693 songs \u00b7 41 hours</div></div>`);

// Icon style
const ICS = ['home', 'search', 'heart', 'music', 'folder', 'bell', 'gear', 'star'];
def('icons', [
  { n: 'Symbolic', sw: 1.6, cap: 'round', fill: 1, f: 'GNOME symbolic icons', d: 'Mostly solid shapes, 16px grid.' },
  { n: 'Regular outline', sw: 1.8, cap: 'round', f: 'Windows Fluent, Phosphor' },
  { n: 'Thin outline', sw: 1.25, cap: 'round', f: 'Apple SF Symbols (light weight)' },
  { n: 'Hairline', sw: 1, cap: 'round', f: 'Ant Design outlined' },
  { n: 'Bold outline', sw: 2.4, cap: 'round', f: 'SF Symbols (semibold)' },
  { n: 'Heavy', sw: 3, cap: 'round', d: 'Very strong, for small sizes.' },
  { n: 'Square ends', sw: 2, cap: 'square', f: 'IBM Carbon icons' },
  { n: 'Filled', sw: 1.4, cap: 'round', fill: 1, f: 'Material Symbols filled, HarmonyOS Symbol' },
  { n: 'Duotone', sw: 1.6, cap: 'round', duo: 1, f: 'Phosphor duotone, HarmonyOS multicolour' },
  { n: 'Accent outline', sw: 1.8, cap: 'round', acc: 1, d: 'Icons take the accent colour.' }
], (o, t) => `<div style="display:grid;grid-template-columns:repeat(4,28px);gap:16px">${ICS.map(n => ic(n, 20, t.ink, o, t.acc)).join('')}</div>`);

// Elevation
def('shadow', [
  { n: 'Soft', k: 'soft', s: 1, f: 'libadwaita' },
  { n: 'Layered', k: 'layered', s: 1, f: 'Material 3 elevation' },
  { n: 'Outline and lift', k: 'outline', s: 1, f: 'Windows 11' },
  { n: 'Deep float', k: 'long', s: 1, f: 'macOS menus and sheets' },
  { n: 'Glow in dark', k: 'glow', s: 1, f: 'Apple dark mode' },
  { n: 'Crisp', k: 'crisp', s: 1, f: 'KDE Breeze' },
  { n: 'Tinted', k: 'tinted', s: 1, d: 'Shadows take the accent colour.', f: 'HarmonyOS and One UI cards' },
  { n: 'Border only', k: 'border', s: 1, f: 'Ant Design, Carbon', d: 'No shadow, just a thin line.' },
  { n: 'Hard offset', k: 'hard', s: 1, d: 'Solid offset shadow, playful.' },
  { n: 'Flat', k: 'none', s: 0, d: 'No depth at all. Layers use colour only.' }
], (o, t) => { const sh = n => shadowCss(Object.assign({ c: t.acc }, o), n, t.mode);
  return `<div style="display:flex;gap:12px;align-items:flex-end">${[['Card', 1], ['Menu', 2], ['Dialog', 3]].map(([l, n]) => `<div style="width:62px;height:${44 + n * 12}px;border-radius:24px;background:${t.view};box-shadow:${sh(n)};display:grid;place-items:center;font-size:12px;color:${t.ink2}">${l}</div>`).join('')}</div>`; });

// Focus ring
def('focus', [
  { n: 'Soft accent', k: 'ring', w: 3, off: 0, a: 0.5, f: 'libadwaita' },
  { n: 'Halo', k: 'glow', w: 3, f: 'Apple macOS' },
  { n: 'Two-tone', k: 'dual', w: 2, off: 1, f: 'Windows 11', d: 'Works on any background.' },
  { n: 'Accent with gap', k: 'ring', w: 2, off: 2, a: 1, f: 'Web standard, Material' },
  { n: 'Inside line', k: 'inset', w: 2, a: 1, f: 'Ant Design' },
  { n: 'Dashed', k: 'dashed', w: 2, off: 2, f: 'Classic GTK and Windows' },
  { n: 'Thick ink', k: 'ring', w: 3, off: 2, col: 'ink', f: 'IBM Carbon' },
  { n: 'Star gold', k: 'ring', w: 3, off: 2, col: 'star', f: 'Taara brand', d: 'Hard to miss in both themes.' },
  { n: 'Tight ink', k: 'ring', w: 1.5, off: 0, col: 'ink', d: 'Minimal and precise.' },
  { n: 'Underline', k: 'under', w: 3, f: 'TV and remote interfaces', d: 'A bar under the focused control.' }
], (o, t) => { const tt = Object.assign({}, t, { ring: o }); const st = ringOutline(tt);
  return `<div style="display:flex;gap:16px;align-items:center"><span style="display:inline-flex;align-items:center;height:34px;padding:0 16px;border-radius:999px;background:${t.fill};font-weight:600;font-size:14px;${st}">Shuffle</span><span style="display:inline-flex;align-items:center;width:120px;height:36px;padding:0 16px;border-radius:999px;background:${t.fill};font-size:14px;color:${t.ink2};${o.k === 'under' || o.k === 'dashed' ? st : `box-shadow:${ringCss(tt)}`}">Search</span></div>`; });

// Motion
def('motion', [
  { n: 'GNOME', ms: 250, e: 'cubic-bezier(.33,1,.68,1)', f: 'libadwaita ease-out-cubic' },
  { n: 'Spring', ms: 550, e: 'cubic-bezier(.34,1.56,.64,1)', f: 'Apple springs', d: 'Overshoots a little, then settles.' },
  { n: 'Fast out', ms: 300, e: 'cubic-bezier(0,0,0,1)', f: 'Windows 11 Fluent' },
  { n: 'Emphasized', ms: 450, e: 'cubic-bezier(.2,0,0,1)', f: 'Material 3' },
  { n: 'Friction', ms: 350, e: 'cubic-bezier(.2,0,.2,1)', f: 'HarmonyOS' },
  { n: 'Standard', ms: 200, e: 'cubic-bezier(.645,.045,.355,1)', f: 'Ant Design' },
  { n: 'Snappy', ms: 120, e: 'ease-out', d: 'Almost instant.' },
  { n: 'Gentle', ms: 600, e: 'ease-in-out', d: 'Slow and calm.' },
  { n: 'Bouncy', ms: 650, e: 'cubic-bezier(.68,-.55,.27,1.55)', d: 'Playful, pulls back first.' },
  { n: 'None', ms: 0, e: 'linear', d: 'No animation. Some people prefer this.' }
], (o, t) => `<style>@keyframes tmv{0%,15%{left:4px}50%,65%{left:calc(100% - 32px)}100%{left:4px}}</style><div style="width:200px;max-width:100%"><div style="position:relative;height:36px;border-radius:18px;background:${t.fill}"><span style="position:absolute;top:4px;left:4px;width:28px;height:28px;border-radius:50%;background:${t.acc};animation:${o.ms ? `tmv ${o.ms * 4 + 1200}ms ${o.e} 1` : 'none'}"></span></div><div style="font-size:12px;color:${t.ink2};margin-top:8px">${o.ms} ms</div></div>`);

// Selection highlight
def('selcolor', [
  { n: 'Soft tint', k: 'tint', a: 0.16, f: 'libadwaita' },
  { n: 'Strong tint', k: 'tint', a: 0.3, f: 'HarmonyOS, One UI' },
  { n: 'Accent fill', k: 'fill', f: 'Apple and Windows lists', d: 'on_accent text on the ink fill: white in light mode, dark in dark mode.' },
  { n: 'Neutral grey', k: 'neutral', f: 'Finder when not focused, Carbon' },
  { n: 'Ink', k: 'ink', d: 'Grey from the text colour. Quiet.' },
  { n: 'Tint and bar', k: 'tint', a: 0.12, bar: 1, f: 'Windows 11 navigation', d: 'Tint plus a small accent bar.' },
  { n: 'Outline', k: 'tint', a: 0, ol: 1, d: 'Just an accent outline.' },
  { n: 'Tint and check', k: 'tint', a: 0.14, chk: 1, f: 'Ant Design, Material', d: 'Tint plus a check mark.' },
  { n: 'Bold text only', k: 'tint', a: 0, bold: 1, d: 'Selected item turns bold and accent.' },
  { n: 'Pill tint', k: 'tint', a: 0.18, pill: 1, f: 'Material 3 navigation' }
], (o, t) => { const tt = Object.assign({}, t, { sel: o }); const bg = selBgFor(tt); const fg = o.k === 'fill' ? t.onAcc : o.bold ? t.accT : t.ink;
  const row = (s, on) => `<div style="display:flex;align-items:center;gap:8px;height:34px;padding:0 12px;border-radius:${o.pill ? 999 : 8}px;position:relative;${on ? `background:${bg};color:${fg};${o.ol ? `box-shadow:inset 0 0 0 2px ${t.acc};` : ''}${o.bold ? 'font-weight:800;' : ''}` : ''}">${on && o.bar ? `<span style="position:absolute;left:0;top:9px;bottom:9px;width:3px;border-radius:2px;background:${t.acc}"></span>` : ''}${s}${on && o.chk ? `<span style="margin-left:auto">${t.i('check', 16, t.accT)}</span>` : ''}</div>`;
  return `<div style="width:210px;max-width:100%;font-size:14px;text-align:left">${row('Songs')}${row('Albums', 1)}${row('Artists')}<div style="margin-top:8px;font-size:14px">Select <span style="background:${o.k === 'fill' ? t.acc : C.rgba(t.acc, 0.3)};color:${o.k === 'fill' ? t.onAcc : t.ink};padding:1px 0">some text</span> here</div></div>`; });
window.selBgFor = t => { const s = t.sel || {}; return s.k === 'fill' ? t.acc : s.k === 'ink' ? C.rgba(t.ink, 0.12) : s.k === 'neutral' ? t.fill : C.rgba(t.acc, t.mode === 'dark' ? (s.a || 0) * 1.4 : (s.a || 0)); };
}
