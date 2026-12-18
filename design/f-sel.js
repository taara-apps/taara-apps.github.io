{
const R = H.r;
EL.fab && (EL.fab.note = 'libadwaita has no floating button; GNOME puts main actions in the header bar. Pick None to follow that.');
const lab = (t, s) => `<span style="font-size:14px;color:${t.ink}">${s}</span>`;
const row = (...a) => `<div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap;justify-content:center">${a.join('')}</div>`;
const col = (...a) => `<div style="display:flex;flex-direction:column;gap:12px;align-items:flex-start">${a.join('')}</div>`;

// Check box
window.checkHtml = (o, t, on) => { const s = o.s || 20; const r = o.r ?? 6; let bg = 'transparent', bd = `inset 0 0 0 ${o.bw || 2}px ${t.edge}`, mark = t.onAcc;
  if (on) { if (o.k === 'ink') { bg = t.ink; bd = 'none'; mark = t.view; } else if (o.k === 'tint') { bg = t.tint; bd = 'none'; mark = t.accT; } else if (o.k === 'outline') { bg = 'transparent'; bd = `inset 0 0 0 2px ${t.acc}`; mark = t.accT; } else if (o.k === 'bare') { bg = 'transparent'; bd = 'none'; mark = t.accT; } else { bg = t.acc; bd = 'none'; } }
  else if (o.k === 'bare') bd = 'none';
  return `<span style="display:inline-grid;place-items:center;width:${s}px;height:${s}px;border-radius:${R(r)};background:${bg};box-shadow:${bd};flex:none">${on ? ic('check', Math.round(s * 0.78), mark, { sw: o.k === 'bare' ? 2.6 : 2.6, cap: 'round' }) : ''}</span>`; };
def('check', [
  { n: 'Adwaita', k: 'fill', r: 6, s: 20, f: 'libadwaita' },
  { n: 'Circle', k: 'fill', r: 999, s: 22, f: 'Apple iOS lists, HarmonyOS', d: 'Round check boxes.' },
  { n: 'Square', k: 'fill', r: 2, s: 18, f: 'Material 3, IBM Carbon' },
  { n: 'Fluent', k: 'fill', r: 4, s: 20, bw: 1, f: 'Windows 11' },
  { n: 'Small', k: 'fill', r: 4, s: 16, f: 'Ant Design, macOS' },
  { n: 'Large', k: 'fill', r: 8, s: 26, f: 'Touch-friendly, One UI' },
  { n: 'Outline check', k: 'outline', r: 6, s: 20, d: 'Box stays empty, check in accent.' },
  { n: 'Tinted', k: 'tint', r: 6, s: 22, f: 'HarmonyOS', d: 'Soft accent box.' },
  { n: 'Ink', k: 'ink', r: 5, s: 20, d: 'Checked boxes in the text colour.' },
  { n: 'Check only', k: 'bare', r: 0, s: 20, f: 'Apple menus and lists', d: 'Just a check mark when on.' }
], (o, t) => col(`<div style="display:flex;gap:12px;align-items:center">${checkHtml(o, t, 1)}${lab(t, 'Show lyrics')}</div>`, `<div style="display:flex;gap:12px;align-items:center">${checkHtml(o, t, 0)}${lab(t, 'Show album art')}</div>`));

// Radio
window.radioHtml = (o, t, on) => { const s = o.s || 20; let inner = '';
  let st = `width:${s}px;height:${s}px;border-radius:${R(o.r ?? 999)};flex:none;display:inline-grid;place-items:center;box-shadow:inset 0 0 0 2px ${t.edge};`;
  if (on) { if (o.k === 'ring') st += `box-shadow:inset 0 0 0 ${Math.round(s * 0.3)}px ${t.acc};background:#fff;`;
    else if (o.k === 'dot') { st += `box-shadow:inset 0 0 0 2px ${t.acc};`; inner = `<span style="width:${s * 0.5}px;height:${s * 0.5}px;border-radius:${R(o.r ?? 999)};background:${t.acc}"></span>`; }
    else if (o.k === 'check') { st += `background:${t.acc};box-shadow:none;`; inner = ic('check', s * 0.75, t.onAcc, { sw: 2.8, cap: 'round' }); }
    else if (o.k === 'ink') { st += `box-shadow:inset 0 0 0 2px ${t.ink};`; inner = `<span style="width:${s * 0.5}px;height:${s * 0.5}px;border-radius:50%;background:${t.ink}"></span>`; }
    else if (o.k === 'tint') { st += `background:${t.tint};box-shadow:none;`; inner = `<span style="width:${s * 0.45}px;height:${s * 0.45}px;border-radius:50%;background:${t.acc}"></span>`; }
    else { st += `background:${t.acc};box-shadow:none;`; inner = `<span style="width:${s * 0.38}px;height:${s * 0.38}px;border-radius:50%;background:${t.onAcc}"></span>`; } }
  return `<span style="${st}">${inner}</span>`; };
def('radio', [
  { n: 'Adwaita', k: 'fill', s: 20, f: 'libadwaita', d: 'Ink circle with an on_accent dot.' },
  { n: 'Ring and dot', k: 'dot', s: 20, f: 'Material 3, Ant Design' },
  { n: 'Thick ring', k: 'ring', s: 20, f: 'Windows 11, IBM Carbon' },
  { n: 'Check circle', k: 'check', s: 22, f: 'iOS, HarmonyOS lists' },
  { n: 'Small', k: 'fill', s: 16, f: 'macOS' },
  { n: 'Large', k: 'dot', s: 26, f: 'Touch-friendly' },
  { n: 'Tinted', k: 'tint', s: 22, d: 'Soft circle, accent dot.' },
  { n: 'Ink', k: 'ink', s: 20, d: 'Text colour, no accent.' },
  { n: 'Rounded square', k: 'dot', s: 20, r: 6, d: 'Square shape to match square check boxes.' },
  { n: 'Fill and dot', k: 'fill', s: 24, f: 'One UI' }
], (o, t) => col(...['Album', 'Artist', 'Year'].map((s, i) => `<div style="display:flex;gap:12px;align-items:center">${radioHtml(o, t, i === 0)}${lab(t, s)}</div>`)));

// Switch
window.switchHtml = (o, t, on) => { const w = o.w || 46, h = o.h || 26, p = o.p ?? 3; const th = o.th || h - p * 2; let bg = on ? t.acc : t.fill, knob = on ? t.onAcc : '#ffffff', bd = '', kb = '0 1px 3px rgba(0,0,0,.3)', inner = '';
  if (o.k === 'ink' && on) bg = t.ink; if (o.k === 'ink' && on) knob = t.view;
  if (o.k === 'outline') { bg = on ? t.acc : 'transparent'; if (!on) { bd = `box-shadow:inset 0 0 0 2px ${C.rgba(t.ink, 0.45)};`; knob = C.rgba(t.ink, 0.55); kb = 'none'; } }
  if (o.k === 'm3') { bg = on ? t.acc : t.fill; bd = on ? '' : `box-shadow:inset 0 0 0 2px ${C.rgba(t.ink, 0.45)};`; knob = on ? t.onAcc : C.rgba(t.ink, 0.55); kb = 'none'; inner = on ? ic('check', th * 0.7, t.acc, { sw: 3, cap: 'round' }) : ''; }
  if (o.k === 'slim') { bg = on ? C.rgba(t.acc, 0.5) : C.rgba(t.ink, 0.25); knob = on ? t.acc : (t.mode === 'dark' ? '#bbb' : '#fafafa'); }
  if (!on && !bd && o.k !== 'slim') bd = `box-shadow:inset 0 0 0 1px ${t.edge};`;
  if (o.k === 'io') inner = '';
  const kh = o.k === 'm3' && !on ? th * 0.65 : th; const top = (h - kh) / 2; const left = on ? w - kh - (o.k === 'slim' ? -4 : p) : (o.k === 'slim' ? -4 : p) + (o.k === 'm3' && !on ? (th - kh) / 2 : 0);
  const lbl = o.k === 'io' ? `<span style="position:absolute;${on ? 'left:8px' : 'right:8px'};top:0;line-height:${h}px;font-size:12px;font-weight:800;color:${on ? t.onAcc : t.ink2}">${on ? 'I' : 'O'}</span>` : '';
  return `<span style="display:inline-block;flex:none;position:relative;width:${w}px;height:${h}px;border-radius:${R(o.r ?? 999)};background:${bg};${bd}">${lbl}<span style="position:absolute;top:${top}px;left:${left}px;width:${kh}px;height:${kh}px;border-radius:${o.r != null && o.r < 999 ? Math.max(0, o.r - p) + 'px' : '50%'};background:${knob};box-shadow:${kb};display:grid;place-items:center">${inner}</span></span>`; };
def('switch', [
  { n: 'Adwaita', w: 46, h: 26, p: 3, f: 'libadwaita' },
  { n: 'iOS', w: 51, h: 31, p: 2, f: 'Apple', d: 'Larger and taller.' },
  { n: 'Material 3', k: 'm3', w: 52, h: 32, p: 4, th: 24, f: 'Material 3', d: 'Outlined when off, check icon when on.' },
  { n: 'Fluent', k: 'outline', w: 40, h: 20, p: 4, th: 12, f: 'Windows 11' },
  { n: 'HarmonyOS', w: 44, h: 24, p: 2, f: 'HarmonyOS Toggle' },
  { n: 'Slim track', k: 'slim', w: 36, h: 14, th: 20, p: 0, f: 'Material 2, older Android', d: 'Knob is bigger than the track.' },
  { n: 'Compact', w: 36, h: 20, p: 2, f: 'Ant Design small, macOS small' },
  { n: 'Square', r: 6, w: 46, h: 26, p: 3, f: 'IBM Carbon-inspired', d: 'Rounded squares instead of circles.' },
  { n: 'I / O labels', k: 'io', w: 52, h: 28, p: 3, f: 'iOS accessibility labels', d: 'Shows I and O so colour isn\u2019t the only signal.' },
  { n: 'Ink', k: 'ink', w: 46, h: 26, p: 3, d: 'On state in the text colour.' }
], (o, t) => col(`<div style="display:flex;gap:12px;align-items:center;width:200px;justify-content:space-between">${lab(t, 'Crossfade')}${switchHtml(o, t, 1)}</div>`, `<div style="display:flex;gap:12px;align-items:center;width:200px;justify-content:space-between">${lab(t, 'Gapless playback')}${switchHtml(o, t, 0)}</div>`));

// Toggle group (segmented)
window.toggleHtml = (o, t, labels, sel) => { const h = o.h || 34, r = o.r ?? 999, ir = o.ir ?? (r >= 999 ? 999 : Math.max(0, r - 3));
  const k = o.k || 'thumb';
  const item = (s, i) => { const on = i === sel; let st = `display:inline-flex;align-items:center;justify-content:center;height:${k === 'sep' || k === 'linked' || k === 'outline' ? h : h - 6}px;padding:0 16px;font-size:14px;font-weight:600;white-space:nowrap;`;
    if (k === 'thumb') st += on ? `background:${t.thumb};border-radius:${R(ir)};box-shadow:${t.sh(1) === 'none' ? '0 1px 3px rgba(0,0,0,.18)' : t.sh(1)},inset 0 0 0 1px ${t.mode === 'dark' ? 'rgba(255,255,255,.14)' : t.edge};color:${t.ink};` : `color:${t.ink2};`;
    if (k === 'acc') st += on ? `background:${t.acc};color:${t.onAcc};border-radius:${R(ir)};` : `color:${t.ink2};`;
    if (k === 'tint') st += on ? `background:${t.tint};color:${t.accT};border-radius:${R(ir)};` : `color:${t.ink2};`;
    if (k === 'linked') st += `background:${on ? C.mix(t.fill, t.ink, 0.14) : t.fill};color:${t.ink};${i ? `box-shadow:inset 1px 0 0 ${C.rgba(t.ink, 0.12)};` : ''}border-radius:${i === 0 ? `${R(r)} 0 0 ${R(r)}` : i === labels.length - 1 ? `0 ${R(r)} ${R(r)} 0` : '0'};`;
    if (k === 'outline') st += `color:${on ? t.onAcc : t.ink};background:${on ? t.acc : 'transparent'};${i ? 'margin-left:-1.4px;' : ''}box-shadow:inset 0 0 0 1.5px ${on ? t.acc : t.sep};border-radius:${i === 0 ? `${R(r)} 0 0 ${R(r)}` : i === labels.length - 1 ? `0 ${R(r)} ${R(r)} 0` : '0'};`;
    if (k === 'sep') st += on ? `background:${t.acc};color:${t.onAcc};border-radius:${R(r)};` : `background:${t.fill};color:${t.ink};border-radius:${R(r)};`;
    if (k === 'm3') st += `color:${on ? t.accT : t.ink};background:${on ? t.tint : 'transparent'};${i ? 'margin-left:-1px;' : ''}box-shadow:inset 0 0 0 1px ${t.sep};border-radius:${i === 0 ? `${R(r)} 0 0 ${R(r)}` : i === labels.length - 1 ? `0 ${R(r)} ${R(r)} 0` : '0'};`;
    if (k === 'under') st += `color:${on ? t.accT : t.ink2};box-shadow:${on ? `inset 0 -2px 0 ${t.acc}` : 'none'};border-radius:0;`;
    if (k === 'text') st += `color:${on ? t.ink : t.ink2};font-weight:${on ? 800 : 500};`;
    const chk = k === 'm3' && on ? ic('check', 16, t.accT, { sw: 1.8, cap: 'round' }) : '';
    return `<span style="${st}">${chk}${s}</span>`; };
  const track = ['thumb', 'acc', 'tint'].includes(k) ? `background:${t.fill};padding:3px;border-radius:${R(r)};` : '';
  return `<div style="display:inline-flex;gap:${k === 'sep' ? 6 : k === 'text' ? 4 : 0}px;align-items:center;${track}">${labels.map(item).join('')}</div>`; };
def('toggle', [
  { n: 'Taara round', k: 'thumb', r: 999, h: 36, f: 'libadwaita AdwToggleGroup .round' },
  { n: 'iOS segmented', k: 'thumb', r: 9, ir: 7, h: 32, f: 'Apple segmented control' },
  { n: 'Accent pill', k: 'acc', r: 999, h: 36, f: 'HarmonyOS, One UI' },
  { n: 'Tinted pill', k: 'tint', r: 999, h: 36, f: 'Material-style tonal' },
  { n: 'Linked', k: 'linked', r: 8, h: 34, f: 'libadwaita default AdwToggleGroup, KDE' },
  { n: 'Outlined', k: 'outline', r: 6, h: 32, f: 'Ant Design Radio.Group buttons' },
  { n: 'Material segmented', k: 'm3', r: 999, h: 40, f: 'Material 3 segmented button', d: 'Check mark on the chosen segment.' },
  { n: 'Separate chips', k: 'sep', r: 999, h: 32, f: 'Material choice chips' },
  { n: 'Underline', k: 'under', r: 0, h: 36, f: 'Windows SelectorBar, Carbon content switcher' },
  { n: 'Text only', k: 'text', r: 0, h: 32, f: 'Apple Music, minimal apps', d: 'The chosen word turns bold.' }
], (o, t) => toggleHtml(o, t, ['Day', 'Week', 'Month'], 1));

// Slider
window.sliderHtml = (o, t, v, w) => { w = w || 190; const th = o.th || 4, ks = o.ks ?? 20; const pos = v * w;
  let knob = '';
  if (o.k === 'bar') knob = `<span style="position:absolute;left:${pos - 2}px;top:${(th - 28) / 2}px;width:4px;height:28px;border-radius:2px;background:${t.acc}"></span>`;
  else if (o.k === 'ring') knob = `<span style="position:absolute;left:${pos - ks / 2}px;top:${(th - ks) / 2}px;width:${ks}px;height:${ks}px;border-radius:50%;background:${t.view};box-shadow:inset 0 0 0 4px ${t.acc}"></span>`;
  else if (o.k === 'win') knob = `<span style="position:absolute;left:${pos - 10}px;top:${(th - 20) / 2}px;width:20px;height:20px;border-radius:50%;background:${t.view};box-shadow:0 0 0 1px ${t.sep};display:grid;place-items:center"><span style="width:12px;height:12px;border-radius:50%;background:${t.acc}"></span></span>`;
  else if (ks) knob = `<span style="position:absolute;left:${pos - ks / 2}px;top:${(th - ks) / 2}px;width:${ks}px;height:${ks}px;border-radius:${o.sq ? '4px' : '50%'};background:${o.k === 'acc' ? t.acc : '#ffffff'};box-shadow:0 1px 4px rgba(0,0,0,.3)"></span>`;
  const ticks = o.ticks ? [0, .25, .5, .75, 1].map(x => `<span style="position:absolute;left:${x * w - 1}px;top:${th + 6}px;width:2px;height:6px;background:${t.ink2}"></span>`).join('') : '';
  const fillC = o.k === 'ink' ? t.ink : o.k === 'grad' ? `linear-gradient(90deg,${C.mix(t.acc, '#ffffff', 0.4)},${t.acc})` : t.acc;
  return `<span style="display:block;position:relative;width:${w}px;height:${th}px;border-radius:${o.sq ? 1 : th}px;background:${o.k === 'm3' ? C.rgba(t.acc, 0.22) : C.rgba(t.ink, t.mode === 'dark' ? 0.25 : 0.15)}"><span style="position:absolute;left:0;top:0;bottom:0;width:${o.k === 'm3' ? pos - 6 : pos}px;border-radius:${o.sq ? 1 : th}px;background:${fillC}"></span>${knob}${ticks}</span>`; };
def('slider', [
  { n: 'Adwaita', th: 4, ks: 20, f: 'libadwaita GtkScale' },
  { n: 'iOS', th: 4, ks: 28, f: 'Apple' },
  { n: 'Material 3', k: 'bar', th: 16, ks: 0, f: 'Material 3 expressive slider', d: 'Thick track, thin bar handle.' },
  { n: 'Fluent', k: 'win', th: 4, f: 'Windows 11', d: 'White knob with an accent centre.' },
  { n: 'No knob', th: 8, ks: 0, f: 'Apple Music volume, iOS Control Center', d: 'Thick fill, no handle until dragged.' },
  { n: 'Ring knob', k: 'ring', th: 4, ks: 18, f: 'Ant Design' },
  { n: 'Thin', th: 2, ks: 14, f: 'macOS, minimal' },
  { n: 'Accent knob', k: 'acc', th: 6, ks: 22, f: 'HarmonyOS, One UI' },
  { n: 'With ticks', th: 4, ks: 18, ticks: 1, f: 'Windows, KDE', d: 'Marks for steps.' },
  { n: 'Square', th: 4, ks: 16, sq: 1, f: 'IBM Carbon' },
  { n: 'Ink', k: 'ink', th: 4, ks: 18, d: 'Text colour instead of accent.' }
], (o, t) => `<div style="display:flex;flex-direction:column;gap:24px;align-items:flex-start"><div style="display:flex;gap:12px;align-items:center">${t.i('vol', 16, t.ink2)}${sliderHtml(o, t, 0.6, 170)}<span style="font-size:12px;color:${t.ink2};font-variant-numeric:tabular-nums">60 %</span></div></div>`);

// Stepper
window.stepperHtml = (o, t, val) => { const h = o.h || 34; const b = (n, side) => `<span style="display:inline-grid;place-items:center;width:${o.k === 'apple' ? 22 : h}px;height:${o.k === 'apple' ? h / 2 : h}px;color:${o.k === 'acc' ? t.onAcc : t.ink};${o.k === 'acc' ? `background:${t.acc};border-radius:${R(o.r)};` : o.k === 'sep' ? `background:${t.fill};border-radius:${R(o.r)};` : ''}">${t.i(n, o.k === 'apple' ? 11 : 16, 'currentColor')}</span>`;
  const field = `<span style="display:inline-flex;align-items:center;justify-content:center;min-width:${o.k === 'apple' ? 46 : 52}px;height:${h}px;font-size:16px;font-weight:600;font-variant-numeric:tabular-nums;${o.k === 'apple' ? `background:${t.view};box-shadow:inset 0 0 0 1px ${t.sep};border-radius:8px;` : ''}">${val}</span>`;
  if (o.k === 'apple') return `<span style="display:inline-flex;gap:4px;align-items:center">${field}<span style="display:inline-flex;flex-direction:column;background:${t.fill};border-radius:8px;box-shadow:inset 0 0 0 1px ${t.sep}">${b('up')}${b('down')}</span></span>`;
  if (o.k === 'sep' || o.k === 'acc') return `<span style="display:inline-flex;gap:8px;align-items:center">${b('minus')}${field}${b('plus')}</span>`;
  if (o.k === 'right') return `<span style="display:inline-flex;align-items:center;border-radius:${R(o.r)};${o.ol ? `box-shadow:inset 0 0 0 1px ${t.sep};background:${t.view};` : `background:${t.fill};`}">${field}<span style="display:flex">${b('minus')}${b('plus')}</span></span>`;
  return `<span style="display:inline-flex;align-items:center;border-radius:${R(o.r)};${o.ol ? `box-shadow:inset 0 0 0 1px ${t.sep};background:${t.view};` : `background:${t.fill};`}">${b('minus')}${field}${b('plus')}</span>`; };
def('stepper', [
  { n: 'Adwaita', k: 'mid', r: 8, h: 34, f: 'libadwaita GtkSpinButton (horizontal)' },
  { n: 'Apple arrows', k: 'apple', r: 6, h: 28, f: 'macOS stepper' },
  { n: 'Buttons right', k: 'right', r: 8, h: 34, ol: 1, f: 'Windows NumberBox, KDE' },
  { n: 'Outline', k: 'mid', r: 6, h: 32, ol: 1, f: 'Ant Design InputNumber' },
  { n: 'Separate circles', k: 'sep', r: 999, h: 32, f: 'HarmonyOS Counter, iOS', d: 'Round minus and plus on each side.' },
  { n: 'Accent circles', k: 'acc', r: 999, h: 30, f: 'One UI, shopping carts' },
  { n: 'Pill', k: 'mid', r: 999, h: 36, f: 'Material-style' },
  { n: 'Square', k: 'right', r: 0, h: 40, f: 'IBM Carbon number input' },
  { n: 'Rounded squares', k: 'sep', r: 8, h: 34, f: 'TDesign' },
  { n: 'Compact', k: 'mid', r: 6, h: 28, f: 'Dense tools' }
], (o, t) => `<div style="display:flex;gap:12px;align-items:center">${lab(t, 'Crossfade (seconds)')}${stepperHtml(o, t, 2)}</div>`);

// Dropdown
window.dropHtml = (o, t, val, w) => { const h = o.h || 34; const k = o.k || 'fill'; let st = `display:inline-flex;align-items:center;gap:8px;height:${h}px;padding:0 ${k === 'under' ? 2 : 12}px;border-radius:${R(o.r ?? 8)};font-size:14px;width:${w || 170}px;justify-content:space-between;`;
  if (k === 'fill') st += `background:${t.fill};`; if (k === 'outline') st += `background:${t.view};box-shadow:inset 0 0 0 1px ${t.sep};`; if (k === 'raised') st += `background:${t.view};box-shadow:0 0 0 1px ${t.sep},0 1px 2px rgba(0,0,0,.12);`;
  if (k === 'under') st += `box-shadow:inset 0 -1.5px 0 ${t.ink2};border-radius:0;`; if (k === 'm3') st += `background:${t.fill};box-shadow:inset 0 -1.5px 0 ${t.ink2};border-radius:${R(o.r)} ${R(o.r)} 0 0;`;
  if (k === 'tint') st += `background:${t.tint};color:${t.accT};font-weight:600;`; if (k === 'apple') st += `background:${t.view};box-shadow:0 0 0 1px ${t.sep},0 1px 1px rgba(0,0,0,.1);`;
  if (k === 'plain') st += `width:auto;justify-content:flex-start;color:${t.accT};font-weight:600;`;
  const arrow = k === 'apple' ? `<span style="display:inline-grid;place-items:center;width:18px;height:20px;border-radius:8px;background:${t.acc};color:${t.onAcc}"><span style="display:flex;flex-direction:column">${ic('up', 9, t.onAcc, { sw: 3, cap: 'round' })}${ic('down', 9, t.onAcc, { sw: 3, cap: 'round' })}</span></span>` : t.i('down', 16, k === 'tint' || k === 'plain' ? t.accT : t.ink2);
  return `<span style="${st}">${o.lab ? `<span style="display:flex;flex-direction:column;line-height:1.15"><span style="font-size:12px;color:${t.ink2}">Sort by</span>${esc(val)}</span>` : `<span>${esc(val)}</span>`}${arrow}</span>`; };
def('dropdown', [
  { n: 'Adwaita', k: 'fill', r: 8, h: 34, f: 'libadwaita GtkDropDown' },
  { n: 'macOS pop-up', k: 'apple', r: 6, h: 28, f: 'Apple pop-up button' },
  { n: 'Fluent', k: 'raised', r: 4, h: 32, f: 'Windows 11 ComboBox' },
  { n: 'Outline', k: 'outline', r: 6, h: 32, f: 'Ant Design Select, Arco' },
  { n: 'Material filled', k: 'm3', r: 4, h: 52, lab: 1, f: 'Material 3 exposed dropdown', d: 'Label inside, line below.' },
  { n: 'Underline', k: 'under', r: 0, h: 34, f: 'Classic Material, Carbon fluid' },
  { n: 'Tinted pill', k: 'tint', r: 999, h: 34, f: 'HarmonyOS Select' },
  { n: 'Plain text', k: 'plain', r: 0, h: 30, f: 'iOS menus in lists', d: 'Value in accent, no box.' },
  { n: 'Square', k: 'fill', r: 0, h: 40, f: 'IBM Carbon' },
  { n: 'Pill', k: 'fill', r: 999, h: 36, f: 'One UI' }
], (o, t) => dropHtml(o, t, 'Date added'));

// Rating
def('rating', [
  { n: 'Gold stars', k: 'star', c: '#f5c211', s: 20, f: 'Ant Design Rate, HarmonyOS Rating' },
  { n: 'Accent stars', k: 'star', c: 'acc', s: 20, f: 'Windows RatingControl' },
  { n: 'Ink stars', k: 'star', c: 'ink', s: 18, f: 'Apple Music, App Store' },
  { n: 'Outline stars', k: 'star', c: 'acc', o: 1, s: 20, d: 'Empty stars drawn as outlines.' },
  { n: 'Large', k: 'star', c: '#f5c211', s: 28, f: 'Touch-friendly' },
  { n: 'Hearts', k: 'heart', c: '#e01b24', s: 20, f: 'Ant Design custom character' },
  { n: 'Dots', k: 'dot', c: 'acc', s: 12, d: 'Small and quiet.' },
  { n: 'Bars', k: 'bar', c: 'acc', s: 20, d: 'Like signal strength.' },
  { n: 'Number', k: 'num', c: 'acc', s: 20, f: 'Rotten Tomatoes, IMDb', d: '4.0 with one star.' },
  { n: 'Thumbs', k: 'thumb', c: 'acc', s: 20, f: 'YouTube, Netflix', d: 'Like or dislike only.' }
], (o, t) => { const c = o.c === 'acc' ? t.acc : o.c === 'ink' ? t.ink : o.c; const off = C.rgba(t.ink, 0.2);
  if (o.k === 'num') return `<div style="display:flex;align-items:center;gap:8px">${ic('star', 22, c, { sw: 1.8, cap: 'round', fill: 1 })}<b style="font-size:16px">4.0</b><span style="color:${t.ink2};font-size:14px">from 12 plays</span></div>`;
  if (o.k === 'thumb') return `<div style="display:flex;gap:12px">${['Like', 'Dislike'].map((s, i) => `<span style="display:inline-flex;align-items:center;gap:8px;height:34px;padding:0 16px;border-radius:999px;background:${i ? t.fill : t.tint};color:${i ? t.ink : t.accT};font-weight:600;font-size:14px">${i ? '\u2193' : '\u2191'} ${s}</span>`).join('')}</div>`;
  if (o.k === 'bar') return `<div style="display:flex;gap:4px;align-items:flex-end">${[1, 2, 3, 4, 5].map(i => `<span style="width:8px;height:${i * 5 + 4}px;border-radius:2px;background:${i <= 4 ? c : off}"></span>`).join('')}</div>`;
  if (o.k === 'dot') return `<div style="display:flex;gap:8px">${[1, 2, 3, 4, 5].map(i => `<span style="width:${o.s}px;height:${o.s}px;border-radius:50%;background:${i <= 4 ? c : off}"></span>`).join('')}</div>`;
  const n = o.k === 'heart' ? 'heart' : 'star';
  // Empty stars are field_edge outlines; gold stars get a 1 px warning edge in light mode (WCAG 1.4.11).
  const gold = c === '#f5c211';
  const full = () => gold && t.mode !== 'dark' ? `<span style="position:relative;display:inline-grid">${ic(n, o.s, c, { sw: 1.5, cap: 'round', fill: 1 })}<span style="position:absolute;inset:0">${ic(n, o.s, t.yellow, { sw: 1, cap: 'round', fill: 0 })}</span></span>` : ic(n, o.s, c, { sw: 1.5, cap: 'round', fill: 1 });
  return `<div role="img" aria-label="4 of 5 stars" style="display:flex;gap:4px">${[1, 2, 3, 4, 5].map(i => i <= 4 ? full() : ic(n, o.s, o.o ? c : t.edge, { sw: 1.5, cap: 'round', fill: 0 })).join('')}</div>`; });

// Chips and tags
window.chipHtml = (o, t, label, on, close) => { const h = o.h || 34; let bg = t.fill, fg = t.ink, ex = '';
  if (o.k === 'outline') { bg = on ? t.tint : 'transparent'; ex = `box-shadow:inset 0 0 0 1px ${on ? t.acc : t.sep};`; fg = on ? t.accT : t.ink; }
  else if (o.k === 'tint') { bg = on ? t.tint : t.fill; fg = on ? t.accT : t.ink; }
  else if (o.k === 'acc') { bg = on ? t.acc : t.fill; fg = on ? t.onAcc : t.ink; }
  else if (o.k === 'ink') { bg = on ? t.acc : 'transparent'; fg = on ? t.onAcc : t.ink; ex = on ? '' : `box-shadow:inset 0 0 0 1px ${t.sep};`; }
  else if (o.k === 'color') { const cs = { Rock: '#e01b24', Lofi: '#9141ac', Hindi: '#26a269', Live: '#c88800' }; const c = cs[label] || t.acc; bg = C.rgba(c, t.mode === 'dark' ? 0.3 : 0.14); fg = C.fixText(c, t.view, 4.5); ex = `box-shadow:inset 0 0 0 1px ${C.rgba(c, 0.4)};`; }
  else if (on) { bg = C.mix(t.fill, t.ink, 0.12); }
  const chk = o.chk && on ? ic('check', 16, fg, { sw: 1.8, cap: 'round' }) : '';
  return `<span style="display:inline-flex;align-items:center;gap:4px;height:${h}px;padding:0 ${close ? 6 : 12}px 0 12px;border-radius:${R(o.r ?? 999)};background:${bg};color:${fg};font-size:14px;font-weight:600;${ex}">${chk}${esc(label)}${close ? `<span role="button" aria-label="Remove ${esc(label)}" style="display:grid;place-items:center;width:24px;height:24px;margin-right:-4px;border-radius:50%;opacity:.7">${ic('close', 16, fg, { sw: 1.8, cap: 'round' })}</span>` : ''}</span>`; };
def('chips', [
  { n: 'Neutral pills', k: 'neutral', r: 999, f: 'GNOME tags, Apple tokens' },
  { n: 'Tinted pills', k: 'tint', r: 999, f: 'HarmonyOS, One UI' },
  { n: 'Outline with check', k: 'outline', r: 8, chk: 1, f: 'Material 3 filter chips' },
  { n: 'Accent selected', k: 'acc', r: 999, f: 'TDesign, Arco' },
  { n: 'Coloured tags', k: 'color', r: 4, f: 'Ant Design Tag, Jira labels', d: 'Each tag has its own colour.' },
  { n: 'Square tags', k: 'neutral', r: 2, h: 24, f: 'IBM Carbon Tag' },
  { n: 'Ink selected', k: 'ink', r: 999, d: 'Selected chip in the text colour.' },
  { n: 'Small rounded', k: 'tint', r: 6, h: 24, f: 'Fluent, GitHub labels' },
  { n: 'Large', k: 'tint', r: 12, h: 36, f: 'Touch-friendly' },
  { n: 'With close', k: 'neutral', r: 999, close: 1, f: 'Token fields, Ant closable tags' }
], (o, t) => `<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;max-width:230px">${['Rock', 'Lofi', 'Hindi', 'Live'].map((s, i) => chipHtml(o, t, s, i === 1, o.close)).join('')}</div>`);

// Transfer list
def('transfer', [
  { n: 'Two grouped lists', k: 'box', r: 12, f: 'libadwaita boxed lists, adapted', d: 'Arrow buttons in the middle.' },
  { n: 'Ant Transfer', k: 'ant', r: 6, f: 'Ant Design Transfer', d: 'Check boxes and counts in headers.' },
  { n: 'Add and remove rows', k: 'inline', r: 12, f: 'Apple and GNOME settings', d: 'One list; each row has a plus or minus.' },
  { n: 'Chips into box', k: 'chips', r: 10, d: 'Tap chips to move them into the chosen box.' },
  { n: 'Drag columns', k: 'cols', r: 8, f: 'Kanban-style', d: 'Two columns you drag between.' },
  { n: 'Square', k: 'ant', r: 0, f: 'IBM Carbon' },
  { n: 'Tinted chosen', k: 'box', r: 12, tint: 1, d: 'Chosen side has an accent tint.' },
  { n: 'Compact', k: 'ant', r: 4, small: 1, f: 'TDesign, Arco' },
  { n: 'Checklist', k: 'check', r: 12, f: 'GNOME, simplest', d: 'One list of check boxes. Usually enough.' },
  { n: 'Pill rows', k: 'inline', r: 999, d: 'Rounded rows with plus and minus.' }
], (o, t) => { const box = (title, items, chosen) => `<div style="width:92px;border-radius:${R(Math.min(o.r, 14))};background:${chosen && o.tint ? t.tint : t.view};box-shadow:0 0 0 1px ${t.sep};font-size:12px;overflow:hidden"><div style="padding:4px 8px;border-bottom:1px solid ${t.sep};font-weight:700;display:flex;justify-content:space-between">${title}${o.k === 'ant' ? `<span style="color:${t.ink2}">${items.length}</span>` : ''}</div>${items.map((s, i) => `<div style="padding:4px 8px;display:flex;gap:4px;align-items:center">${o.k === 'ant' ? checkHtml({ r: 3, s: 12 }, t, i === 0 && !chosen) : ''}${s}</div>`).join('')}</div>`;
  if (o.k === 'inline' || o.k === 'check') return `<div style="width:200px;border-radius:${R(Math.min(o.r, 14))};background:${t.view};box-shadow:0 0 0 1px ${t.sep};font-size:14px">${['Rock', 'Lofi', 'Hindi'].map((s, i) => `<div style="display:flex;align-items:center;justify-content:space-between;min-height:44px;box-sizing:border-box;padding:0 6px 0 12px;${i ? `border-top:1px solid ${t.sep};` : ''}">${o.k === 'check' ? `<span style="display:flex;gap:8px;align-items:center">${checkHtml({ r: 5, s: 16 }, t, i !== 1)}${s}</span>` : `${s}${iconBtn({ k: 'neutral', r: 999, s: 34 }, t, i === 1 ? 'plus' : 'minus')}`}</div>`).join('')}</div>`;
  if (o.k === 'chips') return `<div style="display:flex;flex-direction:column;gap:8px;width:200px"><div style="display:flex;gap:8px;flex-wrap:wrap">${['Rock', 'Jazz'].map(s => chipHtml({ k: 'neutral', r: 999, h: 26 }, t, s)).join('')}</div><div style="min-height:44px;border-radius:${R(o.r)};border:1.5px dashed ${t.sep};padding:8px;display:flex;gap:8px;flex-wrap:wrap">${['Lofi', 'Hindi'].map(s => chipHtml({ k: 'tint', r: 999, h: 26 }, t, s, 1)).join('')}</div></div>`;
  return `<div style="display:flex;gap:8px;align-items:center">${box('All', ['Rock', 'Jazz', 'Folk'])}<div style="display:flex;flex-direction:column;gap:4px">${iconBtn({ k: 'neutral', r: o.r >= 999 ? 999 : 6, s: 24 }, t, 'chev')}${iconBtn({ k: 'neutral', r: o.r >= 999 ? 999 : 6, s: 24 }, t, 'back')}</div>${box('Chosen', ['Lofi', 'Hindi'], 1)}</div>`; });

// Cascader
def('cascader', [
  { n: 'Columns', k: 'cols', r: 8, f: 'Ant Design Cascader, Arco', d: 'Each level opens a column to the right.' },
  { n: 'Drill-down list', k: 'drill', r: 12, f: 'iOS and GNOME settings', d: 'One list at a time with a back button.' },
  { n: 'Tree', k: 'tree', r: 8, f: 'Ant TreeSelect, Windows', d: 'Expand levels in place.' },
  { n: 'Breadcrumb trail', k: 'crumb', r: 8, f: 'TDesign Cascader', d: 'Path at top, current level below.' },
  { n: 'Wheel columns', k: 'wheel', r: 12, f: 'HarmonyOS TextPicker cascade, iOS pickers' },
  { n: 'Columns, square', k: 'cols', r: 0, f: 'IBM Carbon' },
  { n: 'Columns, tinted', k: 'cols', r: 10, tint: 1, d: 'Chosen path in accent tint.' },
  { n: 'Search first', k: 'search', r: 10, f: 'Arco searchable cascader', d: 'Type to jump to any level.' },
  { n: 'Chips path', k: 'chips', r: 999, d: 'Each chosen level becomes a chip.' },
  { n: 'Nested menus', k: 'menus', r: 24, f: 'macOS and Windows submenus', d: 'Each level is its own menu, opened beside the item.' }
], (o, t) => { const r = R(o.r); const sb = o.tint ? t.tint : t.acc;
  const colm = (items, s) => `<div style="width:84px;padding:8px;${s ? '' : `border-right:1px solid ${t.sep};`}">${items.map(([x, on, more]) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:4px 8px;border-radius:${o.r ? 999 : 0}px;${on ? `background:${sb};color:${o.tint ? t.accT : t.onAcc};font-weight:600;` : ''}">${x}${more ? ic('chev', 12, on && !o.tint ? t.onAcc : t.ink2, t.is) : ''}</div>`).join('')}</div>`;
  const panel = inner => `<div style="display:flex;border-radius:${r};background:${t.view};box-shadow:${t.sh(2) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(2)};font-size:12px;overflow:hidden">${inner}</div>`;
  if (o.k === 'menus') { const surf = `border-radius:24px;background:${t.view};box-shadow:${t.sh(2) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(2)};padding:8px;width:180px;text-align:left;font-size:14px;font-weight:600;flex:none`;
    const item = (x, on, more) => `<div style="display:flex;align-items:center;justify-content:space-between;height:36px;padding:0 12px;border-radius:999px;${on ? `background:${t.hover};` : ''}">${x}${more ? t.i('chev', 16, t.ink2) : ''}</div>`;
    return `<div style="display:flex;align-items:flex-start;gap:4px"><div role="menu" style="${surf}">${item('Play Next')}${item('Add to Queue')}${item('Add to Playlist', 1, 1)}${item('Show Album')}</div><div role="menu" aria-label="Add to Playlist" style="${surf};margin-top:80px">${item('New Playlist…')}${item('Road Trip Mix')}${item('Focus')}</div></div>`; }
  if (o.k === 'cols') return panel(colm([['Asia', 1, 1], ['Europe', 0, 1]]) + colm([['India', 1, 1], ['Japan', 0, 1]]) + colm([['Delhi', 1], ['Mumbai', 0]], 1));
  if (o.k === 'drill') return panel(`<div style="width:200px"><div style="display:flex;align-items:center;gap:4px;padding:8px 8px;border-bottom:1px solid ${t.sep};font-weight:700">${ic('back', 16, t.accT, { sw: 1.8, cap: 'round' })}<span style="color:${t.accT};font-weight:500">Asia</span><span style="margin-left:auto">India</span></div>${['Delhi', 'Mumbai', 'Pune'].map(s => `<div style="padding:8px 12px;display:flex;justify-content:space-between">${s}${ic('chev', 12, t.ink2, { sw: 2, cap: 'round' })}</div>`).join('')}</div>`);
  if (o.k === 'tree') return panel(`<div style="width:190px;padding:8px">${[['Asia', 0, 1], ['India', 1, 1], ['Delhi', 2, 0], ['Mumbai', 2, 0]].map(([s, d, open]) => `<div style="display:flex;gap:4px;align-items:center;padding:4px 0 4px ${d * 14}px">${open ? ic('down', 12, t.ink2, { sw: 2, cap: 'round' }) : '<span style="width:12px"></span>'}${s}</div>`).join('')}</div>`);
  if (o.k === 'crumb') return panel(`<div style="width:200px"><div style="padding:8px 8px;border-bottom:1px solid ${t.sep};color:${t.ink2}">Asia / <b style="color:${t.ink}">India</b></div>${['Delhi', 'Mumbai'].map(s => `<div style="padding:8px 12px">${s}</div>`).join('')}</div>`);
  if (o.k === 'wheel') return panel(`<div style="display:flex;width:200px;padding:8px 0;position:relative">${[['Africa', 'Asia', 'Europe'], ['China', 'India', 'Japan'], ['Agra', 'Delhi', 'Pune']].map(c => `<div style="flex:1;text-align:center;line-height:24px">${c.map((s, i) => `<div style="${i === 1 ? 'font-weight:700;font-size:14px' : `color:${t.ink2};opacity:.6`}">${s}</div>`).join('')}</div>`).join('')}<span style="position:absolute;left:6px;right:6px;top:30px;height:24px;border-radius:8px;background:${t.hover}"></span></div>`);
  if (o.k === 'search') return panel(`<div style="width:200px"><div style="padding:8px 8px;border-bottom:1px solid ${t.sep};display:flex;gap:8px;align-items:center">${ic('search', 16, t.ink2, { sw: 1.8, cap: 'round' })}del</div>${['Asia / India / <b>Del</b>hi', 'Europe / <b>Del</b>ft'].map(s => `<div style="padding:8px 12px">${s}</div>`).join('')}</div>`);
  return `<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">${['Asia', 'India', 'Delhi'].map((s, i) => chipHtml({ k: i === 2 ? 'acc' : 'tint', r: 999, h: 28 }, t, s, 1)).join(ic('chev', 16, t.ink2, { sw: 1.8, cap: 'round' }))}</div>`; });
}
