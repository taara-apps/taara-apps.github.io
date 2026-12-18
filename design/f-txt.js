{
const R = H.r;
// shared field look: k = fill | outline | under | m3 | raised | inset | tint | float
window.fieldCss = (o, t, focus) => { const k = o.k || 'fill', h = o.h || 34; let st = `display:flex;align-items:center;gap:8px;height:${h}px;padding:0 ${k === 'under' ? 2 : 12}px;border-radius:${R(o.r ?? 8)};font-size:14px;width:100%;`;
  if (k === 'fill') st += `background:${t.fill};${focus ? '' : `box-shadow:inset 0 0 0 1px ${t.edge};`}`; if (k === 'outline' || k === 'float') st += `background:${t.view};box-shadow:inset 0 0 0 ${focus ? 2 : 1}px ${focus ? t.acc : t.sep};`;
  if (k === 'under') st += `border-radius:0;box-shadow:inset 0 -${focus ? 2 : 1}px 0 ${focus ? t.acc : t.ink2};`;
  if (k === 'm3') st += `background:${t.fill};border-radius:${R(o.r)} ${R(o.r)} 0 0;box-shadow:inset 0 -${focus ? 2 : 1}px 0 ${focus ? t.acc : t.ink2};`;
  if (k === 'raised') st += `background:${t.view};box-shadow:0 0 0 1px ${t.sep},0 1px 3px rgba(0,0,0,.1);`;
  if (k === 'inset') st += `background:${t.view};box-shadow:inset 0 1px 3px rgba(0,0,0,.2),inset 0 0 0 1px ${t.sep};`;
  if (k === 'tint') st += `background:${t.tint};`;
  if (k === 'win') st += `background:${t.view};box-shadow:inset 0 0 0 1px ${t.sep},inset 0 -${focus ? 2 : 1}px 0 ${focus ? t.acc : t.ink2};`;
  if (focus && ['fill', 'raised', 'inset', 'tint'].includes(k)) st += ringOutline(t).replace('box-shadow:', 'box-shadow:') ;
  return st; };
const F = (o, t, inner, focus, label) => { const top = label && o.lab === 'above' ? `<div style="font-size:14px;font-weight:600;margin-bottom:4px">${label}</div>` : '';
  const flt = label && (o.k === 'm3' || o.k === 'float') ? `<span style="position:absolute;left:${o.k === 'float' ? 10 : 12}px;${o.k === 'float' ? `top:-8px;padding:0 4px;background:${t.view};` : 'top:5px;'}font-size:12px;color:${focus ? t.accT : t.ink2}">${label}</span>` : '';
  return `<div style="width:210px;max-width:100%;text-align:left">${top}<div style="position:relative;${fieldCss(o, t, focus)}${o.k === 'm3' && label ? 'padding-top:16px;' : ''}">${flt}${inner}</div></div>`; };
window.fieldHtml = F;
const ph = (t, s) => `<span style="color:${t.ink2};flex:1">${s}</span>`;
const val = (t, s, caret) => `<span style="flex:1;color:${t.ink}">${s}${caret ? `<span style="display:inline-block;width:1.5px;height:16px;background:${t.acc};vertical-align:-3px;margin-left:1px"></span>` : ''}</span>`;
const FIELDS = [
  { n: 'Adwaita', k: 'fill', r: 8, h: 34, f: 'libadwaita GtkEntry' },
  { n: 'Outline', k: 'outline', r: 8, h: 34, f: 'Ant Design Input, Arco, TDesign' },
  { n: 'Fluent', k: 'win', r: 4, h: 32, f: 'Windows 11 TextBox', d: 'Accent line at the bottom when focused.' },
  { n: 'Material filled', k: 'm3', r: 4, h: 52, f: 'Material 3 filled text field', d: 'Label floats inside.' },
  { n: 'Material outlined', k: 'float', r: 4, h: 48, f: 'Material 3 outlined', d: 'Label sits on the border.' },
  { n: 'Underline', k: 'under', r: 0, h: 36, f: 'HarmonyOS TextInput (underline), Carbon fluid' },
  { n: 'Pill', k: 'fill', r: 999, h: 40, f: 'HarmonyOS, One UI' },
  { n: 'Raised white', k: 'raised', r: 10, h: 38, f: 'macOS, Apple forms' },
  { n: 'Square', k: 'fill', r: 0, h: 40, f: 'IBM Carbon', d: 'Grey field with a bottom line.' },
  { n: 'Inset', k: 'inset', r: 8, h: 34, f: 'Classic KDE and GTK 3' },
  { n: 'Label above', k: 'outline', r: 10, h: 40, lab: 'above', f: 'Apple and most web forms' }
];
def('entry', FIELDS, (o, t) => { o = o.k === 'm3' || o.k === 'float' ? o : Object.assign({ lab: 'above' }, o); return `<div style="display:flex;flex-direction:column;gap:16px;align-items:center">${F(o, t, ph(t, o.k === 'm3' || o.k === 'float' ? '' : 'Road Trip, Workout\u2026'), 0, 'Playlist name')}${F(o, t, val(t, 'Road trip', 1), 1, 'Name')}</div>`; });

// Search
def('search', [
  { n: 'Adwaita', k: 'fill', r: 8, h: 34, f: 'libadwaita GtkSearchEntry' },
  { n: 'Pill', k: 'fill', r: 999, h: 36, f: 'Apple, HarmonyOS, One UI' },
  { n: 'Spotlight', k: 'raised', r: 12, h: 46, big: 1, f: 'macOS Spotlight, Windows search', d: 'Large, floating, for searching everything.' },
  { n: 'With shortcut', k: 'outline', r: 8, h: 34, kbd: 1, f: 'Linear, GitHub, Raycast', d: 'Shows Ctrl+F so people learn it.' },
  { n: 'Fluent', k: 'win', r: 4, h: 32, right: 1, f: 'Windows AutoSuggestBox', d: 'Magnifier on the right.' },
  { n: 'Material search bar', k: 'fill', r: 999, h: 52, avatar: 1, f: 'Material 3 search bar' },
  { n: 'Outline', k: 'outline', r: 6, h: 32, f: 'Ant Design Input.Search' },
  { n: 'Square', k: 'fill', r: 0, h: 40, f: 'IBM Carbon Search' },
  { n: 'Tinted', k: 'tint', r: 999, h: 36, d: 'Accent-tinted field.' },
  { n: 'Underline', k: 'under', r: 0, h: 36, f: 'Minimal apps' }
], (o, t) => `<div style="width:220px">${F(Object.assign({}, o), t, `${o.right ? '' : t.i('search', o.big ? 20 : 16, t.ink2)}${ph(t, 'Search songs')}${o.kbd ? `<span style="font-size:12px;padding:1px 4px;border-radius:4px;box-shadow:inset 0 0 0 1px ${t.sep};color:${t.ink2}">Ctrl F</span>` : ''}${o.right ? t.i('search', 16, t.ink2) : ''}${o.avatar ? `<span style="width:26px;height:26px;border-radius:50%;background:linear-gradient(135deg,#f5c211,#e66100)"></span>` : ''}`)}</div>`);

// Password
def('password', [
  { n: 'Eye button', k: 'fill', r: 8, h: 34, eye: 1, f: 'libadwaita GtkPasswordEntry' },
  { n: 'Outline and eye', k: 'outline', r: 8, h: 34, eye: 1, f: 'Ant Design Input.Password' },
  { n: 'Fluent reveal', k: 'win', r: 4, h: 32, eye: 1, f: 'Windows PasswordBox' },
  { n: 'Caps Lock warning', k: 'fill', r: 8, h: 34, caps: 1, f: 'GTK and macOS', d: 'Warns when Caps Lock is on.' },
  { n: 'Strength meter', k: 'outline', r: 8, h: 34, meter: 1, f: 'TDesign, sign-up forms', d: 'Bar under the field.' },
  { n: 'Dots only', k: 'raised', r: 10, h: 38, f: 'Apple', d: 'No reveal button.' },
  { n: 'Pill', k: 'fill', r: 999, h: 40, eye: 1, f: 'HarmonyOS' },
  { n: 'Material', k: 'float', r: 4, h: 48, eye: 1, f: 'Material 3' },
  { n: 'Square', k: 'fill', r: 0, h: 40, eye: 1, f: 'IBM Carbon' },
  { n: 'Lock icon', k: 'fill', r: 8, h: 34, lock: 1, d: 'Lock icon on the left.' }
], (o, t) => `<div style="display:flex;flex-direction:column;gap:8px;align-items:center">${F(o, t, `${o.lock ? t.i('lock', 16, t.ink2) : ''}<span style="flex:1;letter-spacing:3px;font-size:16px">\u2022\u2022\u2022\u2022\u2022\u2022\u2022</span>${o.caps ? t.i('warn', 16, t.yellow) : ''}${o.eye ? t.i('eye', 16, t.ink2) : ''}`, 1, 'App password')}${o.meter ? EL.levelbar.r(opt('levelbar'), t, {}) : ''}</div>`);

// Text area
def('textarea', [
  { n: 'Adwaita card', k: 'fill', r: 12, f: 'libadwaita GtkTextView in a card' },
  { n: 'Outline', k: 'outline', r: 8, f: 'Ant Design TextArea' },
  { n: 'Fluent', k: 'win', r: 4, f: 'Windows RichEditBox' },
  { n: 'Material outlined', k: 'float', r: 4, f: 'Material 3' },
  { n: 'Counter', k: 'outline', r: 8, count: 1, f: 'TDesign, Arco', d: 'Shows characters used.' },
  { n: 'Borderless', k: 'none', r: 0, f: 'Apple Notes, GNOME Text Editor', d: 'Text sits on the page, no box.' },
  { n: 'Raised', k: 'raised', r: 12, f: 'macOS forms' },
  { n: 'Square', k: 'fill', r: 0, f: 'IBM Carbon' },
  { n: 'Lined paper', k: 'lines', r: 8, d: 'Faint lines for writing.' },
  { n: 'Tinted', k: 'tint', r: 14, f: 'HarmonyOS' }
], (o, t) => { const base = o.k === 'none' ? `background:transparent;` : o.k === 'lines' ? `background:${t.view} repeating-linear-gradient(transparent 0 21px,${t.sep} 21px 22px);box-shadow:inset 0 0 0 1px ${t.sep};` : fieldCss(Object.assign({}, o, { h: 90 }), t, 1).replace(/display:flex;align-items:center;gap:8px;height:\d+px;/, '');
  return `<div style="width:220px;text-align:left;position:relative"><div style="${base}height:96px;padding:8px 12px;border-radius:${R(o.r)};font-size:14px;line-height:22px;${o.k === 'float' ? `box-shadow:inset 0 0 0 2px ${t.acc};` : ''}">Wrote this after the drive back from Mumbai. The road was quiet<span style="display:inline-block;width:1.5px;height:15px;background:${t.acc};vertical-align:-3px"></span></div>${o.count ? `<div style="text-align:right;font-size:12px;color:${t.ink2};margin-top:4px">64 / 500</div>` : ''}</div>`; });

// Autocomplete
const popup = (t, r, inner) => `<div style="margin-top:4px;border-radius:${R(r >= 24 ? 24 : Math.min(r, 14))};background:${t.view};box-shadow:${t.sh(2) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(2)};padding:${r >= 24 ? 8 : 4}px;font-size:14px;text-align:left">${inner}</div>`;
def('autocomplete', [
  { n: 'Adwaita popover', k: 'fill', r: 8, pr: 12, f: 'GTK entry completion in a popover' },
  { n: 'Outline list', k: 'outline', r: 6, pr: 6, f: 'Ant Design AutoComplete' },
  { n: 'Fluent', k: 'win', r: 4, pr: 8, f: 'Windows AutoSuggestBox' },
  { n: 'Inline completion', k: 'fill', r: 8, inline: 1, f: 'macOS, browsers', d: 'Rest of the word appears greyed in the field.' },
  { n: 'Grouped', k: 'outline', r: 8, pr: 10, group: 1, f: 'Arco, Spotlight', d: 'Results under headings.' },
  { n: 'Highlighted match', k: 'fill', r: 999, pr: 16, hl: 1, f: 'HarmonyOS, Material', d: 'Typed letters in bold.' },
  { n: 'Mentions', k: 'outline', r: 8, pr: 10, at: 1, f: 'Ant Design Mentions', d: 'Type @ to pick a person.' },
  { n: 'Square', k: 'fill', r: 0, pr: 0, f: 'IBM Carbon combo box' },
  { n: 'Chips below', k: 'fill', r: 8, chips: 1, d: 'Suggestions as chips under the field.' },
  { n: 'With icons', k: 'raised', r: 10, pr: 12, icons: 1, f: 'Raycast, Windows search' }
], (o, t) => { const typed = o.at ? 'Thanks @na' : 'pow';
  const items = o.at ? ['Naveen', 'Nadia'] : ['Powfu', 'Powfu & Sarcastic Sounds', 'Power Ballads'];
  const it = (s, i) => `<div style="display:flex;gap:8px;align-items:center;padding:4px ${o.ir ? 12 : 8}px;${o.rowh ? `min-height:${o.rowh}px;box-sizing:border-box;` : ''}border-radius:${R(o.ir ?? (o.pr ? 6 : 0))};${i === 0 ? `background:${t.selBg};${t.selBg === t.acc ? `color:${t.onAcc};` : ''}` : ''}">${o.icons ? t.i(i ? 'music' : 'user', 16, i === 0 && t.selBg === t.acc ? t.onAcc : t.ink2) : ''}${o.hl ? `<b>${s.slice(0, 3)}</b>${s.slice(3)}` : s}</div>`;
  if (o.inline) return F(o, t, `<span>pow<span style="color:${t.ink2}">fu</span></span>`, 1);
  if (o.chips) return `<div style="width:210px">${F(o, t, val(t, typed, 1), 1)}<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">${items.slice(0, 2).map(s => chipHtml({ k: 'neutral', r: 999, h: 26 }, t, s)).join('')}</div></div>`;
  return `<div style="width:250px">${F(o.field ? opt(o.field) : o, t, val(t, typed, 1), 1).replace('width:210px', 'width:100%')}${popup(t, o.pr, (o.group ? `<div style="font-size:12px;color:${t.ink2};padding:2px 8px">Artists</div>` : '') + items.map(it).join(''))}</div>`; });

// Token field
def('tokenfield', [
  { n: 'Adwaita chips', k: 'fill', r: 8, ck: 'neutral', cr: 999, f: 'GNOME-style tags in an entry' },
  { n: 'Apple tokens', k: 'raised', r: 6, ck: 'tint', cr: 6, f: 'macOS token field' },
  { n: 'Ant tags', k: 'outline', r: 6, ck: 'neutral', cr: 4, f: 'Ant Design Select mode tags' },
  { n: 'Arco InputTag', k: 'fill', r: 6, ck: 'tint', cr: 4, f: 'Arco InputTag' },
  { n: 'Material chips', k: 'float', r: 4, ck: 'outline', cr: 8, f: 'Material 3 input chips' },
  { n: 'Accent tokens', k: 'outline', r: 10, ck: 'acc', cr: 999, d: 'Tokens filled with the accent.' },
  { n: 'Square', k: 'fill', r: 0, ck: 'neutral', cr: 0, f: 'IBM Carbon multiselect' },
  { n: 'Coloured', k: 'outline', r: 8, ck: 'color', cr: 4, d: 'Each tag keeps its own colour.' },
  { n: 'Pill field', k: 'fill', r: 999, ck: 'tint', cr: 999, f: 'HarmonyOS' },
  { n: 'Count when full', k: 'outline', r: 8, ck: 'neutral', cr: 999, more: 1, f: 'TDesign, Arco', d: 'Shows +2 when tags don\u2019t fit.' }
], (o, t) => `<div style="width:220px;text-align:left"><div style="${fieldCss(Object.assign({}, o, { h: 'auto' }), t, 1).replace('height:autopx;', '')}min-height:40px;flex-wrap:wrap;gap:4px;padding:4px 8px">${['Rock', 'Lofi'].map(s => chipHtml({ k: o.ck, r: o.cr, h: 24 }, t, s, o.ck !== 'neutral', 1)).join('')}${o.more ? chipHtml({ k: 'neutral', r: o.cr, h: 24 }, t, '+2') : `<span style="font-size:14px">Hin<span style="display:inline-block;width:1.5px;height:15px;background:${t.acc};vertical-align:-3px"></span></span>`}</div></div>`);

// Code entry (OTP)
def('otp', [
  { n: 'Boxes', k: 'fill', r: 8, f: 'Common, GNOME-style', d: 'One box per digit.' },
  { n: 'Outline boxes', k: 'outline', r: 8, f: 'Arco VerificationCode, TDesign' },
  { n: 'Underlines', k: 'under', r: 0, f: 'HarmonyOS, Material' },
  { n: 'Dots', k: 'dots', f: 'iOS passcode, HarmonyOS lock screen', d: 'Filled dots as you type.' },
  { n: 'Circles', k: 'fill', r: 999, f: 'One UI' },
  { n: 'Grouped 3 and 3', k: 'outline', r: 8, split: 1, f: 'Google, Microsoft sign-in' },
  { n: 'Single field', k: 'single', r: 8, f: 'Apple, spaced digits in one box' },
  { n: 'Square', k: 'fill', r: 0, f: 'IBM Carbon' },
  { n: 'Pattern', k: 'pattern', f: 'HarmonyOS PatternLock, Android', d: 'Draw a shape. For unlocking only.' },
  { n: 'Raised boxes', k: 'raised', r: 10, f: 'macOS' }
], (o, t) => { const ds = ['4', '8', '2', '', '', ''];
  if (o.k === 'dots') return `<div style="display:flex;gap:12px">${ds.map(d => `<span style="width:14px;height:14px;border-radius:50%;${d ? `background:${t.ink}` : `box-shadow:inset 0 0 0 1.5px ${t.ink}`}"></span>`).join('')}</div>`;
  if (o.k === 'single') return `<div style="${fieldCss({ k: 'fill', r: 8, h: 44 }, t, 1)}width:190px;justify-content:center;font-size:16px;letter-spacing:10px;font-weight:600">482<span style="color:${t.ink2}">\u2013\u2013\u2013</span></div>`;
  if (o.k === 'pattern') return `<div style="position:relative;display:grid;grid-template-columns:repeat(3,26px);gap:16px">${Array.from({ length: 9 }, (_, i) => `<span style="width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:${[0, 1, 4, 8].includes(i) ? t.tint : 'transparent'}"><span style="width:10px;height:10px;border-radius:50%;background:${[0, 1, 4, 8].includes(i) ? t.acc : t.ink2}"></span></span>`).join('')}<svg style="position:absolute;inset:0;width:100%;height:100%" viewBox="0 0 110 110"><path d="M13 13H55L55 55 97 97" fill="none" stroke="${t.acc}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;
  return `<div style="display:flex;gap:${o.split ? 6 : 8}px;align-items:center">${ds.map((d, i) => `${o.split && i === 3 ? `<span style="color:${t.ink2}">\u2013</span>` : ''}<span style="${fieldCss({ k: o.k, r: o.r, h: 40 }, t, i === 3)}width:${o.r >= 999 ? 40 : 34}px;padding:0;justify-content:center;font-size:16px;font-weight:600">${d}${i === 3 ? `<span style="width:1.5px;height:20px;background:${t.acc}"></span>` : ''}</span>`).join('')}</div>`; });

// Editable label
def('editlabel', [
  { n: 'Click to edit', k: 'hover', f: 'GTK EditableLabel', d: 'Looks like text, becomes a field on click.' },
  { n: 'Pencil icon', k: 'pencil', f: 'Ant Typography editable, Arco' },
  { n: 'Underline on hover', k: 'dash', d: 'Dotted underline hints it can change.' },
  { n: 'Field with check', k: 'confirm', f: 'TDesign, Notion', d: 'Edit mode with confirm and cancel.' },
  { n: 'Outline on hover', k: 'outline', f: 'Figma, Windows', d: 'Thin box appears on hover.' },
  { n: 'Tinted on hover', k: 'tint', d: 'The hover token behind the text.' },
  { n: 'Header title', k: 'title', f: 'GNOME Notes, Apple Notes', d: 'Big title you type into directly.' },
  { n: 'Inline row', k: 'row', f: 'libadwaita AdwEntryRow', d: 'A list row that is a field.' },
  { n: 'Pencil on the right', k: 'pencil2', f: 'One UI, HarmonyOS' },
  { n: 'Double-click rename', k: 'plain', f: 'Files apps on every platform', d: 'No hint. Double-click or F2.' }
], (o, t) => { const name = 'Road trip mix';
  if (o.k === 'confirm') return `<div style="display:flex;gap:8px;align-items:center">${F({ k: 'outline', r: 6, h: 32 }, t, val(t, name, 1), 1)}${iconBtn({ k: 'acc', r: 6, s: 30 }, t, 'check')}${iconBtn({ k: 'neutral', r: 6, s: 30 }, t, 'close')}</div>`;
  if (o.k === 'row') return `<div style="width:220px;border-radius:12px;background:${t.view};box-shadow:0 0 0 1px ${t.sep};padding:8px 12px;text-align:left"><div style="font-size:12px;color:${t.ink2}">Playlist name</div><div style="display:flex;justify-content:space-between;align-items:center;font-size:14px">${name}${t.i('edit', 16, t.ink2)}</div></div>`;
  const big = o.k === 'title'; let st = `display:inline-flex;align-items:center;gap:8px;padding:4px 8px;border-radius:8px;font-size:${big ? 24 : 17}px;font-weight:${big ? 800 : 600};`;
  if (o.k === 'hover') st += `background:${t.fill};`; if (o.k === 'dash') st += `text-decoration:underline dotted ${t.ink2};text-underline-offset:4px;`; if (o.k === 'outline') st += `box-shadow:inset 0 0 0 1px ${t.sep};`; if (o.k === 'tint') st += `background:${t.hover};`;
  const pen = o.k === 'pencil' || o.k === 'pencil2' ? t.i('edit', 16, o.k === 'pencil' ? t.accT : t.ink2) : '';
  return `<div style="text-align:center"><span style="${st}">${o.k === 'pencil2' ? '' : ''}${name}${pen}</span><div style="font-size:12px;color:${t.ink2};margin-top:8px">${o.k === 'plain' ? 'Double-click to rename' : 'Hover state shown'}</div></div>`; });

// File drop zone
def('upload', [
  { n: 'Dashed box', k: 'dash', r: 12, f: 'GNOME, Ant Design Upload.Dragger' },
  { n: 'Status page style', k: 'status', r: 12, f: 'libadwaita StatusPage', d: 'Big icon, title, button.' },
  { n: 'Tinted', k: 'tint', r: 14, f: 'HarmonyOS, One UI' },
  { n: 'Drop overlay', k: 'over', r: 12, f: 'GNOME apps when dragging', d: 'Whole window tints while dragging.' },
  { n: 'Button and list', k: 'btn', r: 8, f: 'IBM Carbon file uploader', d: 'A button, then the files below.' },
  { n: 'Solid outline', k: 'solid', r: 8, f: 'Windows' },
  { n: 'Square', k: 'dash', r: 0, f: 'Carbon drag and drop' },
  { n: 'Compact row', k: 'row', r: 8, d: 'A small strip, for forms.' },
  { n: 'Large icon', k: 'status', r: 20, big: 1, f: 'Apple' },
  { n: 'Ink dashed', k: 'ink', r: 12, d: 'No accent until a file is over it.' }
], (o, t) => { const r = R(o.r);
  if (o.k === 'btn') return `<div style="width:210px;text-align:left">${btnHtml({ k: 'fill', r: o.r, h: 34 }, t, 'pri', 'Add files', 'upload')}<div style="margin-top:8px;font-size:14px;display:flex;justify-content:space-between;padding:8px 12px;background:${t.fill};border-radius:${r}"><span>bank-march.csv</span>${t.i('close', 16, t.ink2)}</div></div>`;
  if (o.k === 'row') return `<div style="width:220px;display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:${r};box-shadow:inset 0 0 0 1.5px ${t.sep};font-size:14px">${t.i('upload', 16, t.accT)}<span style="flex:1">Drop a file or <b style="color:${t.accT}">browse</b></span></div>`;
  const bdr = o.k === 'dash' ? `border:2px dashed ${t.sep};` : o.k === 'ink' ? `border:2px dashed ${C.rgba(t.ink, 0.4)};` : o.k === 'solid' ? `border:1.5px solid ${t.sep};` : o.k === 'over' ? `border:2px solid ${t.acc};` : '';
  const bg = o.k === 'tint' || o.k === 'over' ? t.tint : o.k === 'status' ? 'transparent' : t.view;
  return `<div style="width:220px;padding:${o.big ? 22 : 16}px 12px;border-radius:${r};background:${bg};${bdr}text-align:center;font-size:14px"><div style="display:grid;place-items:center;margin-bottom:8px">${t.i('upload', o.big ? 48 : 20, o.k === 'over' || o.k === 'tint' ? t.accT : t.ink2)}</div><b style="font-size:${o.k === 'status' ? 16 : 14}px">${o.k === 'over' ? 'Drop to import' : 'Drop statements here'}</b><div style="color:${o.k === 'over' || o.k === 'tint' ? t.ink : t.ink2}">CSV or PDF</div>${o.k === 'over' ? '' : `<div style="margin-top:12px">${btnHtml(Object.assign({}, opt('button'), { k: 'tonal' }), t, 'sec', 'Choose File\u2026')}</div>`}</div>`; });
}
