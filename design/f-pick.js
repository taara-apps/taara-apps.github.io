{
const R = H.r;
EL.fontpick = null; delete EL.fontpick;
// Date picker: month grid, today and selected
const month = (o, t) => { const days = []; const first = 0; /* Nov 2026 starts Sunday */ for (let i = 0; i < first; i++) days.push(''); for (let d = 1; d <= 30; d++) days.push(d);
  const head = (o.mon ? ['M', 'T', 'W', 'T', 'F', 'S', 'S'] : ['S', 'M', 'T', 'W', 'T', 'F', 'S']);
  const cell = d => { if (!d) return '<span></span>'; const sel = d === 13, today = d === 28, inr = o.range && d > 13 && d < 18, end = o.range && d === 18;
    let st = `display:grid;place-items:center;height:34px;font-size:14px;border-radius:${R(o.cr ?? 999)};`;
    if (sel || end) st += `background:${o.sk === 'tint' ? t.tint : t.acc};color:${o.sk === 'tint' ? t.accT : t.onAcc};font-weight:700;`; else if (inr) st += `background:${t.tint};border-radius:0;`;
    if (today && !sel) st += o.today === 'ring' ? `box-shadow:inset 0 0 0 1.5px ${t.acc};` : o.today === 'dot' ? '' : `color:${t.accT};font-weight:800;`;
    const dot = today && o.today === 'dot' ? `<span style="position:absolute;bottom:1px;width:4px;height:4px;border-radius:50%;background:${t.acc}"></span>` : '';
    return `<span style="position:relative;${st}">${d}${dot}</span>`; };
  const nav = o.hd === 'center' ? `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">${iconBtn({ k: 'flat', r: 999, s: 34 }, t, 'back')}<b style="font-size:14px">November 2026</b>${iconBtn({ k: 'flat', r: 999, s: 34 }, t, 'chev')}</div>` : `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b style="font-size:14px;${o.hd === 'accent' ? `color:${t.accT}` : ''}">November 2026 ${t.i('down', 12, t.ink2).replace('style="', 'style="display:inline-block;vertical-align:-2px;')}</b><span style="display:flex;gap:8px">${t.i('up', 16, t.ink2)}${t.i('down', 16, t.ink2)}</span></div>`;
  const reorder = o.mon ? days.slice(1).concat(['']) : days;
  return `${nav}<div style="display:grid;grid-template-columns:repeat(7,34px);gap:2px;font-size:12px;color:${t.ink2};text-align:center;margin-bottom:2px">${head.map(h => `<span>${h}</span>`).join('')}</div><div style="display:grid;grid-template-columns:repeat(7,34px);gap:2px 2px">${reorder.slice(0, 35).map(cell).join('')}</div>`; };
const card = (o, t, inner, w) => `<div style="width:${w || 196}px;padding:12px;border-radius:${R(o.r ?? 12)};background:${o.bg === 'none' ? 'transparent' : t.view};box-shadow:${o.bg === 'none' ? 'none' : t.sh(2) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(2)};text-align:left">${inner}</div>`;
def('date', [
  { n: 'GNOME calendar', r: 12, cr: 999, today: 'bold', hd: 'center', f: 'GtkCalendar in a popover' },
  { n: 'Apple', r: 14, cr: 999, today: 'bold', sk: 'acc', hd: 'accent', mon: 0, f: 'iOS and macOS date picker' },
  { n: 'Fluent', r: 8, cr: 999, today: 'ring', hd: 'left', f: 'Windows CalendarView', d: 'Today has a ring.' },
  { n: 'Material', r: 28, cr: 999, today: 'ring', hd: 'left', f: 'Material 3 date picker' },
  { n: 'Ant', r: 8, cr: 4, today: 'ring', hd: 'center', f: 'Ant Design DatePicker', d: 'Square-ish day cells.' },
  { n: 'HarmonyOS', r: 20, cr: 999, today: 'dot', sk: 'acc', hd: 'center', f: 'HarmonyOS CalendarPicker' },
  { n: 'Range', r: 12, cr: 999, range: 1, today: 'bold', hd: 'center', f: 'Arco, TDesign range pickers', d: 'Start and end joined by a band.' },
  { n: 'Tinted selection', r: 12, cr: 8, sk: 'tint', today: 'dot', hd: 'center', d: 'Soft selected day.' },
  { n: 'Monday first', r: 12, cr: 999, mon: 1, today: 'ring', hd: 'center', f: 'Europe and India defaults, Carbon' },
  { n: 'Inline, no card', r: 0, cr: 999, bg: 'none', today: 'bold', hd: 'center', f: 'GNOME Calendar sidebar' }
], (o, t) => card(o, t, month(o, t), 276));

// Time picker
def('time', [
  { n: 'Spin fields', k: 'spin', r: 8, f: 'GNOME Clocks, GTK spin buttons', d: 'Hours and minutes with arrows.' },
  { n: 'Wheels', k: 'wheel', r: 14, f: 'iOS, HarmonyOS TimePicker' },
  { n: 'Clock dial', k: 'dial', r: 28, f: 'Material 3 time picker' },
  { n: 'Fluent columns', k: 'cols', r: 8, f: 'Windows TimePicker' },
  { n: 'Ant panel', k: 'list', r: 8, f: 'Ant Design TimePicker', d: 'Scrolling columns of numbers.' },
  { n: 'Typed field', k: 'field', r: 8, f: 'macOS, web forms', d: 'Type the time; arrows nudge it.' },
  { n: 'Chips', k: 'chips', r: 999, f: 'Booking apps', d: 'Common times as chips.' },
  { n: 'Slider', k: 'slider', r: 12, d: 'Drag along the day.' },
  { n: 'Big digits', k: 'big', r: 16, f: 'GNOME Clocks alarm', d: 'Large numbers with plus and minus.' },
  { n: 'Square', k: 'field', r: 0, f: 'IBM Carbon' }
], (o, t) => { const r = R(o.r);
  if (o.k === 'spin' || o.k === 'big') return `<div style="display:flex;gap:8px;align-items:center;font-variant-numeric:tabular-nums">${['07', '30'].map((v, i) => `${i ? `<b style="font-size:${o.k === 'big' ? 34 : 22}px">:</b>` : ''}<div style="display:flex;flex-direction:column;align-items:center;gap:2px">${iconBtn({ k: 'flat', r: 8, s: 26 }, t, 'up')}<span style="display:grid;place-items:center;width:${o.k === 'big' ? 64 : 48}px;height:${o.k === 'big' ? 54 : 38}px;border-radius:${r};background:${t.fill};font-size:${o.k === 'big' ? 34 : 22}px;font-weight:700">${v}</span>${iconBtn({ k: 'flat', r: 8, s: 26 }, t, 'down')}</div>`).join('')}</div>`;
  if (o.k === 'wheel' || o.k === 'cols' || o.k === 'list') { const cols = [['6', '7', '8'], ['29', '30', '31'], ['AM', 'PM', '']];
    return `<div style="position:relative;display:flex;gap:4px;padding:8px 12px;border-radius:${r};background:${t.view};box-shadow:${t.sh(2) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(2)};font-size:16px;font-variant-numeric:tabular-nums">${o.k === 'wheel' ? `<span style="position:absolute;left:6px;right:6px;top:36px;height:30px;border-radius:8px;background:${t.hover}"></span>` : ''}${cols.map(c => `<div style="width:46px;text-align:center;line-height:30px;position:relative">${c.map((v, i) => `<div style="${i === 1 ? `font-weight:700;${o.k !== 'wheel' ? `background:${o.k === 'cols' ? t.acc : t.tint};color:${o.k === 'cols' ? t.onAcc : t.accT};border-radius:8px;` : ''}` : `color:${t.ink2};opacity:.7`}">${v || '&nbsp;'}</div>`).join('')}</div>`).join('')}</div>`; }
  if (o.k === 'dial') return `<div style="width:150px;height:150px;border-radius:50%;background:${t.fill};position:relative">${Array.from({ length: 12 }, (_, i) => { const a = (i * 30 - 60) * Math.PI / 180, x = 75 + 58 * Math.cos(a), y = 75 + 58 * Math.sin(a); return `<span style="position:absolute;left:${x - 12}px;top:${y - 12}px;width:24px;height:24px;display:grid;place-items:center;font-size:12px;border-radius:50%;${i === 6 ? `background:${t.acc};color:${t.onAcc};font-weight:700` : ''}">${i + 1}</span>`; }).join('')}<span style="position:absolute;left:74px;top:75px;width:2px;height:58px;background:${t.acc};transform-origin:top;transform:rotate(-30deg)"></span><span style="position:absolute;left:71px;top:71px;width:8px;height:8px;border-radius:50%;background:${t.acc}"></span></div>`;
  if (o.k === 'chips') return `<div style="display:flex;gap:8px;flex-wrap:wrap;max-width:210px;justify-content:center">${['7:00', '7:30', '8:00', '8:30', '9:00'].map((s, i) => chipHtml({ k: 'acc', r: 999, h: 30 }, t, s, i === 1)).join('')}</div>`;
  if (o.k === 'slider') return `<div style="width:200px"><div style="font-size:22px;font-weight:700;margin-bottom:12px">7:30 AM</div>${sliderHtml({ th: 6, ks: 22 }, t, 0.31, 200)}<div style="display:flex;justify-content:space-between;font-size:12px;color:${t.ink2};margin-top:8px"><span>12 AM</span><span>12 PM</span><span>12 AM</span></div></div>`;
  return fieldHtml({ k: o.r ? 'outline' : 'fill', r: o.r, h: 36 }, t, `<span style="flex:1;font-variant-numeric:tabular-nums;font-size:16px">07:<span style="background:${t.tint};border-radius:4px;padding:0 2px">30</span> AM</span>${t.i('clock', 16, t.ink2)}`, 1);
});

// Colour picker
const SW = ['#e01b24', '#ff7800', '#f5c211', '#33d17a', '#3584e4', '#9141ac', '#986a44', '#241f31'];
const SWN = ['Red', 'Orange', 'Yellow', 'Green', 'Blue', 'Purple', 'Brown', 'Ink'];
def('color', [
  { n: 'Swatch button', k: 'btn', r: 8, f: 'GTK ColorDialogButton', d: 'A button showing the colour; opens a dialog.' },
  { n: 'Palette circles', k: 'circles', f: 'GNOME Calendar, Apple Notes, HarmonyOS' },
  { n: 'Colour well', k: 'well', r: 6, f: 'macOS colour well' },
  { n: 'Fluent spectrum', k: 'spectrum', r: 8, f: 'Windows ColorPicker', d: 'Square spectrum with a hue slider.' },
  { n: 'Ant panel', k: 'ant', r: 8, f: 'Ant Design ColorPicker', d: 'Spectrum, sliders and hex field.' },
  { n: 'Rounded squares', k: 'squares', r: 8, f: 'Material, Google Keep' },
  { n: 'Wheel', k: 'wheel', f: 'Classic colour wheel, KDE' },
  { n: 'Swatches and custom', k: 'circles', more: 1, f: 'One UI, TDesign', d: 'Presets plus a custom button.' },
  { n: 'Hex field', k: 'hex', r: 8, f: 'Design tools', d: 'Swatch and a hex code field.' },
  { n: 'Ring on chosen', k: 'circles', ring: 1, f: 'GNOME accent colour setting', d: 'Chosen colour gets a ring.' }
], (o, t) => { const ring = c => `box-shadow:0 0 0 2px ${t.win},0 0 0 4px ${c};`;
  if (o.k === 'btn') return `<span style="display:inline-flex;align-items:center;gap:12px;height:34px;padding:0 12px;border-radius:${R(o.r)};background:${t.fill};font-size:14px;font-weight:600"><span style="width:20px;height:20px;border-radius:8px;background:#3584e4;box-shadow:inset 0 0 0 1px #0002"></span>Calendar colour</span>`;
  if (o.k === 'circles' || o.k === 'squares') return `<div style="display:grid;grid-template-columns:repeat(4,28px);gap:12px">${SW.slice(0, o.more ? 7 : 8).map((c, i) => `<span role="radio" aria-label="${SWN[i]}" title="${SWN[i]}" style="width:28px;height:28px;border-radius:${o.k === 'squares' ? R(o.r) : '50%'};background:${c};display:grid;place-items:center;${i === 4 && o.ring ? ring(c) : ''}">${i === 4 && !o.ring ? ic('check', 16, '#fff', { sw: 1.8, cap: 'round' }) : ''}</span>`).join('')}${o.more ? `<span style="width:28px;height:28px;border-radius:50%;background:conic-gradient(red,yellow,lime,cyan,blue,magenta,red);display:grid;place-items:center">${ic('plus', 16, '#fff', { sw: 1.8, cap: 'round' })}</span>` : ''}</div>`;
  if (o.k === 'well') return `<span style="display:inline-block;padding:4px;border-radius:${R(o.r)};background:${t.view};box-shadow:0 0 0 1px ${t.sep},0 1px 2px rgba(0,0,0,.1)"><span style="display:block;width:48px;height:24px;border-radius:4px;background:#3584e4"></span></span>`;
  if (o.k === 'wheel') return `<div style="width:110px;height:110px;border-radius:50%;background:radial-gradient(circle,#fff,transparent 70%),conic-gradient(red,yellow,lime,cyan,blue,magenta,red);position:relative"><span style="position:absolute;left:70px;top:58px;width:14px;height:14px;border-radius:50%;box-shadow:0 0 0 2px #fff,0 0 0 3px #0005"></span></div>`;
  if (o.k === 'hex') return `<div style="display:flex;gap:8px;align-items:center"><span style="width:34px;height:34px;border-radius:${R(o.r)};background:#3584e4"></span>${fieldHtml({ k: 'outline', r: o.r, h: 34 }, t, `<span style="font-family:'JetBrains Mono',monospace">#3584E4</span>`).replace('width:210px', 'width:120px')}</div>`;
  const spec = `<div style="width:170px;height:96px;border-radius:${R(o.r)};background:linear-gradient(transparent,#000),linear-gradient(90deg,#fff,#3584e4);position:relative"><span style="position:absolute;left:120px;top:20px;width:14px;height:14px;border-radius:50%;box-shadow:0 0 0 2px #fff,0 0 0 3px #0005"></span></div><div style="width:170px;height:10px;border-radius:8px;margin-top:8px;background:linear-gradient(90deg,red,yellow,lime,cyan,blue,magenta,red)"></div>`;
  return o.k === 'ant' ? `<div style="padding:8px;border-radius:${R(o.r)};background:${t.view};box-shadow:${t.sh(2) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(2)}">${spec}<div style="display:flex;gap:8px;margin-top:8px;font-size:12px"><span style="padding:4px 8px;border-radius:4px;box-shadow:inset 0 0 0 1px ${t.sep}">HEX</span><span style="flex:1;padding:4px 8px;border-radius:4px;box-shadow:inset 0 0 0 1px ${t.sep}">3584E4</span></div></div>` : `<div>${spec}</div>`; });

// Emoji picker
const EM = ['\u{1F600}', '\u{1F602}', '\u{1F60D}', '\u{1F914}', '\u{1F44D}', '\u{1F64F}', '\u{1F389}', '\u{2764}\u{FE0F}', '\u{1F3B5}', '\u{2B50}', '\u{1F319}', '\u{1F525}', '\u{1F308}', '\u{1F4F8}', '\u{1F3B6}', '\u{2600}\u{FE0F}'];
def('emoji', [
  { n: 'GTK popover', k: 'grid', r: 12, tabs: 'bottom', f: 'GtkEmojiChooser', d: 'Categories along the bottom.' },
  { n: 'Apple', k: 'grid', r: 12, tabs: 'bottom', search: 1, f: 'macOS character viewer (small)' },
  { n: 'Windows', k: 'grid', r: 8, tabs: 'top', search: 1, f: 'Windows emoji panel (Win + .)' },
  { n: 'Recent row', k: 'grid', r: 12, recent: 1, f: 'HarmonyOS, Telegram', d: 'Recently used on top.' },
  { n: 'Large', k: 'grid', r: 16, big: 1, f: 'Touch keyboards' },
  { n: 'Search first', k: 'grid', r: 12, search: 1, f: 'Slack, Discord' },
  { n: 'Reactions bar', k: 'bar', r: 999, f: 'Messages, Teams', d: 'A small row of quick picks.' },
  { n: 'Square', k: 'grid', r: 0, tabs: 'top', f: 'IBM Carbon style' },
  { n: 'Tinted hover', k: 'grid', r: 12, hover: 1, d: 'Hovered emoji gets a soft tint.' },
  { n: 'Compact', k: 'grid', r: 8, small: 1, d: 'Smaller emoji, more per row.' }
], (o, t) => { if (o.k === 'bar') return `<div style="display:flex;gap:4px;padding:8px 12px;border-radius:999px;background:${t.view};box-shadow:${t.sh(2) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(2)};font-size:22px">${EM.slice(0, 6).join('')}<span style="display:grid;place-items:center;width:28px">${t.i('plus', 20, t.ink2)}</span></div>`;
  const s = o.big ? 28 : o.small ? 16 : 20, n = o.big ? 8 : o.small ? 16 : 12; const tabs = `<div style="display:flex;justify-content:space-around;padding:4px;${o.tabs === 'bottom' ? `border-top:1px solid ${t.sep}` : `border-bottom:1px solid ${t.sep}`}">${['clock', 'user', 'heart', 'music', 'star'].map((x, i) => `<span style="display:grid;place-items:center;width:30px;height:28px;border-radius:999px;${i === 1 ? `background:${t.acc}` : ''}">${t.i(x, 16, i === 1 ? t.onAcc : t.ink2)}</span>`).join('')}</div>`;
  return `<div style="width:210px;border-radius:${R(o.r)};background:${t.view};box-shadow:${t.sh(2) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(2)};overflow:hidden">${o.search ? `<div style="padding:8px">${fieldHtml(opt('search'), t, `${t.i('search', 16, t.ink2)}<span style="color:${t.ink2};font-size:14px">Search emoji</span>`).replace('width:210px', 'width:100%')}</div>` : ''}${o.tabs === 'top' ? tabs : ''}${o.recent ? `<div style="font-size:12px;color:${t.ink2};padding:4px 8px 0">Recent</div>` : ''}<div style="display:grid;grid-template-columns:repeat(${Math.min(n, 8)},1fr);gap:2px;padding:8px;font-size:${s}px;text-align:center">${EM.slice(0, Math.min(n, 8) * 2).map((e, i) => `<span style="border-radius:8px;${o.hover && i === 2 ? `background:${t.hover}` : ''}">${e}</span>`).join('')}</div>${o.tabs === 'bottom' ? tabs : ''}</div>`; });

// Wheel picker
def('wheel', [
  { n: 'iOS wheel', k: 'band', r: 8, f: 'Apple UIPickerView', d: 'Grey band marks the chosen row.' },
  { n: 'HarmonyOS', k: 'lines', f: 'HarmonyOS TextPicker', d: 'Lines above and below the chosen row.' },
  { n: 'Accent text', k: 'acc', f: 'One UI', d: 'Chosen value in accent and larger.' },
  { n: 'Tinted band', k: 'tint', r: 10, d: 'Accent-tinted band.' },
  { n: 'Fluent', k: 'fluent', r: 4, f: 'Windows DatePicker flyout', d: 'Accent band with white text.' },
  { n: '3D curve', k: 'curve', r: 8, f: 'Classic iOS', d: 'Rows shrink toward the edges.' },
  { n: 'Flat list', k: 'list', r: 8, f: 'Ant Design columns', d: 'Plain list with a highlight.' },
  { n: 'Ink band', k: 'ink', r: 8, d: 'Text-colour outline band.' },
  { n: 'Large', k: 'band', r: 12, big: 1, f: 'Touch screens' },
  { n: 'Fade edges', k: 'fade', r: 8, d: 'Rows fade out at top and bottom.' }
], (o, t) => { const rows = ['Jazz', 'Lofi', 'Rock', 'Hindi', 'Folk']; const lh = o.big ? 34 : 28;
  const band = { band: `background:${t.hover};border-radius:${R(o.r)};`, tint: `background:${t.tint};border-radius:${R(o.r)};`, fluent: `background:${t.acc};border-radius:${R(o.r)};`, lines: `border-top:1px solid ${t.sep};border-bottom:1px solid ${t.sep};`, ink: `box-shadow:inset 0 0 0 1.5px ${t.ink};border-radius:${R(o.r)};`, list: `background:${t.selBg};border-radius:${R(o.r)};`, curve: `background:${t.hover};border-radius:${R(o.r)};`, acc: '', fade: `background:${t.hover};border-radius:${R(o.r)};` }[o.k];
  return `<div style="position:relative;width:160px;${o.k === 'fade' ? `-webkit-mask:linear-gradient(transparent,#000 30%,#000 70%,transparent);mask:linear-gradient(transparent,#000 30%,#000 70%,transparent);` : ''}"><span style="position:absolute;left:0;right:0;top:${lh * 2}px;height:${lh}px;${band}"></span>${rows.map((s, i) => { const d = Math.abs(i - 2); return `<div style="position:relative;height:${lh}px;line-height:${lh}px;text-align:center;font-size:${(o.big ? 20 : 16) - (o.k === 'curve' ? d * 2 : 0)}px;${i === 2 ? `font-weight:700;${o.k === 'fluent' ? `color:${t.onAcc};` : o.k === 'acc' ? `color:${t.accT};font-size:${o.big ? 22 : 19}px;` : ''}` : `color:${t.ink2};opacity:${1 - d * 0.25}`}">${s}</div>`; }).join('')}</div>`; });
}
