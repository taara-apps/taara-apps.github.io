{
const R = H.r;
const SONGS = [['Rule Breakers', 'Powfu & Skinny Atlas', '2:37', 'a'], ['ML4U', 'Powfu, Boyfifty', '2:12', 'b'], ['Death bed', 'Powfu & beabadoobee', '2:53', 'd']];

// Boxed list
window.rowsHtml = (o, t, rs, w) => { const k = o.k || 'boxed'; const h = o.h || 46;
  const box = k === 'plain' ? '' : k === 'sep' ? '' : `border-radius:${R(o.r)};background:${o.bg === 'fill' ? t.fill : t.view};box-shadow:${k === 'raised' ? (t.sh(1) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(1)) : k === 'grouped' ? 'none' : `0 0 0 1px ${t.sep}`};overflow:hidden;`;
  const row = (r, i) => `<div style="display:flex;align-items:center;gap:12px;min-height:${h}px;padding:${o.dense ? 4 : 6}px 12px;${k === 'sep' ? `border-radius:${R(o.r)};background:${t.view};box-shadow:0 0 0 1px ${t.sep};` : ''}${i && k !== 'sep' && !o.nosep ? (o.inset ? `background-image:linear-gradient(${t.sep},${t.sep});background-repeat:no-repeat;background-size:100% 1px;background-position:${o.icons ? 50 : 12}px 0;` : `border-top:1px solid ${t.sep};`) : ''}${o.zebra && i % 2 ? `background:${t.win};` : ''}">${o.icons ? `<span style="width:28px;height:28px;border-radius:${o.round ? 999 : 7}px;background:${r.c};display:grid;place-items:center;flex:none">${ic(r.ic, 16, '#fff', { sw: 1.8, cap: 'round' })}</span>` : ''}<div style="flex:1;min-width:0"><div style="font-size:14px;${o.bold ? 'font-weight:600' : ''}">${r.t}</div>${r.s && !o.dense ? `<div style="font-size:12px;color:${t.ink2}">${r.s}</div>` : ''}</div>${r.end}</div>`;
  return `<div style="width:${w || 230}px;max-width:100%;text-align:left;${box}${k === 'sep' ? 'display:flex;flex-direction:column;gap:8px;' : ''}">${rs.map(row).join('')}</div>`; };
const RS = t => [{ t: 'Crossfade', s: 'Blend songs together', end: switchHtml(opt('switch'), t, 1), ic: 'shuffle', c: '#e66100' }, { t: 'Library folders', s: '2 folders', end: t.i('chev', 16, t.ink2), ic: 'folder', c: '#1c71d8' }, { t: 'Sort by', s: '', end: `<span style="color:${t.ink2};font-size:14px">Date added</span>`, ic: 'list', c: '#26a269' }];
def('rows', [
  { n: 'Adwaita boxed list', k: 'boxed', r: 12, f: 'libadwaita .boxed-list' },
  { n: 'iOS inset grouped', k: 'boxed', r: 10, inset: 1, icons: 1, f: 'iOS Settings', d: 'Coloured icons, lines start after the icon.' },
  { n: 'Plain list', k: 'plain', r: 0, f: 'Android Settings, Material lists', d: 'No box, full-width lines.' },
  { n: 'Separate cards', k: 'sep', r: 12, f: 'Windows 11 Settings, HarmonyOS', d: 'Each row is its own card.' },
  { n: 'Raised', k: 'raised', r: 16, f: 'One UI, HarmonyOS', d: 'Soft shadow, no border.' },
  { n: 'Grey box', k: 'grouped', r: 14, bg: 'fill', nosep: 1, f: 'One UI, iOS dark', d: 'Box in the fill colour, no lines.' },
  { n: 'Square', k: 'boxed', r: 0, f: 'IBM Carbon structured list' },
  { n: 'Dense', k: 'boxed', r: 8, h: 34, dense: 1, f: 'KDE, macOS Finder lists', d: 'Short rows, no subtitles.' },
  { n: 'Zebra', k: 'boxed', r: 8, zebra: 1, nosep: 1, f: 'macOS tables, Ant Table striped' },
  { n: 'Round icons', k: 'boxed', r: 20, icons: 1, round: 1, f: 'HarmonyOS Settings' }
], (o, t) => rowsHtml(o, t, RS(t)));

// Expander
def('expander', [
  { n: 'Adwaita expander row', k: 'row', r: 12, f: 'libadwaita AdwExpanderRow', d: 'Chevron at the right, opens inside the list.' },
  { n: 'Disclosure triangle', k: 'tri', f: 'macOS, GTK Expander', d: 'Small triangle before the title.' },
  { n: 'Accordion', k: 'acc', r: 8, f: 'Ant Collapse, Carbon Accordion', d: 'Stacked sections with borders.' },
  { n: 'Plus and minus', k: 'pm', r: 0, f: 'FAQ pages, Carbon', d: 'Plus when closed, minus when open.' },
  { n: 'Windows Expander', k: 'win', r: 8, f: 'Windows 11 Expander', d: 'Card with a chevron button.' },
  { n: 'Material', k: 'row', r: 0, plain: 1, f: 'Material expansion list' },
  { n: 'Tinted open', k: 'row', r: 12, tint: 1, d: 'Open section tinted.' },
  { n: 'Ghost', k: 'ghost', r: 8, f: 'Ant Collapse ghost, Notion toggles', d: 'No borders at all.' },
  { n: 'Card per section', k: 'card', r: 14, f: 'HarmonyOS, One UI', d: 'Each section is its own card that opens to show more rows.' },
  { n: 'Show more link', k: 'more', f: 'App Store descriptions', d: 'Text cut off with Show More.' }
], (o, t) => { const body = `<div style="padding:8px 12px 12px;font-size:14px;color:${t.ink2}">Find songs in these folders.<br>~/Music \u00b7 ~/Downloads</div>`;
  if (o.k === 'more') return `<div style="width:220px;font-size:14px;text-align:left;line-height:1.5">Raag plays music from your folders, reads tags and lyrics, and makes mixes from what you play the most\u2026 <b style="color:${t.accT}">more</b></div>`;
  if (o.k === 'tri') return `<div style="width:220px;text-align:left;font-size:14px"><div style="display:flex;gap:8px;align-items:center;font-weight:600">${ic('down', 16, t.ink, { sw: 1.8, cap: 'round', fill: 0 })}Library folders</div>${body.replace('padding:8px 12px', 'padding:4px 20px')}<div style="display:flex;gap:8px;align-items:center;font-weight:600">${ic('chev', 16, t.ink, { sw: 1.8, cap: 'round' })}Advanced</div></div>`;
  const head = (s, open) => `<div style="display:flex;align-items:center;gap:8px;min-height:44px;padding:0 12px;${open && o.tint ? `background:${t.tint};` : ''}">${o.k === 'pm' ? t.i(open ? 'minus' : 'plus', 16, t.ink) : ''}<b style="flex:1;font-size:14px;font-weight:${o.k === 'ghost' ? 600 : 500}">${s}</b>${o.k === 'pm' ? '' : o.k === 'win' ? `<span style="display:grid;place-items:center;width:26px;height:26px;border-radius:4px;background:${t.fill}">${t.i(open ? 'up' : 'down', 16, t.ink)}</span>` : t.i(open ? 'up' : 'down', 16, t.ink2)}</div>`;
  if (o.k === 'card') return `<div style="width:230px;display:flex;flex-direction:column;gap:8px;text-align:left">${[['Library folders', 1], ['Advanced', 0]].map(([s, op]) => `<div style="border-radius:${R(o.r)};background:${t.view};box-shadow:${t.sh(1) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(1)}">${head(s, op)}${op ? body : ''}</div>`).join('')}</div>`;
  const box = o.k === 'ghost' || o.plain ? '' : `border-radius:${R(o.r ?? 0)};background:${t.view};box-shadow:0 0 0 1px ${t.sep};overflow:hidden;`;
  return `<div style="width:230px;text-align:left;${box}">${head('Library folders', 1)}${body}<div style="${o.k === 'ghost' ? '' : `border-top:1px solid ${t.sep}`}">${head('Advanced', 0)}</div></div>`; });

// Grid view
def('grid', [
  { n: 'Adwaita cards', k: 'card', r: 12, f: 'GNOME Music, libadwaita .card', d: 'Cover, then title and artist.' },
  { n: 'Cover only', k: 'bare', r: 8, f: 'Apple Music, Spotify', d: 'Rounded covers, text below with no card.' },
  { n: 'Square covers', k: 'bare', r: 0, f: 'Bandcamp, Windows Media Player' },
  { n: 'Overlay text', k: 'over', r: 12, f: 'Netflix, HarmonyOS gallery', d: 'Title on a shade over the image.' },
  { n: 'Raised cards', k: 'raised', r: 16, f: 'One UI, Material elevated cards' },
  { n: 'Round artists', k: 'round', r: 999, f: 'Spotify and Apple artists', d: 'Circles for people.' },
  { n: 'Fluent', k: 'card', r: 4, f: 'Windows GridView' },
  { n: 'Selected outline', k: 'bare', r: 10, sel: 1, f: 'Files apps, Photos', d: 'Shows the selected style.' },
  { n: 'Large radius', k: 'bare', r: 20, f: 'HarmonyOS, iOS widgets' },
  { n: 'Tight tiles', k: 'tile', r: 2, f: 'Photo grids (Yaad timeline)', d: 'Tiny gaps, no text.' }
], (o, t) => { const arts = ['a', 'b', 'c', 'd', 'e', 'f'];
  if (o.k === 'tile') return `<div style="display:grid;grid-template-columns:repeat(4,46px);gap:2px">${arts.concat(['b', 'a']).map(a => H.art(a, `height:46px;border-radius:${R(o.r)}`)).join('')}</div>`;
  const item = (a, i) => { const s = 62; const sel = o.sel && i === 1;
    if (o.k === 'over') return `<div style="position:relative;width:${s + 4}px;height:${s + 18}px;border-radius:${R(o.r)};overflow:hidden">${H.art(a, 'position:absolute;inset:0')}<span style="position:absolute;left:0;right:0;bottom:0;padding:16px 4px 4px;background:linear-gradient(transparent,rgba(0,0,0,.7));color:#fff;font-size:12px;font-weight:700;text-align:left">${SONGS[i % 3][0]}</span></div>`;
    const card = o.k === 'card' || o.k === 'raised'; return `<div style="width:${s + (card ? 12 : 0)}px;${card ? `padding:8px;border-radius:${R(o.r)};background:${t.view};box-shadow:${o.k === 'raised' ? (t.sh(2) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(2)) : `0 0 0 1px ${t.sep}`};` : ''}text-align:${o.k === 'round' ? 'center' : 'left'}">${H.art(a, `height:${s}px;border-radius:${o.k === 'round' ? '50%' : card ? R(Math.max(0, o.r - 6)) : R(o.r)};${sel ? `box-shadow:0 0 0 3px ${t.acc};` : ''}`)}<div style="font-size:12px;font-weight:700;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${o.k === 'round' ? ['Powfu', 'Lana', 'Atlas'][i] : SONGS[i % 3][0]}</div>${o.k === 'round' ? '' : `<div style="font-size:12px;color:${t.ink2};white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Powfu</div>`}</div>`; };
  return `<div style="display:flex;gap:8px">${arts.slice(0, 3).map(item).join('')}</div>`; });

// Table
def('table', [
  { n: 'Adwaita column view', k: 'gtk', f: 'GtkColumnView with .data-table', d: 'Light header, thin lines.' },
  { n: 'macOS', k: 'mac', f: 'NSTableView', d: 'Zebra rows, accent selection.' },
  { n: 'Windows', k: 'win', f: 'Windows TableView, File Explorer details' },
  { n: 'Ant Table', k: 'ant', f: 'Ant Design Table', d: 'Grey header, hover highlight.' },
  { n: 'Carbon data table', k: 'carbon', f: 'IBM Carbon', d: 'Grey bands, bold header.' },
  { n: 'Material', k: 'm3', f: 'Material data table' },
  { n: 'Borderless', k: 'none', f: 'Notion, Apple Numbers light', d: 'No lines at all.' },
  { n: 'Grid lines', k: 'grid', f: 'Spreadsheets, Panna sheets', d: 'Lines on every cell.' },
  { n: 'Card rows', k: 'cards', f: 'HarmonyOS, banking apps', d: 'Each row is a rounded card.' },
  { n: 'Compact', k: 'gtk', dense: 1, f: 'KDE, pro tools' }
], (o, t) => { const cols = ['Title', 'Artist', 'Time']; const sel = 1; const h = 36; // D7: one 36 px dense desktop row
  const hd = `display:grid;grid-template-columns:1.3fr 1fr 44px;gap:8px;align-items:center;padding:0 8px;font-size:12px;font-weight:700;height:${h}px;`;
  const hdbg = o.k === 'ant' || o.k === 'carbon' ? `background:${t.fill};` : o.k === 'win' ? `box-shadow:inset 0 -1px 0 ${t.sep};` : o.k === 'none' || o.k === 'cards' ? `color:${t.ink2};` : `color:${t.ink2};box-shadow:inset 0 -1px 0 ${t.sep};`;
  const row = (r, i) => { let st = `display:grid;grid-template-columns:1.3fr 1fr 44px;gap:8px;align-items:center;padding:0 8px;font-size:14px;height:${h}px;`;
    if (o.k === 'mac' && i % 2) st += `background:${t.win};`; if (o.k === 'carbon') st += `background:${C.mix(t.view, t.fill, 0.4)};box-shadow:inset 0 -1px 0 ${t.sep};`;
    if (['gtk', 'ant', 'win', 'm3'].includes(o.k)) st += `box-shadow:inset 0 -1px 0 ${t.sep};`; if (o.k === 'grid') st += `box-shadow:inset 0 -1px 0 ${t.sep};`;
    if (o.k === 'cards') st += `border-radius:8px;background:${t.view};box-shadow:0 0 0 1px ${t.sep};margin-bottom:4px;`;
    if (i === sel) st += o.k === 'mac' ? `background:${t.acc};color:${t.onAcc};` : `background:${t.selBg};`;
    const cell = (s, j) => `<span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;${o.k === 'grid' && j < 2 ? `box-shadow:1px 0 0 ${t.sep};height:100%;display:flex;align-items:center;` : ''}${j === 2 ? 'text-align:right;font-variant-numeric:tabular-nums;' : ''}${j === 1 && !(i === sel && o.k === 'mac') ? `color:${t.ink2};` : ''}">${s}</span>`;
    return `<div style="${st}">${[r[0], r[1].split(/[ ,]/)[0], r[2]].map(cell).join('')}</div>`; };
  return `<div style="width:260px;text-align:left;${o.k === 'cards' ? '' : `border-radius:${o.k === 'carbon' ? 0 : 12}px;background:${t.view};box-shadow:0 0 0 1px ${t.sep};overflow:hidden;`}"><div style="${hd}${hdbg}">${cols.map((c, j) => `<span style="${j === 2 ? 'text-align:right' : ''}">${c}${j === 0 && o.k !== 'none' ? ` ${'\u2193'}` : ''}</span>`).join('')}</div>${SONGS.map(row).join('')}</div>`; });

// Tree
def('tree', [
  { n: 'GTK tree', k: 'tri', f: 'GtkTreeExpander, Files sidebar', d: 'Triangles, indented levels.' },
  { n: 'Chevrons', k: 'chev', f: 'Windows TreeView, VS Code' },
  { n: 'Guide lines', k: 'lines', f: 'Ant Tree with showLine, KDE', d: 'Lines show the levels.' },
  { n: 'Folder icons', k: 'folder', f: 'Every file manager', d: 'Folders and files with icons, indented one step per level.' },
  { n: 'Accent selected', k: 'chev', sel: 'acc', f: 'macOS Finder', d: 'Selected row in accent.' },
  { n: 'Tinted selected', k: 'chev', sel: 'tint', f: 'Ant Tree, Arco' },
  { n: 'Check boxes', k: 'check', f: 'Ant Tree checkable', d: 'Pick many branches at once.' },
  { n: 'Plus and minus', k: 'pm', f: 'Classic Windows Explorer' },
  { n: 'Panna notes', k: 'folder', round: 1, f: 'Obsidian, Taara Panna', d: 'Rounded selection, quiet icons.' },
  { n: 'Carbon', k: 'chev', sel: 'bar', f: 'IBM Carbon tree view', d: 'Accent bar on the selected row.' }
], (o, t) => { const N = [['Notes', 0, 1, 'folder'], ['Journal', 1, 1, 'folder'], ['November.md', 2, 0, 'list'], ['Ideas.md', 2, 0, 'list'], ['Budget.csv', 1, 0, 'grid']]; const sel = 2;
  const lead = (open, has) => { if (!has) return `<span style="width:14px"></span>`; if (o.k === 'tri') return ic(open ? 'down' : 'chev', 12, t.ink2, { sw: 2.6, cap: 'round', fill: 0 }); if (o.k === 'pm') return `<span style="display:grid;place-items:center;width:12px;height:12px;box-shadow:inset 0 0 0 1px ${t.ink2};font-size:12px;line-height:1">${open ? '\u2212' : '+'}</span>`; return t.i(open ? 'down' : 'chev', 16, t.ink2); };
  return `<div style="width:200px;text-align:left;font-size:14px">${N.map(([s, d, has, icn], i) => { const on = i === sel; let st = `display:flex;align-items:center;gap:4px;height:36px;padding:0 8px 0 ${6 + d * 16}px;border-radius:${o.round ? 8 : o.sel === 'bar' ? 0 : 8}px;position:relative;`;
    if (on) st += o.sel === 'acc' ? `background:${t.acc};color:${t.onAcc};` : o.sel === 'bar' ? `background:${t.fill};box-shadow:inset 3px 0 0 ${t.acc};` : o.sel === 'tint' ? `background:${t.tint};` : `background:${t.selBg};${t.selBg === t.acc ? `color:${t.onAcc};` : ''}`;
    const line = o.k === 'lines' && d ? `<span style="position:absolute;left:${d * 16 - 4}px;top:0;bottom:0;width:1px;background:${t.sep}"></span>` : '';
    return `<div style="${st}">${line}${lead(has, has)}${o.k === 'check' ? checkHtml({ r: 4, s: 14 }, t, i >= 2 && i <= 3) : ''}${o.k === 'folder' ? t.i(icn, 16, on && (o.sel === 'acc' || (!o.sel && t.selBg === t.acc)) ? t.onAcc : t.ink2) : ''}${s}</div>`; }).join('')}</div>`; });

// Column browser
def('columns', [
  { n: 'macOS Finder', k: 'mac', f: 'Apple column view', d: 'Accent selection, chevrons at the right.' },
  { n: 'Tinted', k: 'tint', f: 'Soft selection' },
  { n: 'GNOME style', k: 'gnome', f: 'Adapted to libadwaita', d: 'Grey selection, rounded rows.' },
  { n: 'With preview', k: 'prev', f: 'macOS Finder preview column', d: 'Last column shows the item.' },
  { n: 'Separate cards', k: 'cards', d: 'Each column is a rounded card.' },
  { n: 'Ink selection', k: 'ink', d: 'Selection in the text colour.' },
  { n: 'Dense', k: 'mac', dense: 1, f: 'KDE Dolphin columns' },
  { n: 'Icons', k: 'mac', icons: 1, f: 'Finder with icons' },
  { n: 'Square', k: 'gnome', sq: 1, f: 'IBM Carbon' },
  { n: 'Breadcrumb on narrow', k: 'narrow', f: 'iOS Files', d: 'One column at a time when narrow.' }
], (o, t) => { const C3 = [['Music', 'Notes', 'Photos'], ['Powfu', 'Lana'], ['Poems', 'Air']];
  if (o.k === 'narrow') return `<div style="width:200px;border-radius:12px;background:${t.view};box-shadow:0 0 0 1px ${t.sep};font-size:14px;text-align:left"><div style="padding:8px 12px;border-bottom:1px solid ${t.sep};color:${t.accT}">\u2039 Music</div>${['Powfu', 'Lana'].map(s => `<div style="display:flex;justify-content:space-between;padding:8px 12px">${s}${t.i('chev', 16, t.ink2)}</div>`).join('')}</div>`;
  const col = (items, ci, last) => `<div style="width:${o.k === 'prev' && last ? 64 : 100}px;padding:4px;${o.k === 'cards' ? `border-radius:12px;background:${t.view};box-shadow:0 0 0 1px ${t.sep};` : last ? '' : `border-right:1px solid ${t.sep};`}">${o.k === 'prev' && last ? H.art('a', 'height:46px;border-radius:8px;margin-top:4px') : items.map((s, i) => { const on = i === 0; let st = `display:flex;align-items:center;gap:4px;min-height:36px;box-sizing:border-box;padding:0 6px;border-radius:${o.sq ? 0 : 8}px;font-size:12px;`; if (on) st += o.k === 'mac' ? `background:${ci === 1 ? t.acc : t.tint};${ci === 1 ? `color:${t.onAcc};` : ''}` : o.k === 'tint' ? `background:${t.tint};` : o.k === 'ink' ? `background:${t.ink};color:${t.view};` : `background:${t.fill};`;
    return `<div style="${st}">${o.icons ? t.i('folder', 11, on && ci === 1 && o.k === 'mac' ? t.onAcc : t.ink2) : ''}<span style="flex:1">${s}</span>${last ? '' : t.i('chev', 16, on && ci === 1 && o.k === 'mac' ? t.onAcc : t.ink2)}</div>`; }).join('')}</div>`;
  return `<div style="display:flex;gap:${o.k === 'cards' ? 6 : 0}px;${o.k === 'cards' ? '' : `border-radius:8px;background:${t.view};box-shadow:0 0 0 1px ${t.sep};`}text-align:left">${C3.map((c, i) => col(c, i, i === 2)).join('')}</div>`; });

// Key-value list
def('descriptions', [
  { n: 'Boxed rows', k: 'rows', f: 'libadwaita AdwActionRow with subtitle', d: 'Label on top, value below.' },
  { n: 'Side by side', k: 'side', f: 'macOS Get Info, iOS', d: 'Label left, value right.' },
  { n: 'Ant Descriptions', k: 'ant', f: 'Ant Design Descriptions bordered', d: 'Grey label cells.' },
  { n: 'Two columns', k: 'two', f: 'Ant Descriptions, Fiori object page' },
  { n: 'Muted labels', k: 'stack', f: 'Material, Taara PhotoInfo' },
  { n: 'Icons', k: 'icons', f: 'Windows file properties, HarmonyOS', d: 'Each label has an icon; the value sits on the right.' },
  { n: 'Dotted leaders', k: 'dots', d: 'Dots join label and value.' },
  { n: 'Chips', k: 'chips', d: 'Values in small chips.' },
  { n: 'Carbon structured list', k: 'carbon', f: 'IBM Carbon' },
  { n: 'Big values', k: 'big', f: 'Dashboards, Statistic', d: 'Value large, label small.' }
], (o, t) => { const D = [['Camera', 'Pixel 8', 'image'], ['Lens', 'f/1.7 \u00b7 6.9 mm', 'eye'], ['Size', '4032 \u00d7 3024', 'grid']];
  if (o.k === 'rows') return rowsHtml({ k: 'boxed', r: 12, h: 42 }, t, D.map(([a, b]) => ({ t: `<span style="font-size:12px;color:${t.ink2}">${a}</span><br>${b}`, end: '' })));
  if (o.k === 'big') return `<div style="display:flex;gap:16px">${[['693', 'Songs'], ['415', 'Albums'], ['41 h', 'Played']].map(([v, l]) => `<div><b style="font-size:24px">${v}</b><div style="font-size:12px;color:${t.ink2}">${l}</div></div>`).join('')}</div>`;
  if (o.k === 'ant' || o.k === 'carbon') return `<div style="width:230px;border-radius:${o.k === 'ant' ? 6 : 0}px;box-shadow:0 0 0 1px ${t.sep};overflow:hidden;font-size:12px;text-align:left">${D.map(([a, b], i) => `<div style="display:grid;grid-template-columns:80px 1fr;${i ? `border-top:1px solid ${t.sep};` : ''}"><span style="padding:8px 8px;${o.k === 'ant' ? `background:${t.fill};` : 'font-weight:700;'}">${a}</span><span style="padding:8px 8px;${o.k === 'ant' ? `box-shadow:inset 1px 0 0 ${t.sep};` : ''}">${b}</span></div>`).join('')}</div>`;
  if (o.k === 'two') return `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px 14px;font-size:12px;text-align:left;width:230px">${D.concat([['ISO', '800', 'info']]).map(([a, b]) => `<div><div style="color:${t.ink2}">${a}</div><b>${b}</b></div>`).join('')}</div>`;
  return `<div style="width:230px;font-size:14px;text-align:left">${D.map(([a, b, n]) => { if (o.k === 'side') return `<div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid ${t.sep}"><span style="color:${t.ink2}">${a}</span>${b}</div>`;
    if (o.k === 'dots') return `<div style="display:flex;gap:4px;padding:4px 0"><span>${a}</span><span style="flex:1;border-bottom:1.5px dotted ${t.sep};margin-bottom:4px"></span><b>${b}</b></div>`;
    if (o.k === 'icons') return `<div style="display:flex;gap:8px;align-items:center;padding:4px 0">${t.i(n, 16, t.ink2)}<span style="flex:1">${a}</span><b>${b}</b></div>`;
    if (o.k === 'chips') return `<div style="display:flex;gap:8px;align-items:center;padding:4px 0"><span style="width:60px;color:${t.ink2}">${a}</span>${chipHtml({ k: 'neutral', r: 999, h: 24 }, t, b)}</div>`;
    return `<div style="padding:4px 0"><div style="font-size:12px;color:${t.ink2}">${a}</div>${b}</div>`; }).join('')}</div>`; });

// Timeline list
def('timeline', [
  { n: 'Dots and line', k: 'dot', f: 'Ant Design Timeline' },
  { n: 'Icons in circles', k: 'icon', f: 'GitHub activity, HarmonyOS', d: 'Each event has its icon in a circle on the line.' },
  { n: 'Time on the left', k: 'left', f: 'Ant alternate, calendars', d: 'Times in a column at the left.' },
  { n: 'Cards', k: 'card', f: 'Material, social feeds', d: 'Each event in a card.' },
  { n: 'Accent latest', k: 'dot', acc: 1, d: 'Newest event in accent, rest grey.' },
  { n: 'Grouped by day', k: 'group', f: 'GNOME Calendar agenda, banking apps', d: 'Day headers, no line.' },
  { n: 'Hollow dots', k: 'hollow', f: 'Arco Timeline' },
  { n: 'Square markers', k: 'sq', f: 'IBM Carbon' },
  { n: 'Coloured by type', k: 'color', f: 'Ant coloured timeline', d: 'Green for done, red for problems.' },
  { n: 'Compact', k: 'dot', dense: 1, d: 'Tighter rows.' }
], (o, t) => { const E = [['Imported March statement', '2:14 PM', 'upload', '#26a269'], ['12 payments sorted', '2:15 PM', 'list', t.acc], ['Budget over by \u20b91,200', 'Yesterday', 'warn', t.redBg]];
  if (o.k === 'group') return `<div style="width:220px;text-align:left;font-size:14px"><div style="font-size:12px;font-weight:700;color:${t.ink2}">Today</div>${E.slice(0, 2).map(([s, tm]) => `<div style="display:flex;justify-content:space-between;padding:4px 0">${s}<span style="color:${t.ink2};font-size:12px">${tm}</span></div>`).join('')}<div style="font-size:12px;font-weight:700;color:${t.ink2};margin-top:8px">Yesterday</div><div style="padding:4px 0">${E[2][0]}</div></div>`;
  return `<div style="width:230px;text-align:left;font-size:14px">${E.map(([s, tm, n, c], i) => { const mc = o.k === 'color' ? c : o.acc ? (i === 0 ? t.acc : C.rgba(t.ink, 0.3)) : t.acc;
    const mark = o.k === 'icon' ? `<span style="width:22px;height:22px;border-radius:50%;background:${t.tint};display:grid;place-items:center;flex:none">${t.i(n, 16, t.accT)}</span>` : o.k === 'hollow' ? `<span style="width:10px;height:10px;border-radius:50%;box-shadow:inset 0 0 0 2px ${mc};flex:none;margin:4px 8px"></span>` : o.k === 'sq' ? `<span style="width:8px;height:8px;background:${mc};flex:none;margin:4px 8px"></span>` : `<span style="width:10px;height:10px;border-radius:50%;background:${mc};flex:none;margin:4px 8px"></span>`;
    const w = o.k === 'icon' ? 22 : 22; const content = `<div style="padding-bottom:${o.dense ? 4 : 10}px;flex:1">${o.k === 'card' ? `<div style="padding:8px 8px;border-radius:8px;background:${t.view};box-shadow:0 0 0 1px ${t.sep}">${s}<div style="font-size:12px;color:${t.ink2}">${tm}</div></div>` : `${s}${o.k === 'left' ? '' : `<div style="font-size:12px;color:${t.ink2}">${tm}</div>`}`}</div>`;
    return `<div style="display:flex;gap:8px">${o.k === 'left' ? `<span style="width:58px;font-size:12px;color:${t.ink2};text-align:right;padding-top:2px">${tm}</span>` : ''}<div style="display:flex;flex-direction:column;align-items:center;width:${w}px">${mark}${i < 2 ? `<span style="flex:1;width:2px;background:${t.sep}"></span>` : ''}</div>${content}</div>`; }).join('')}</div>`; });

// Swipe actions
def('swipe', [
  { n: 'iOS', k: 'ios', f: 'Apple swipe actions', d: 'Coloured squares slide in from the right.' },
  { n: 'Material', k: 'm3', f: 'Gmail, Android', d: 'Full-width colour with an icon.' },
  { n: 'Windows', k: 'win', f: 'Windows SwipeControl' },
  { n: 'Rounded actions', k: 'round', f: 'HarmonyOS, One UI', d: 'Round buttons beside the row.' },
  { n: 'Both sides', k: 'both', f: 'Mail apps', d: 'Left swipe and right swipe do different things.' },
  { n: 'Icon only', k: 'icon', d: 'Small icons, no labels.' },
  { n: 'Tinted', k: 'tint', d: 'Soft colours instead of strong ones.' },
  { n: 'Undo after', k: 'undo', f: 'GNOME, Gmail', d: 'Swipe deletes; a toast offers Undo.' },
  { n: 'Menu instead', k: 'menu', f: 'GNOME desktop apps', d: 'Menu first. Swipes are shortcuts for items in the row menu.' },
  { n: 'Long press', k: 'press', f: 'HarmonyOS, Android', d: 'Press and hold shows actions.' }
], (o, t) => { const row = (shift, extra) => `<div style="position:relative;width:230px;height:46px;border-radius:${o.k === 'round' ? 14 : 0}px;overflow:hidden">${extra || ''}<div style="position:absolute;top:0;bottom:0;left:${shift}px;width:230px;display:flex;align-items:center;gap:8px;padding:0 12px;background:${t.view};${o.k === 'round' ? 'border-radius:16px;' : ''}box-shadow:0 0 0 1px ${t.sep};font-size:14px">${H.art('a', 'width:30px;height:30px;border-radius:8px;flex:none')}Rule Breakers</div></div>`;
  const act = (c, n, l, w) => `<span style="display:flex;flex-direction:column;align-items:center;justify-content:center;width:${w || 56}px;height:100%;background:${o.k === 'tint' ? C.rgba(c, 0.2) : c};color:${o.k === 'tint' ? C.fixText(c, t.view, 4.5) : '#fff'};font-size:12px;font-weight:700">${ic(n, 16, o.k === 'tint' ? C.fixText(c, t.view, 4.5) : '#fff', { sw: 1.8, cap: 'round' })}${o.k === 'icon' ? '' : l}</span>`;
  const right = (...a) => `<div style="position:absolute;right:0;top:0;bottom:0;display:flex">${a.join('')}</div>`;
  if (o.k === 'menu') return `<div style="display:flex;flex-direction:column;gap:8px;align-items:flex-end;width:230px">${row(0).replace('Rule Breakers</div>', `Rule Breakers<span style="margin-left:auto" aria-label="More">${iconBtn({ k: 'flat', r: 999, s: 34 }, t, 'more')}</span></div>`)}${menuHtml(opt('menu'), t, 200)}</div>`;
  if (o.k === 'press') return `<div style="position:relative">${row(0)}<span style="position:absolute;left:100px;top:14px;width:22px;height:22px;border-radius:50%;background:${C.rgba(t.acc, 0.35)};box-shadow:0 0 0 8px ${C.rgba(t.acc, 0.15)}"></span></div>`;
  if (o.k === 'undo') return `<div style="display:flex;flex-direction:column;gap:8px;align-items:center">${row(-80, right(act(t.redBg, 'trash', 'Delete', 80)))}${toastHtml(opt('toast'), t, 'Removed', 'Undo')}</div>`;
  if (o.k === 'm3') return row(-120, `<div style="position:absolute;inset:0;background:${t.redBg};display:flex;align-items:center;justify-content:flex-end;padding-right:16px">${ic('trash', 20, '#fff', { sw: 1.8, cap: 'round' })}</div>`);
  if (o.k === 'both') return row(70, `<div style="position:absolute;left:0;top:0;bottom:0;display:flex">${act('#26a269', 'check', 'Done', 70)}</div>`);
  if (o.k === 'round') return row(-96, right(`<span style="display:flex;gap:8px;align-items:center;padding:0 8px">${['#1c71d8', '#e01b24'].map((c, i) => `<span style="width:36px;height:36px;border-radius:50%;background:${c};display:grid;place-items:center">${ic(i ? 'trash' : 'heart', 16, '#fff', { sw: 1.8, cap: 'round' })}</span>`).join('')}</span>`));
  return row(-112, right(act('#c88800', 'heart', 'Like'), act(t.redBg, 'trash', 'Delete'))); });
}
