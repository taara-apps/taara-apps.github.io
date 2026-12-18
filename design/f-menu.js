{
const R = H.r;
window.surf = (o, t, extra) => { let bg = t.view, fg = t.ink, sh = t.sh(2) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(2);
  if (o.dark) { bg = t.mode === 'dark' ? '#3a3a40' : '#2e2e33'; fg = '#fff'; }
  if (o.glass) { bg = t.mode === 'dark' ? 'rgba(40,40,46,.72)' : 'rgba(255,255,255,.72)'; sh += `,inset 0 0 0 1px ${C.rgba(t.ink, 0.08)}`; }
  if (o.bd) sh = `0 0 0 1px ${t.sep}${t.sh(2) === 'none' ? '' : ',' + t.sh(1)}`;
  return `background:${bg};color:${fg};box-shadow:${sh};border-radius:${R(o.r ?? 12)};${o.glass ? 'backdrop-filter:blur(14px);' : ''}${extra || ''}`; };
const glassBack = inner => `<div style="position:relative;padding:12px;border-radius:12px;overflow:hidden"><span style="position:absolute;inset:0;background:linear-gradient(135deg,#62a0ea,#c061cb 55%,#f5c211);opacity:.6"></span><div style="position:relative">${inner}</div></div>`;

// Menu
window.menuHtml = (o, t, w) => { const items = [['Play Next', 'Ctrl+N', 'play'], ['Add to Queue', '', 'list'], ['Add to Playlist\u2026', '', 'plus'], null, ['Show Album', '', 'grid'], ['Delete', 'Del', 'trash']];
  const hov = 1; const fg = o.dark ? '#fff' : t.ink, fg2 = o.dark ? '#b8b8c0' : t.ink2;
  const it = (x, i) => { if (!x) return `<div style="height:1px;background:${o.dark ? 'rgba(255,255,255,.12)' : t.sep};margin:4px ${o.sepFull ? 0 : 8}px"></div>`; const on = i === hov, del = x[0] === 'Delete';
    let st = `display:flex;align-items:center;gap:12px;height:${o.h || 30}px;padding:0 12px;border-radius:${R(o.ir ?? 6)};font-size:${o.fs || 14}px;`; let c = del ? t.red : fg;
    if (on) { if (o.hk === 'acc') { st += `background:${t.acc};`; c = t.onAcc; } else if (o.hk === 'tint') st += `background:${t.hover};`; else if (o.hk === 'bar') st += `background:${t.hover};box-shadow:inset 3px 0 0 ${t.acc};`; else st += `background:${o.dark ? 'rgba(255,255,255,.12)' : C.rgba(t.ink, 0.08)};`; }
    return `<div style="${st}color:${c}">${o.icons ? t.i(x[2], 16, on && o.hk === 'acc' ? t.onAcc : del ? t.red : fg2) : ''}<span style="flex:1">${x[0]}</span>${x[1] ? `<span style="font-size:12px;color:${on && o.hk === 'acc' ? t.onAcc : fg2}">${x[1]}</span>` : ''}</div>`; };
  const box = `<div style="width:${w || 200}px;padding:${o.pad ?? 6}px;text-align:left;z-index:1;${surf(o, t)}">${items.map(it).join('')}</div>`;
  const arrow = o.arrow ? `<span style="display:block;width:14px;height:14px;margin:0 auto -8px;transform:rotate(45deg);background:${o.dark ? '#2e2e33' : t.view};box-shadow:-1px -1px 0 ${C.rgba(t.ink, 0.1)};position:relative;z-index:2"></span>` : '';
  return o.glass ? glassBack(box) : `<div style="position:relative">${arrow}${box.replace('text-align:left;', 'text-align:left;position:relative;')}</div>`; };
def('menu', [
  { n: 'Adwaita popover', r: 12, ir: 6, arrow: 1, f: 'libadwaita GtkPopoverMenu', d: 'Rounded box with an arrow to its button.' },
  { n: 'macOS', r: 8, ir: 4, hk: 'acc', h: 24, sepFull: 0, f: 'Apple menus', d: 'Hovered row turns accent.' },
  { n: 'Windows 11', r: 8, ir: 4, icons: 1, bd: 1, f: 'Windows MenuFlyout' },
  { n: 'Material 3', r: 4, ir: 0, h: 40, pad: 0, sepFull: 1, f: 'Material 3 menu', d: 'Square-ish, tall rows, edge-to-edge hover.' },
  { n: 'HarmonyOS', r: 16, ir: 10, h: 40, icons: 1, f: 'HarmonyOS menu' },
  { n: 'Ant Dropdown', r: 8, ir: 4, h: 32, f: 'Ant Design Dropdown' },
  { n: 'Dark menu', r: 10, ir: 6, dark: 1, f: 'Spotify, VS Code' },
  { n: 'Glass', r: 12, ir: 6, glass: 1, gk: 3, f: 'macOS Sonoma and later' },
  { n: 'Tinted hover', r: 12, ir: 999, hk: 'tint', icons: 1, d: 'Pill-shaped tinted hover.' },
  { n: 'Accent bar hover', r: 6, ir: 0, hk: 'bar', bd: 1, f: 'IBM Carbon menu' },
  { n: 'Compact', r: 8, ir: 4, h: 24, fs: 12, f: 'KDE, pro tools' }
], (o, t) => menuHtml(o, t));

// Popover
def('popover', [
  { n: 'Adwaita', r: 12, arrow: 1, f: 'libadwaita GtkPopover' },
  { n: 'No arrow', r: 12, f: 'libadwaita popover without arrow, Windows Flyout' },
  { n: 'macOS', r: 10, arrow: 1, big: 1, f: 'Apple NSPopover', d: 'Larger arrow, soft shadow.' },
  { n: 'Material', r: 16, f: 'Material 3 rich tooltip / menu surface', d: 'A 24 px surface that opens from a button, with no arrow.' },
  { n: 'Ant Popover', r: 8, arrow: 1, title: 1, f: 'Ant Design Popover', d: 'Bold title above the content.' },
  { n: 'Carbon toggletip', r: 2, arrow: 1, dark: 1, f: 'IBM Carbon toggletip' },
  { n: 'Glass', r: 14, glass: 1, gk: 3, f: 'macOS and iOS' },
  { n: 'Square', r: 0, bd: 1, f: 'IBM Carbon popover' },
  { n: 'Large rounded', r: 24, f: 'HarmonyOS, One UI' },
  { n: 'Accent header', r: 12, head: 1, d: 'Coloured header strip.' }
], (o, t) => { const fg2 = o.dark ? '#c6c6c6' : t.ink2; const inner = `${o.head ? `<div style="margin:-12px -12px 8px;padding:8px 12px;background:${t.acc};color:${t.onAcc};font-weight:700;border-radius:${R(o.r)} ${R(o.r)} 0 0">Sleep timer</div>` : o.title ? '<b style="display:block;margin-bottom:8px">Sleep timer</b>' : ''}<div style="font-size:14px;color:${fg2};margin-bottom:8px">Stop playback after</div>${toggleHtml({ k: 'thumb', r: 999, h: 36 }, t, ['15m', '30m', '1h'], 1)}`;
  const box = `<div style="width:210px;padding:12px 12px;text-align:left;${surf(o, t)}">${inner}</div>`;
  const s = o.big ? 18 : 12; const arrow = o.arrow ? `<span style="display:block;width:${s}px;height:${s}px;margin:0 auto -${s / 2}px;transform:rotate(45deg);background:${o.dark ? '#2e2e33' : o.head ? t.acc : t.view};position:relative;z-index:1"></span>` : '';
  const opener = `<div style="display:flex;justify-content:center;margin-bottom:${o.arrow ? 2 : 6}px">${iconBtn(Object.assign({}, opt('iconbtn'), { k: 'neutral', gs: 16 }), t, 'clock').replace('<span', '<span title="Sleep timer" aria-expanded="true"')}</div>`;
  return o.glass ? glassBack(box) : `<div>${opener}${arrow}${box}</div>`; });

// Tooltip
def('tooltip', [
  { n: 'Adwaita', k: 'dark', r: 6, f: 'GTK tooltip', d: 'Dark box, white text.' },
  { n: 'macOS', k: 'light', r: 4, f: 'Apple help tag', d: 'Light yellow-white box.' },
  { n: 'Windows 11', k: 'light', r: 4, bd: 1, f: 'Windows ToolTip' },
  { n: 'Material plain', k: 'dark', r: 4, f: 'Material 3 plain tooltip' },
  { n: 'Material rich', k: 'rich', r: 12, f: 'Material 3 rich tooltip', d: 'Title, text and a link.' },
  { n: 'With arrow', k: 'dark', r: 6, arrow: 1, f: 'Ant Design, Arco' },
  { n: 'Pill', k: 'dark', r: 999, f: 'HarmonyOS, One UI', d: 'An Inkline pill with one to four words, plus the shortcut if there is one.' },
  { n: 'Accent', k: 'acc', r: 6, d: 'Accent background.' },
  { n: 'Inverted', k: 'inv', r: 6, f: 'IBM Carbon', d: 'Opposite of the theme: dark in light, light in dark.' },
  { n: 'With shortcut', k: 'dark', r: 6, kbd: 1, f: 'Figma, VS Code, GNOME', d: 'Shows the keyboard shortcut.' }
], (o, t) => { let bg = t.inkline, fg = '#fff'; if (o.k === 'light') { bg = t.mode === 'dark' ? '#3a3a40' : '#fefefe'; fg = t.ink; } if (o.k === 'acc') { bg = t.acc; fg = t.onAcc; } if (o.k === 'inv') { bg = t.mode === 'dark' ? '#f4f4f4' : '#393939'; fg = t.mode === 'dark' ? '#161616' : '#f4f4f4'; } if (o.k === 'rich') { bg = t.view; fg = t.ink; }
  const sh = o.k === 'light' || o.k === 'rich' ? (o.bd ? `0 0 0 1px ${t.sep},` : '') + '0 2px 8px rgba(0,0,0,.15)' : bg === t.inkline ? t.inkSh : 'none';
  const content = o.k === 'rich' ? `<b style="display:block">Crossfade</b><span style="font-size:12px;color:${t.ink2}">Blend the end of one song into the next.</span><div style="margin-top:8px;color:${t.accT};font-weight:600;font-size:12px">Learn more</div>` : `Shuffle${o.kbd ? ` <span style="opacity:.65;margin-left:8px">Ctrl+S</span>` : ''}`;
  return `<div style="display:flex;flex-direction:column;align-items:center">${iconBtn({ k: 'neutral', r: 999, s: 34 }, t, 'shuffle')}${o.arrow ? `<span style="width:10px;height:10px;transform:rotate(45deg);background:${bg};margin-top:8px;margin-bottom:-4px"></span>` : '<span style="height:8px"></span>'}<span style="${o.k === 'rich' ? 'width:190px;text-align:left;padding:12px 12px;' : 'padding:4px 12px;'}border-radius:${R(o.r)};background:${bg};color:${fg};font-size:14px;box-shadow:${sh}">${content}</span></div>`; });

// Selection toolbar
def('selbar', [
  { n: 'Dark pill', k: 'dark', r: 999, f: 'iOS edit menu', d: 'Text buttons in a dark capsule.' },
  { n: 'Light popover', k: 'light', r: 10, f: 'GTK text popover, macOS' },
  { n: 'Fluent', k: 'light', r: 8, icons: 1, f: 'Windows CommandBarFlyout', d: 'Icons with an overflow.' },
  { n: 'Material', k: 'light', r: 4, f: 'Material text selection toolbar' },
  { n: 'HarmonyOS', k: 'light', r: 999, icons: 1, f: 'HarmonyOS text menu', d: 'A light pill with icons and labels over the selected text.' },
  { n: 'Formatting', k: 'light', r: 8, fmt: 1, f: 'Notion, Apple Notes, Panna', d: 'Bold, italic, link and more.' },
  { n: 'Accent icons', k: 'light', r: 12, icons: 1, acc: 1, d: 'Icons in the accent colour.' },
  { n: 'Glass', k: 'glass', r: 999, gk: 3, f: 'iOS 26' },
  { n: 'Square', k: 'light', r: 0, f: 'IBM Carbon' },
  { n: 'Dark rounded', k: 'dark', r: 10, icons: 1, f: 'Figma, Linear' }
], (o, t) => { const dark = o.k === 'dark'; const fg = dark ? '#fff' : t.ink;
  const items = o.fmt ? ['B', 'I', 'U', '\u{1F517}', 'H1'] : o.icons ? [['copy', 'Copy'], ['edit', 'Edit'], ['search', 'Look Up'], ['more', '']] : ['Cut', 'Copy', 'Paste', 'Look Up'];
  const bar = `<div style="display:inline-flex;align-items:center;gap:2px;padding:3px;border-radius:${R(o.r)};${dark ? `background:${t.inkline};` : o.k === 'glass' ? `background:${C.rgba(t.view, 0.7)};backdrop-filter:blur(10px);box-shadow:0 2px 10px rgba(0,0,0,.2);` : `background:${t.view};box-shadow:${t.sh(2) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(2)};`}color:${fg};font-size:14px">${items.map((x, i) => o.fmt ? `<span style="display:grid;place-items:center;width:28px;height:28px;border-radius:8px;font-weight:${x === 'B' ? 800 : 500};${x === 'I' ? 'font-style:italic;' : ''}${x === 'U' ? 'text-decoration:underline;' : ''}${i === 0 ? `background:${t.acc};color:${t.onAcc};` : ''}">${x}</span>` : Array.isArray(x) ? `<span${x[1] ? '' : ' role="button" aria-label="More" title="More"'} style="display:flex;align-items:center;justify-content:center;gap:4px;height:34px;${x[1] ? 'padding:0 12px' : 'width:34px'};border-radius:999px">${t.i(x[0], 16, o.acc ? t.accT : fg)}${x[1]}</span>` : `<span style="padding:4px 12px;${i && dark ? 'box-shadow:inset 1px 0 0 rgba(255,255,255,.15);' : ''}">${x}</span>`).join('')}</div>`;
  return `<div style="text-align:center">${o.k === 'glass' ? `<div style="padding:12px;border-radius:12px;background:linear-gradient(135deg,#62a0ea,#c061cb)">${bar}</div>` : bar}<div style="margin-top:12px;font-size:14px">The road was <span style="background:${t.acc};color:${t.onAcc}">quiet and long</span> that night.</div></div>`; });

// Teaching tip
def('tour', [
  { n: 'Fluent teaching tip', k: 'card', r: 8, arrow: 1, f: 'Windows TeachingTip' },
  { n: 'Ant Tour', k: 'card', r: 8, arrow: 1, steps: 1, mask: 1, f: 'Ant Design Tour', d: 'Dims the page, step count.' },
  { n: 'Accent card', k: 'acc', r: 12, arrow: 1, f: 'Material, HarmonyOS', d: 'Accent background, white text.' },
  { n: 'Spotlight', k: 'spot', r: 999, f: 'Material TapTarget, onboarding', d: 'Circle around the feature.' },
  { n: 'Inline banner', k: 'inline', r: 12, f: 'GNOME, Apple', d: 'Tip inside the page, not floating.' },
  { n: 'Small hint', k: 'hint', r: 999, f: 'Figma, Notion', d: 'An Inkline pill next to the control, which gets the Starlight ring. Closes with \u00d7 or Esc.' },
  { n: 'Dark card', k: 'dark', r: 10, arrow: 1, f: 'Carbon, Linear' },
  { n: 'With image', k: 'img', r: 14, arrow: 1, f: 'Windows TeachingTip hero' },
  { n: 'Pulse dot', k: 'dot', f: 'Intercom, product tours', d: 'A pulsing dot marks new things.' },
  { n: 'None', k: 'none', f: 'GNOME', d: 'No tips. Make features obvious instead.' }
], (o, t) => { if (o.k === 'none') return `<div style="font-size:14px;color:${t.ink2};max-width:200px;text-align:center">No tips or tours.</div>`;
  const target = iconBtn({ k: 'neutral', r: 999, s: 34 }, t, 'heart');
  if (o.k === 'spot') return `<div style="position:relative;width:200px;height:120px;border-radius:12px;background:${C.rgba(t.acc, 0.85)};overflow:hidden"><span style="position:absolute;left:20px;top:20px;width:80px;height:80px;border-radius:50%;background:${t.view};display:grid;place-items:center">${t.i('heart', 22, t.ink)}</span><div style="position:absolute;left:110px;top:30px;color:${t.onAcc};font-size:12px"><b style="font-size:14px">Favourites</b><br>Tap the heart to save a song.</div></div>`;
  if (o.k === 'dot') return `<div style="position:relative">${target}<span style="position:absolute;right:-2px;top:-2px;width:10px;height:10px;border-radius:50%;background:${t.acc};box-shadow:0 0 0 4px ${C.rgba(t.acc, 0.3)}"></span></div>`;
  if (o.k === 'hint') return `<div style="display:flex;align-items:center;gap:12px"><span style="display:inline-flex;border-radius:999px;outline:2px solid ${t.acc};outline-offset:0">${target}</span><span role="status" style="display:inline-flex;align-items:center;gap:4px;height:40px;padding:0 3px 0 16px;${t.inklineCss()}font-size:14px;font-weight:600">New: save favourites<button type="button" aria-label="Close" style="all:unset;display:grid;place-items:center;width:34px;height:34px;border-radius:50%;cursor:pointer"><span style="display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:rgba(255,255,255,.12)">${ic('close', 16, '#fff', { sw: 1.8, cap: 'round' })}</span></button></span></div>`;
  if (o.k === 'inline') return `<div style="width:220px;padding:12px 12px;border-radius:${R(o.r)};background:${t.tint};font-size:14px;display:flex;gap:8px">${t.i('info', 20, t.accT)}<div><b>Save favourites</b><br><span style="color:${t.ink2}">Tap the heart on any song.</span></div></div>`;
  let bg = t.view, fg = t.ink, fg2 = t.ink2; if (o.k === 'acc') { bg = t.acc; fg = t.onAcc; fg2 = t.onAcc; } if (o.k === 'dark') { bg = '#2e2e33'; fg = '#fff'; fg2 = '#c6c6c6'; }
  const card = `<div style="width:200px;border-radius:${R(o.r)};background:${bg};color:${fg};box-shadow:${o.k === 'card' || o.k === 'img' ? (t.sh(2) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(2)) : 'none'};overflow:hidden;text-align:left">${o.k === 'img' ? H.art('b', 'height:56px') : ''}<div style="padding:12px 12px;font-size:14px"><b>Save favourites</b><div style="color:${fg2};margin:2px 0 8px">Tap the heart on any song.</div><div style="display:flex;justify-content:space-between;align-items:center">${o.steps ? `<span style="font-size:12px;color:${fg2}">1 / 3</span>` : '<span></span>'}<span style="font-weight:700;${o.k === 'acc' ? '' : `color:${t.accT}`}">Got it</span></div></div></div>`;
  const ar = o.arrow ? `<span style="width:12px;height:12px;transform:rotate(45deg);background:${o.k === 'img' ? '#62a0ea' : bg};margin:8px auto -8px;display:block;position:relative;z-index:1"></span>` : '';
  return `<div style="display:flex;flex-direction:column;align-items:center;${o.mask ? 'padding:12px;border-radius:12px;background:rgba(0,0,0,.45);' : ''}">${target}${ar}${card}</div>`; });

// Inline confirm
def('popconfirm', [
  { n: 'Ant Popconfirm', k: 'pop', r: 8, f: 'Ant Design Popconfirm', d: 'Small box with Cancel and OK.' },
  { n: 'Undo instead', k: 'undo', f: 'GNOME, Gmail', d: 'Do it at once and offer Undo. Taara\u2019s default.' },
  { n: 'Button turns red', k: 'swap', r: 8, f: 'Linear, GitHub', d: 'Click once; the button asks \u201cClick again to delete\u201d.' },
  { n: 'Inline row', k: 'row', r: 10, f: 'iOS swipe delete', d: 'Row shows Delete and Cancel in place.' },
  { n: 'Hold to confirm', k: 'hold', r: 999, d: 'Press and hold fills the button.' },
  { n: 'Fluent flyout', k: 'pop', r: 8, bd: 1, f: 'Windows Flyout' },
  { n: 'Tinted box', k: 'pop', r: 12, tint: 1, f: 'HarmonyOS' },
  { n: 'Type to confirm', k: 'type', r: 8, f: 'GitHub repo delete', d: 'For very dangerous actions.' },
  { n: 'Arco', k: 'pop', r: 6, icon: 1, f: 'Arco Popconfirm', d: 'Warning icon and text.' },
  { n: 'Square', k: 'pop', r: 0, f: 'IBM Carbon' }
], (o, t) => { if (o.k === 'undo') return toastHtml(opt('toast'), t, 'Song removed', 'Undo');
  if (o.k === 'swap') return `<div style="display:flex;flex-direction:column;gap:8px;align-items:center">${btnHtml({ k: 'fill', r: o.r, h: 34 }, t, 'sec', 'Delete playlist', 'trash')}<span style="font-size:12px;color:${t.ink2}">then</span>${btnHtml({ k: 'fill', r: o.r, h: 34 }, t, 'dst', 'Click again to delete')}</div>`;
  if (o.k === 'row') return `<div style="width:220px;display:flex;border-radius:${R(o.r)};overflow:hidden;box-shadow:0 0 0 1px ${t.sep};font-size:14px"><span style="flex:1;padding:12px;background:${t.view}">Road trip mix</span><span style="padding:12px;background:${t.fill}">Cancel</span><span style="padding:12px;background:${t.redBg};color:#fff;font-weight:700">Delete</span></div>`;
  if (o.k === 'hold') return `<span style="display:inline-flex;align-items:center;height:38px;padding:0 16px;border-radius:999px;background:linear-gradient(90deg,${t.redBg} 60%,${C.rgba(t.redBg, 0.25)} 60%);color:#fff;font-weight:700;font-size:14px">Hold to delete</span>`;
  if (o.k === 'type') return `<div style="width:220px;text-align:left;font-size:14px">Type <b>Road trip</b> to confirm${fieldHtml({ k: 'outline', r: o.r, h: 32 }, t, '<span>Road tr</span>', 1).replace('width:210px', 'width:100%;margin:8px 0')}${btnHtml({ k: 'fill', r: o.r, h: 32 }, t, 'dst', 'Delete')}</div>`;
  return `<div style="display:flex;flex-direction:column;align-items:center">${btnHtml({ k: 'ghost', r: 8, h: 30 }, t, 'dst', 'Delete', 'trash')}<span style="width:10px;height:10px;transform:rotate(45deg);background:${o.tint ? t.tint : t.view};margin:4px 0 -4px;position:relative;z-index:1"></span><div style="width:200px;padding:12px 12px;text-align:left;font-size:14px;${surf(o, t, o.tint ? `background:${C.mix(t.view, t.acc, 0.12)};` : '')}"><div style="display:flex;gap:8px">${o.icon ? t.i('warn', 16, t.yellow) : ''}<b>Remove this song?</b></div><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px">${btnHtml({ k: 'outline', r: o.r, h: 26, fs: 12 }, t, 'sec', 'Cancel')}${btnHtml({ k: 'fill', r: o.r, h: 26, fs: 12 }, t, 'dst', 'Delete')}</div></div></div>`; });
}
