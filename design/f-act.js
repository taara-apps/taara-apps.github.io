{
const R = H.r;
// shared button look, used by many groups: k = kind, role = pri | sec | dst
window.btnCss = (o, t, role) => {
  const k = o.k || 'fill', pri = role === 'pri', dst = role === 'dst';
  const a = dst ? t.redBg : t.acc, aT = dst ? t.red : t.accT, on = dst ? '#fff' : t.onAcc;
  let bg = t.fill, fg = t.ink, ex = '';
  if (k === 'fill') { if (pri || dst) { bg = a; fg = on; } }
  else if (k === 'tonal') { bg = pri || dst ? C.rgba(a, t.mode === 'dark' ? 0.3 : 0.15) : t.fill; fg = pri || dst ? aT : t.ink; }
  else if (k === 'outline') { bg = 'transparent'; fg = pri || dst ? aT : t.ink; ex = `box-shadow:inset 0 0 0 1.5px ${pri || dst ? a : t.sep};`; }
  else if (k === 'ghost') { bg = 'transparent'; fg = pri || dst ? aT : t.ink; }
  else if (k === 'raised') { bg = pri || dst ? a : t.view; fg = pri || dst ? on : t.ink; ex = `box-shadow:${pri || dst ? '0 1px 2px rgba(0,0,0,.25)' : `0 0 0 1px ${t.sep},0 1px 2px rgba(0,0,0,.12)`};`; }
  else if (k === 'grad') { bg = pri || dst ? `linear-gradient(180deg,${C.mix(a, '#ffffff', 0.18)},${C.mix(a, '#000000', 0.12)})` : t.fill; fg = pri || dst ? on : t.ink; }
  else if (k === 'ink') { bg = pri ? t.ink : dst ? a : t.fill; fg = pri ? t.view : dst ? on : t.ink; }
  else if (k === 'glass') { bg = pri || dst ? C.rgba(a, 0.75) : (t.mode === 'dark' ? 'rgba(255,255,255,.14)' : 'rgba(255,255,255,.55)'); fg = pri || dst ? on : t.ink; ex = `backdrop-filter:blur(10px);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 0 0 1px ${C.rgba(t.ink, 0.12)},0 4px 14px rgba(0,0,0,.15);`; }
  else if (k === 'bevel') { bg = pri || dst ? `linear-gradient(180deg,${C.mix(a, '#ffffff', 0.12)},${a})` : `linear-gradient(180deg,${t.view},${t.fill})`; fg = pri || dst ? on : t.ink; ex = `box-shadow:inset 0 0 0 1px ${pri || dst ? C.mix(a, '#000000', 0.25) : t.sep};`; }
  return `display:inline-flex;align-items:center;justify-content:${o.left ? 'flex-start' : 'center'};gap:8px;height:${o.h || 34}px;padding:0 ${o.px || Math.round((o.h || 34) * 0.48)}px;border-radius:${R(o.r ?? 8)};background:${bg};color:${fg};font-weight:${o.w || 600};font-size:${o.fs || 14}px;white-space:nowrap;${ex}`;
};
window.btnHtml = (o, t, role, label, icon) => `<span style="${btnCss(o, t, role)}${o.left ? 'min-width:120px;' : ''}">${icon ? t.i(icon, 16, 'currentColor') : ''}${esc(label)}${o.left ? `<span style="margin-left:auto">${t.i('chev', 16, 'currentColor')}</span>` : ''}</span>`;
const glassBg = t => `<span style="position:absolute;inset:0;background:linear-gradient(135deg,#62a0ea,#c061cb 60%,#f5c211);opacity:.55"></span>`;

def('button', [
  { n: 'Adwaita', k: 'fill', r: 8, h: 34, f: 'libadwaita suggested-action' },
  { n: 'Pill', k: 'fill', r: 999, h: 34, f: 'GNOME .pill, Samsung One UI' },
  { n: 'Big capsule', k: 'fill', r: 999, h: 48, f: 'Apple prominent, HarmonyOS capsule' },
  { n: 'Fluent', k: 'fill', r: 4, h: 32, w: 600, f: 'Windows 11 accent button' },
  { n: 'Material filled', k: 'fill', r: 999, h: 40, w: 500, f: 'Material 3' },
  { n: 'Tonal', k: 'tonal', r: 12, h: 40, w: 600, f: 'Material tonal, HarmonyOS' },
  { n: 'Outline', k: 'outline', r: 8, h: 34, w: 600, f: 'Ant Design default, KDE' },
  { n: 'Plain text', k: 'ghost', r: 8, h: 34, w: 600, f: 'Apple plain, Material text button' },
  { n: 'Raised', k: 'raised', r: 10, h: 36, w: 600, f: 'macOS bordered, Windows standard' },
  { n: 'Square tall', k: 'fill', r: 0, h: 48, w: 400, left: 1, px: 16, f: 'IBM Carbon', d: 'Label on the left, arrow on the right.' },
  { n: 'Ink', k: 'ink', r: 8, h: 36, f: 'Monochrome apps', d: 'Main button in the text colour.' },
  { n: 'Gradient', k: 'grad', r: 10, h: 38, gk: 2, d: 'A soft top-to-bottom shine.' },
  { n: 'Glass', k: 'glass', r: 999, h: 38, gk: 3, f: 'Apple Liquid Glass, visionOS', d: 'See-through, blurs what is behind.' },
  { n: 'Bevel', k: 'bevel', r: 5, h: 30, w: 600, f: 'Classic KDE Breeze and older macOS' }
], (o, t) => `<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;justify-content:center;position:relative;padding:${o.k === 'glass' ? '18px' : 0};border-radius:12px;overflow:hidden">${o.k === 'glass' ? glassBg(t) : ''}<span style="position:relative;display:flex;gap:12px">${btnHtml(o, t, 'pri', 'Play', o.left ? '' : 'play')}${o.left ? '' : btnHtml(o, t, 'sec', 'Shuffle')}</span></div>`);

// Icon button
const ib = (o, t, name, ex) => { const s = o.s || 34; let bg = 'transparent', fg = t.ink, sh = '';
  if (o.k === 'neutral') bg = t.fill; else if (o.k === 'tint') { bg = t.tint; fg = t.accT; } else if (o.k === 'acc') { bg = t.acc; fg = t.onAcc; } else if (o.k === 'outline') sh = `box-shadow:inset 0 0 0 1.5px ${t.sep};`; else if (o.k === 'osd') { bg = 'rgba(0,0,0,.55)'; fg = '#fff'; } else if (o.k === 'raised') { bg = t.view; sh = `box-shadow:${t.sh(1)};`; }
  return `<span style="display:inline-grid;place-items:center;width:${s}px;height:${s}px;border-radius:${R(o.r ?? 999)};background:${bg};color:${fg};${sh}${ex || ''}">${t.i(name, o.gs || Math.round(s * 0.47), fg)}</span>`; };
window.iconBtn = ib;
def('iconbtn', [
  { n: 'Flat', k: 'flat', r: 8, s: 34, f: 'libadwaita .flat' },
  { n: 'Circular', k: 'neutral', r: 999, s: 34, f: 'libadwaita .circular' },
  { n: 'Tinted circle', k: 'tint', r: 999, s: 40, f: 'Material 3 tonal icon button' },
  { n: 'Accent circle', k: 'acc', r: 999, s: 40, f: 'Material filled icon button, HarmonyOS' },
  { n: 'Outline circle', k: 'outline', r: 999, s: 36, f: 'Material outlined' },
  { n: 'Rounded square', k: 'neutral', r: 10, s: 34, f: 'Apple toolbar, One UI' },
  { n: 'Subtle square', k: 'flat', r: 4, s: 32, f: 'Windows 11 subtle button' },
  { n: 'Raised', k: 'raised', r: 999, s: 36, f: 'macOS, KDE' },
  { n: 'Over image', k: 'osd', r: 999, s: 36, f: 'libadwaita .osd on photos', d: 'Dark see-through circle for buttons on top of images.' },
  { n: 'Large tinted', k: 'tint', r: 14, s: 48, f: 'HarmonyOS, Samsung One UI' }
], (o, t) => `<div style="display:flex;gap:12px;align-items:center;padding:16px;border-radius:12px;${o.k === 'osd' ? 'background:linear-gradient(135deg,#62a0ea,#613583);' : ''}">${['back', 'heart', 'more'].map(n => ib(o, t, n)).join('')}</div>`);

// Toggle button
const tb = (o, t, label, on) => { let bg = t.fill, fg = t.ink, ex = '', icon = '';
  if (on) { if (o.k === 'fill') { bg = t.acc; fg = t.onAcc; } else if (o.k === 'neutral') { bg = C.mix(t.fill, t.ink, t.mode === 'dark' ? 0.22 : 0.14); } else if (o.k === 'tint') { bg = t.tint; fg = t.accT; } else if (o.k === 'outline') { bg = 'transparent'; ex = `box-shadow:inset 0 0 0 2px ${t.acc};`; fg = t.accT; } else if (o.k === 'check') { bg = t.tint; fg = t.accT; icon = t.i('check', 16, t.accT); } else if (o.k === 'inset') { bg = C.mix(t.fill, t.ink, 0.1); ex = 'box-shadow:inset 0 2px 4px rgba(0,0,0,.25);'; } else if (o.k === 'ink') { bg = t.ink; fg = t.view; } else if (o.k === 'under') { bg = 'transparent'; ex = `box-shadow:inset 0 -3px 0 ${t.acc};`; fg = t.accT; } else if (o.k === 'bold') { bg = 'transparent'; fg = t.accT; } else if (o.k === 'icon') { bg = 'transparent'; fg = t.accT; } }
  else { if (['outline', 'check'].includes(o.k)) { bg = 'transparent'; ex = `box-shadow:inset 0 0 0 1.5px ${t.sep};`; } if (['under', 'bold', 'icon'].includes(o.k)) bg = 'transparent'; if (o.k === 'inset') ex = `box-shadow:0 1px 2px rgba(0,0,0,.15),inset 0 0 0 1px ${t.sep};`; }
  const lead = o.k === 'icon' ? t.i(on ? 'heart' : 'heart', 16, fg).replace('fill="none"', on ? `fill="${fg}"` : 'fill="none"') : t.i(label === 'Shuffle' ? 'shuffle' : 'repeat', 16, fg);
  return `<span style="display:inline-flex;align-items:center;gap:8px;height:${o.h || 34}px;padding:0 16px;border-radius:${R(o.r ?? 8)};background:${bg};color:${fg};font-weight:${on && o.k === 'bold' ? 800 : 600};font-size:14px;${ex}">${icon || lead}${label}</span>`; };
def('togglebtn', [
  { n: 'Neutral pressed', k: 'neutral', r: 8, f: 'libadwaita toggle button', d: 'Pressed state is a darker grey.' },
  { n: 'Accent on', k: 'fill', r: 8, f: 'Windows 11 ToggleButton' },
  { n: 'Tinted on', k: 'tint', r: 999, f: 'Material 3, HarmonyOS' },
  { n: 'Outline on', k: 'outline', r: 8, f: 'Ant Design' },
  { n: 'Check chip', k: 'check', r: 8, h: 32, f: 'Material filter chip', d: 'A check appears when on.' },
  { n: 'Pushed in', k: 'inset', r: 6, f: 'Classic macOS and KDE', d: 'Looks physically pressed.' },
  { n: 'Ink on', k: 'ink', r: 999, d: 'On state in the text colour.' },
  { n: 'Underline on', k: 'under', r: 0, f: 'Toolbars in editors' },
  { n: 'Bold accent text', k: 'bold', r: 8, d: 'No box; on state turns accent.' },
  { n: 'Icon swap', k: 'icon', r: 999, f: 'Apple Music, Spotify', d: 'Outline icon turns solid accent.' }
], (o, t) => `<div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center"><div style="text-align:center">${tb(o, t, 'Shuffle', 0)}<div style="font-size:12px;color:${t.ink2};margin-top:4px">Off</div></div><div style="text-align:center">${tb(o, t, 'Repeat', 1)}<div style="font-size:12px;color:${t.ink2};margin-top:4px">On</div></div></div>`);

// Split button
def('splitbtn', [
  { n: 'Linked', k: 'sec', r: 8, gap: 0, f: 'libadwaita AdwSplitButton' },
  { n: 'Accent split', k: 'pri', r: 4, gap: 0, f: 'Windows 11 SplitButton' },
  { n: 'Outline split', k: 'ol', r: 6, gap: 0, f: 'Ant Design Dropdown.Button' },
  { n: 'Pill split', k: 'pri', r: 999, gap: 0, f: 'One UI' },
  { n: 'Separated', k: 'pri', r: 999, gap: 3, inner: 4, f: 'Material 3 split button', d: 'Two shapes with a small gap.' },
  { n: 'Tonal split', k: 'tonal', r: 12, gap: 2, f: 'HarmonyOS' },
  { n: 'Square split', k: 'pri', r: 0, gap: 1, h: 48, f: 'IBM Carbon combo button' },
  { n: 'Divider line', k: 'sec', r: 8, gap: 0, line: 1, f: 'macOS', d: 'A thin line splits the two parts.' },
  { n: 'Ghost split', k: 'ghost', r: 8, gap: 0, d: 'No fill until hovered.' },
  { n: 'Raised split', k: 'raised', r: 10, gap: 0, f: 'macOS, KDE' }
], (o, t) => { const h = o.h || 34; const kk = { pri: 'fill', sec: 'fill', ol: 'outline', tonal: 'tonal', ghost: 'ghost', raised: 'raised' }[o.k]; const role = ['pri', 'tonal', 'ol'].includes(o.k) ? 'pri' : 'sec';
  const b = { k: kk, h, r: 0 }; const base = btnCss(b, t, role); const r = R(o.r), ir = o.inner != null ? o.inner + 'px' : '0';
  const div = o.line ? `<span style="width:1px;height:${h - 14}px;background:${C.rgba(t.ink, 0.25)}"></span>` : role === 'pri' && !o.gap ? `<span style="width:1px;height:${h}px;background:${C.rgba(t.onAcc, 0.3)}"></span>` : '';
  return `<div style="display:inline-flex;gap:${o.gap}px;align-items:center"><span style="${base}border-radius:${r} ${ir} ${ir} ${r};${o.line ? 'padding-right:12px;' : ''}">${t.i('plus', 16, 'currentColor')}New Playlist</span>${div ? `<span style="${base}border-radius:0;padding:0;width:1px;display:grid;place-items:center">${div}</span>` : ''}<span style="${base}border-radius:${ir} ${r} ${r} ${ir};padding:0 ${o.r >= 999 ? 12 : 9}px">${t.i('down', 16, 'currentColor')}</span></div>`; });

// Menu button
def('menubtn', [
  { n: 'Text and arrow', k: 'fill', r: 8, lab: 'Sort', ic: 'down', f: 'libadwaita MenuButton' },
  { n: 'Hamburger', k: 'ghost', r: 8, lab: '', ic: 'menu', f: 'GNOME primary menu' },
  { n: 'More dots', k: 'ghost', r: 999, lab: '', ic: 'more', f: 'Material, Windows, HarmonyOS' },
  { n: 'Pop-up arrows', k: 'raised', r: 6, lab: 'Sort by Name', ic: 'updown', f: 'Apple pop-up button', d: 'Up and down arrows show it opens a list.' },
  { n: 'Fluent dropdown', k: 'raised', r: 4, lab: 'Sort', ic: 'down', h: 32, f: 'Windows 11 DropDownButton' },
  { n: 'Outline', k: 'outline', r: 8, lab: 'Sort', ic: 'down', f: 'Ant Design Dropdown' },
  { n: 'Tinted pill', k: 'tonal', r: 999, lab: 'Sort', ic: 'down', f: 'Material 3 assist chip' },
  { n: 'Link style', k: 'ghost', r: 4, lab: 'Sort', ic: 'down', link: 1, f: 'Ant Design link dropdown' },
  { n: 'Square', k: 'fill', r: 0, lab: 'Sort', ic: 'down', h: 40, f: 'IBM Carbon menu button' },
  { n: 'Icon and arrow', k: 'fill', r: 8, lab: '', ic: 'down', lead: 'grid', f: 'GNOME Files view menu' }
], (o, t) => { const b = Object.assign({ h: o.h || 34 }, o); const role = o.link ? 'pri' : 'sec'; const icn = o.ic === 'updown' ? `<span style="display:flex;flex-direction:column;margin:-4px 0">${t.i('up', 10, 'currentColor')}${t.i('down', 10, 'currentColor')}</span>` : t.i(o.ic, o.lab ? 14 : 18, 'currentColor');
  return `<div style="display:flex;gap:12px;align-items:center"><span style="${btnCss(b, t, role)}${o.lab ? '' : `width:${b.h}px;padding:0;border-radius:50%;`}${o.lead ? 'width:auto;padding:0 12px;' : ''}">${o.lead ? t.i(o.lead, 16, 'currentColor') : ''}${esc(o.lab)}${icn}</span></div>`; });

// Link
def('link', [
  { n: 'Underlined accent', u: 'solid', f: 'libadwaita, web default' },
  { n: 'No underline', u: 'none', w: 600, f: 'Apple, Ant Design', d: 'Accent colour alone marks it.' },
  { n: 'Ink underline', u: 'solid', ink: 1, d: 'Text colour with an accent underline.' },
  { n: 'Dotted', u: 'dotted', f: 'Older help pages' },
  { n: 'Thick offset', u: 'solid', th: 2, off: 4, f: 'IBM Carbon, modern web' },
  { n: 'With arrow', u: 'solid', w: 600, arrow: 1, f: 'Material, HarmonyOS', d: 'An underline and a small arrow after the text.' },
  { n: 'External icon', u: 'solid', ext: 1, f: 'Windows HyperlinkButton, GNOME About', d: 'Shows it leaves the app.' },
  { n: 'Highlight', u: 'none', hl: 1, d: 'Soft tint behind the words.' },
  { n: 'Bold accent', u: 'none', w: 800, d: 'Strong but quiet.' },
  { n: 'Button-like', u: 'none', btn: 1, f: 'Windows HyperlinkButton', d: 'Gets a box on hover.' }
], (o, t) => { const col = o.ink ? t.ink : t.accT; const deco = o.u === 'none' ? 'none' : `underline ${o.u} ${o.ink ? t.acc : col}`;
  const st = `color:${col};font-weight:${o.w || 500};text-decoration:${deco};text-decoration-thickness:${o.th || 1}px;text-underline-offset:${o.off || 2}px;${o.hl ? `background:${t.tint};padding:1px 4px;border-radius:4px;` : ''}${o.btn ? `background:${t.fill};padding:4px 8px;border-radius:8px;` : ''}`;
  return `<div style="font-size:16px;max-width:220px;text-align:left;line-height:1.7">Lyrics come from your files. <span style="${st}">Learn more${o.arrow ? ' \u2192' : ''}</span>${o.ext ? `<span style="display:inline-block;vertical-align:-2px;margin-left:4px">${t.i('upload', 16, col)}</span>` : ''}</div>`; });

// Floating action button
def('fab', [
  { n: 'None', none: 1, f: 'GNOME, Apple, Windows', d: 'No floating button. Main actions go in the header bar.' },
  { n: 'Material FAB', k: 'tint', r: 16, s: 56, f: 'Material 3' },
  { n: 'Extended', k: 'tint', r: 16, s: 56, lab: 'New note', f: 'Material 3 extended FAB' },
  { n: 'Accent circle', k: 'acc', r: 999, s: 56, f: 'Classic Material, HarmonyOS' },
  { n: 'Small', k: 'acc', r: 12, s: 40, f: 'Material small FAB' },
  { n: 'Float button', k: 'view', r: 999, s: 44, f: 'Ant Design FloatButton', d: 'White circle with a shadow.' },
  { n: 'Accent pill', k: 'acc', r: 999, s: 48, lab: 'New note', f: 'One UI, Notes apps' },
  { n: 'Ink circle', k: 'ink', r: 999, s: 52, d: 'In the text colour.' },
  { n: 'Back to top', k: 'view', r: 10, s: 40, icon: 'up', f: 'Ant Design BackTop, TDesign' },
  { n: 'Glass', k: 'glass', r: 999, s: 52, gk: 3, f: 'Apple Liquid Glass' }
], (o, t) => { if (o.none) return `<div style="width:220px;max-width:100%;border-radius:12px;background:${t.view};box-shadow:0 0 0 1px ${t.sep};overflow:hidden"><div style="display:flex;justify-content:space-between;align-items:center;padding:8px 8px;background:${t.win};border-bottom:1px solid ${t.sep}">${iconBtn({ k: 'flat', r: 999, s: 34 }, t, 'plus')}<b style="font-size:14px">Notes</b>${iconBtn({ k: 'flat', r: 999, s: 34 }, t, 'menu')}</div><div style="height:70px"></div></div>`;
  let bg = t.acc, fg = t.onAcc, sh = t.sh(2) === 'none' ? '0 3px 10px rgba(0,0,0,.25)' : t.sh(2);
  if (o.k === 'tint') { bg = C.mix(t.view, t.acc, t.mode === 'dark' ? 0.35 : 0.2); fg = t.accT; } if (o.k === 'view') { bg = t.view; fg = t.ink; } if (o.k === 'ink') { bg = t.ink; fg = t.view; } if (o.k === 'glass') { bg = 'rgba(255,255,255,.35)'; fg = t.ink; sh += ',inset 0 1px 0 rgba(255,255,255,.6)'; }
  return `<div style="width:220px;height:120px;max-width:100%;border-radius:12px;background:${o.k === 'glass' ? 'linear-gradient(135deg,#62a0ea,#c061cb)' : t.view};box-shadow:0 0 0 1px ${t.sep};position:relative"><span style="position:absolute;right:14px;bottom:14px;display:inline-flex;align-items:center;gap:8px;height:${o.s}px;min-width:${o.s}px;padding:0 ${o.lab ? 18 : 0}px;justify-content:center;border-radius:${R(o.r)};background:${bg};color:${fg};box-shadow:${sh};font-weight:700;font-size:14px;${o.k === 'glass' ? 'backdrop-filter:blur(8px);' : ''}">${t.i(o.icon || 'edit', o.s > 44 ? 22 : 18, fg)}${o.lab ? esc(o.lab) : ''}</span></div>`; });

// Button group
def('btngroup', [
  { n: 'Linked', k: 'fill', r: 8, gap: 0, f: 'libadwaita .linked' },
  { n: 'Spaced', k: 'fill', r: 8, gap: 6, f: 'Apple, HarmonyOS' },
  { n: 'Flat toolbar', k: 'ghost', r: 8, gap: 2, f: 'GNOME toolbars, Windows CommandBar' },
  { n: 'Outline joined', k: 'outline', r: 6, gap: 0, f: 'Ant Design Button.Group' },
  { n: 'Pill joined', k: 'fill', r: 999, gap: 0, f: 'One UI' },
  { n: 'Connected', k: 'tonal', r: 999, gap: 3, inner: 6, f: 'Material 3 connected button group', d: 'Outer ends round, inner corners small.' },
  { n: 'Fluent joined', k: 'raised', r: 4, gap: 0, f: 'Windows 11' },
  { n: 'Square joined', k: 'fill', r: 0, gap: 1, h: 40, f: 'IBM Carbon' },
  { n: 'Tinted spaced', k: 'tonal', r: 12, gap: 6, f: 'HarmonyOS, Material' },
  { n: 'Raised separate', k: 'raised', r: 999, gap: 8, f: 'macOS media controls' }
], (o, t) => { const h = o.h || 34; const ic3 = ['prev', 'play', 'next'];
  return `<div style="display:inline-flex;gap:${o.gap}px">${ic3.map((n, i) => { const first = i === 0, last = i === 2; const r = R(o.r), ir = o.gap === 0 ? '0' : o.inner != null ? o.inner + 'px' : r; const rad = `${first ? r : ir} ${last ? r : ir} ${last ? r : ir} ${first ? r : ir}`;
    const css = btnCss({ k: o.k, h, r: 0, px: 14 }, t, 'sec'); return `<span style="${css}border-radius:${rad};${o.gap === 0 && !last && o.k !== 'outline' ? `box-shadow:inset -1px 0 0 ${C.rgba(t.ink, 0.12)};` : ''}${o.gap === 0 && o.k === 'outline' && !first ? 'margin-left:-1.4px;' : ''}">${t.i(n, 16, 'currentColor')}</span>`; }).join('')}</div>`; });
}
