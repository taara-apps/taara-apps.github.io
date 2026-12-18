// "Taara UI" view: every picked element placed in app screens.
{
const FIX = { button: 1, password: 6, split: 0, marquee: 3, badge: 1, check: 0, toggle: 0, togglebtn: 1, sidebar: 1, icons: 1, focus: 3,
  splitbtn: 3, btngroup: 4, pagination: 2, backnav: 4, carousel: 4, toast: 0, tour: 5, textarea: 0, otp: 0, tokenfield: 8 };
// Rule-based changes to options (corner sizes and shapes). These go in the stylesheet, not in the picks.
const FIXP = { menu: { r: 24, h: 36 }, popover: { r: 24 }, cascader: { r: 24 }, autocomplete: { r: 24, pr: 24, ir: 16, rowh: 36, field: 'search' }, date: { r: 24 }, time: { r: 24 }, emoji: { r: 24 },
  prefs: { r: 24 }, shortcuts: { r: 24 }, bottomsheet: { r: 24 }, grid: { r: 16 }, image: { r: 16 }, menubtn: { r: 999 }, togglebtn: { r: 999 } };
const WHY = {
  button: 'Shape: Pill, 34 px, lines up with the other controls. Big capsule stays as the large size for the one main action, like Play All.',
  password: 'Shape: Pill, like your other text fields.',
  split: 'Build: Adwaita split. GTK 4 and Slint can\u2019t blur what is behind a window, so the macOS look would be a flat tint.',
  marquee: 'Motion: Scroll on hover. Text that keeps moving for more than 5 seconds needs a pause control (WCAG 2.2.2). My earlier fix, Fade ends and scroll, still loops, so it was wrong.',
  badge: 'Contrast: Red count. With an ink accent, an accent badge doesn\u2019t look urgent.',
  check: 'Meaning: a square check box. Your circle check box looked the same as your radio buttons, so people couldn\u2019t tell \u201cpick many\u201d from \u201cpick one\u201d.',
  toggle: 'Consistency: Taara round, the same segmented control as the view switcher (the style you asked for at the start).',
  togglebtn: 'Selection: on = ink fill, like selected chips, rows and the sidebar. Pill shape.',
  sidebar: 'Selection: ink fill, the same as selected rows in lists and tables.',
  icons: 'Legibility: Regular outline (1.8 px). Thin 1.25 px lines fade at 16 px and look lighter than Lexend text.',
  focus: 'Contrast: Accent with gap. The Halo glow is only about 2:1 against white; a focus ring needs 3:1 (WCAG 2.4.13).',
  splitbtn: 'Shape: Pill split, like your buttons.', btngroup: 'Shape: Pill joined, like your buttons.', pagination: 'Shape: Circles, not 4 px squares.',
  backnav: 'Consistency: Circle button, the same as your other icon buttons.', carousel: 'Consistency: pill indicator, the same as your page indicator.',
  toast: 'Consistency: an Inkline pill, the same family as tooltips and tips.', tour: 'Consistency: a small pill hint. Popovers have no arrow, so the arrow tip clashed.',
  textarea: 'Consistency: a filled box, like your other text fields (not a raised white box).', otp: 'Consistency: filled boxes, like your text fields.', tokenfield: 'Shape: a pill field, like your other text fields.'
};
const snap = r => (r == null || r === 0 || r >= 999 ? r : r <= 9 ? 8 : r <= 13 ? 12 : r <= 19 ? 16 : 24);
const fixOpt = (id, o) => { if (!o) return o; const p = FIXP[id]; const m = p ? Object.assign({}, o, p) : o; if (m.r == null) return m; const r = snap(m.r); return r === m.r ? m : Object.assign({}, m, { r }); };
window.KIT_FIX = FIX; window.KIT_WHY = WHY; window.KIT_FIXP = FIXP;
const nm = id => (INV.find(x => x.id === id) || {}).n || id;
const list = () => INV.filter(x => EL[x.id] && x.st !== 'no' && x.st !== 'sys');
window.KIT = { mode: 'try', names: false };
window.kitRun = (fix, fn) => run(fix, fn);

// What the fixes change, compared with the saved picks.
const changes = () => { const ch = {};
  list().forEach(x => { const e = EL[x.id]; const i = S.picks[x.id]; const orig = e.opts[i != null && e.opts[i] ? i : 0];
    const fi = FIX[x.id] != null ? FIX[x.id] : i; const fixed = fixOpt(x.id, e.opts[fi != null && e.opts[fi] ? fi : 0]);
    if (FIX[x.id] != null && FIX[x.id] !== i) ch[x.id] = { was: orig.n, now: fixed.n, kind: 'pick' };
    else if (orig.r != null && fixed.r !== orig.r) ch[x.id] = { was: (orig.r >= 999 ? 'pill' : orig.r + ' px') + ' corners', now: (fixed.r >= 999 ? 'pill' : fixed.r + ' px') + ' corners', kind: 'r' }; });
  return ch; };

// Run fn with the fixed picks and snapped corners in place, then put everything back.
const run = (fix, fn) => { const keep = S.picks, o1 = window.opt, o2 = window.pickedOpt;
  if (fix) { S.picks = Object.assign({}, keep, FIX); const cache = {};
    const wrap = (id, o) => { if (!o) return o; const k = id + ':' + (o.n || ''); return cache[k] || (cache[k] = fixOpt(id, o)); };
    window.opt = id => wrap(id, o1(id)); window.pickedOpt = id => wrap(id, o2(id)); }
  try { return fn(); } finally { S.picks = keep; window.opt = o1; window.pickedOpt = o2; } };

const segBar = () => `<div class="seg" role="group" aria-label="Show"><button data-kfix="try" aria-pressed="${KIT.mode === 'try'}">Try it</button><button data-kfix="final" aria-pressed="${KIT.mode === 'final'}">All elements</button><button data-kfix="fix" aria-pressed="${KIT.mode === 'fix'}">What changed</button><button data-kfix="mine" aria-pressed="${KIT.mode === 'mine'}">Your picks only</button></div>`;
window.kitView = () => {
  if (KIT.mode === 'try') return `<div class="kbar">${segBar()}</div><div id="proto"></div>`;
  const fix = KIT.mode !== 'mine', marks = KIT.mode === 'fix', CH = marks ? changes() : {}; const used = new Set();
  const html = run(fix, () => {
    const T = tok(S.mode); const dark = S.mode === 'dark';
    const panelR = opt('card').r ?? 16;
    const panel = `background:${T.view};border-radius:${panelR >= 999 ? 24 : panelR}px;box-shadow:${T.sh(1) === 'none' ? `0 0 0 1px ${T.sep}` : `0 0 0 1px ${C.rgba(T.ink, 0.05)},${T.sh(1)}`};`;
    const slot = (id, cls, style, o) => { const e = EL[id]; if (!e) return ''; used.add(id); const op = o || opt(id); let h = '';
      try { h = e.r(op, T, {}); } catch (er) { console.error('kit', id, er); }
      const c = CH[id]; const cap = KIT.names || c ? `<figcaption style="color:${T.ink2}">${esc(nm(id))}${KIT.names ? ` \u00b7 ${esc(op.n)}` : ''}</figcaption>` : '';
      return `<figure class="ks ${cls || ''}${c ? ' fixed' : ''}" style="${style || ''}" title="${esc(nm(id))}: ${esc(op.n)}">${c ? `<span class="fx">${c.kind === 'pick' ? 'Fixed: was ' + esc(c.was) : esc(c.now)}</span>` : ''}${h}${cap}</figure>`; };
    const P = (id, s) => slot(id, 'card', panel + (s || ''));
    const row = (inner, s) => `<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;${s || ''}">${inner}</div>`;
    const grid = (inner, min) => `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(${min || 250}px,1fr));gap:12px;align-items:start">${inner}</div>`;
    const wr = (() => { const r = opt('window').r; return r == null ? 12 : r; })();
    const closeBtn = `<span style="display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:${C.rgba(T.ink, 0.1)};flex:none">${ic('close', 12, T.ink, { sw: 2.2, cap: 'round' })}</span>`;
    const win = (title, left, center, right, body, maxw) => `<div class="kwin" style="max-width:${maxw || 1180}px;border-radius:${wr}px;background:${T.view};color:${T.ink};font-family:${T.font};box-shadow:0 0 0 1px ${dark ? 'rgba(255,255,255,.12)' : 'rgba(0,0,0,.12)'},0 18px 50px rgba(0,0,0,${dark ? 0.55 : 0.18})">
      <div class="khead" style="background:${T.win};box-shadow:inset 0 -1px 0 ${T.sep}"><div class="kl">${left || ''}</div><div class="kc">${center || `<b style="font-size:14px">${title}</b>`}</div><div class="kr">${right || ''}${closeBtn}</div></div>${body}</div>`;
    const ttl = (s, sub) => `<div style="text-align:left"><div style="font:800 26px/1.15 ${T.font}">${s}</div>${sub ? `<div style="color:${T.ink2};font-size:14px">${sub}</div>` : ''}</div>`;
    const IB = n => iconBtn(opt('iconbtn'), T, n);
    const sec = (h, sub, inner, bg) => `<section class="ksec"><h2>${h}</h2><p class="sub">${sub}</p><div class="kstage" style="background:${bg || (dark ? '#141318' : 'linear-gradient(135deg,#dfe6f3,#efe7f3)')}">${inner}</div></section>`;
    const hero = btnHtml(fix ? EL.button.opts[2] : opt('button'), T, 'pri', 'Play All', 'play');

    // Foundations
    const found = sec('Foundations', 'Colour, type, icons, depth, focus and motion. Every screen below uses these.', `<div style="${panel}padding:16px;width:100%;color:${T.ink};font-family:${T.font}">${grid(['accent', 'font', 'type', 'surface', 'icons', 'shadow', 'focus', 'selcolor', 'motion'].map(id => slot(id, '', `background:${T.win};border-radius:16px`)).join(''), 230)}</div>`);

    // Raag desktop
    const sp = opt('split'); let sb = T.win;
    if (sp.k === 'mac') sb = C.rgba(T.fill, 0.7); if (sp.k === 'dark') sb = '#1f1f24'; if (sp.k === 'same') sb = T.view; if (sp.k === 'tint') sb = C.mix(T.win, T.acc, 0.1);
    const spFixed = marks && CH.split ? `<span class="fx" style="position:static;display:inline-block;margin:0 0 8px">Split view fixed: was ${esc(CH.split.was)}</span>` : '';
    const raagBody = `<div style="display:flex;min-height:600px;position:relative">
      <aside style="width:260px;flex:none;background:${sb};${sp.k === 'mac' ? 'backdrop-filter:blur(20px);' : ''}box-shadow:1px 0 0 ${T.sep};padding:12px;display:flex;flex-direction:column;gap:12px">${spFixed}${slot('sidebar')}${slot('badge')}${slot('scrollbar')}</aside>
      <main style="flex:1;padding:16px 20px 90px;display:flex;flex-direction:column;gap:16px;min-width:0;background:${T.view}">
        ${row(slot('breadcrumb'))}
        ${row(`${ttl('Library', '693 songs \u00b7 41 hours')}<span style="flex:1"></span>${hero}${slot('button')}${slot('splitbtn')}`)}
        ${row(slot('search') + slot('togglebtn') + slot('btngroup') + slot('rating'))}
        ${row(slot('chips') + slot('tabs'))}
        ${slot('separator', '', 'align-items:stretch')}
        ${row(slot('grid') + slot('lockup') + slot('carousel'), 'align-items:flex-start')}
        ${row(slot('table') + slot('tooltip') + slot('link'), 'align-items:flex-start')}
        <div style="position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:2">${slot('toast')}</div>
      </main></div>
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:16px;padding:12px 16px;background:${T.win};box-shadow:inset 0 1px 0 ${T.sep}">${slot('marquee')}<span style="flex:1"></span>${slot('media')}</div>`;
    const raag = sec('Raag \u00b7 desktop', 'A music library window: header, sidebar, buttons, search, covers, a table and the playing bar.', win('Raag', IB('side'), slot('viewswitch'), slot('menubtn'), raagBody));

    // Settings
    const settings = sec('Settings', 'Rows, switches, choices and feedback, as they would sit in a preferences page.', win('Preferences', '', '', slot('iconbtn'), `<div style="padding:20px;background:${T.win}">${slot('banner', '', 'margin-bottom:16px')}${grid([P('rows'), P('expander'), P('switch'), P('check'), P('radio'), P('toggle'), P('slider'), P('stepper'), P('dropdown'), P('levelbar'), P('progress'), P('spinner'), P('inlineload'), P('prefs')].join(''))}</div>`));

    // Panna
    const panna = sec('Panna \u00b7 notes and forms', 'Writing, drawing, code and every kind of text field.', win('Panna', IB('side'), '', IB('more'), `<div style="display:flex;min-height:520px"><aside style="width:260px;flex:none;background:${T.win};box-shadow:1px 0 0 ${T.sep};padding:12px;display:flex;flex-direction:column;gap:12px">${slot('tree')}${slot('anchor')}</aside><main style="flex:1;padding:20px;display:flex;flex-direction:column;gap:16px;min-width:0">${row(slot('editlabel') + slot('shortcutlabel'))}${row(slot('selbar') + slot('code'), 'align-items:flex-start')}${slot('ink', '', 'align-items:flex-start')}${grid([P('entry'), P('password'), P('textarea'), P('autocomplete'), P('tokenfield'), P('otp'), P('upload'), P('cascader'), P('transfer'), P('columns'), P('statuspage')].join(''))}</main></div>`));

    // Pickers
    const pickers = sec('Pickers', 'Date, time, colour, emoji and wheel pickers.', `<div style="width:100%;color:${T.ink};font-family:${T.font}">${grid(['date', 'time', 'color', 'emoji', 'wheel'].map(id => P(id)).join(''), 260)}</div>`);

    // Din dashboard
    const din = sec('Dashboard', 'Numbers, charts, history and steps, as in a stats or settings overview.', win('Dashboard', IB('side'), slot('pageind'), slot('avatar'), `<div style="padding:20px;background:${T.win};display:flex;flex-direction:column;gap:12px">${row(slot('steps') + slot('backnav'))}${grid([P('card'), P('statistic'), P('chart'), P('descriptions'), P('timeline'), P('skeleton'), P('qrcode'), P('popconfirm'), P('result'), P('pagination')].join(''))}</div>`));

    // Windows and overlays
    const overlays = sec('Windows, dialogs and popups', 'Everything that floats over an app, shown on a dimmed desktop.', `<div style="width:100%;font-family:${T.font};color:${T.ink}">${grid(['window', 'headerbar', 'menubar', 'split', 'alert', 'dialog', 'menu', 'popover', 'tour', 'sidesheet', 'about', 'shortcuts', 'taboverview'].map(id => slot(id, '', 'background:rgba(0,0,0,.18);border-radius:18px;padding:16px')).join(''), 270)}</div>`, dark ? '#0b0a0f' : 'linear-gradient(135deg,#6d8fc7,#a678b8)');

    // Phones
    const phone = (inner, bg, fg) => `<div class="kphone"><div class="scr" style="background:${bg || T.win};color:${T.ink};font-family:${T.font}"><div style="display:flex;justify-content:space-between;padding:12px 24px 8px;font-size:14px;font-weight:700;color:${fg || T.ink}"><span>9:41</span><span style="display:flex;gap:4px">${ic('wifi', 16, fg || T.ink, { sw: 1.8, cap: 'round' })}${ic('battery', 16, fg || T.ink, { sw: 1.8, cap: 'round' })}</span></div>${inner}</div></div>`;
    const col = s => `<div style="display:flex;flex-direction:column;gap:12px;padding:8px 12px 16px">${s}</div>`;
    const yaad = phone(col(`${ttl('Photos', 'Ladakh trip \u00b7 412 items')}${slot('masonry')}${slot('image')}${slot('alphaidx')}${slot('actionbar')}${slot('tabbar')}${slot('fab')}`));
    const raagPhone = phone(col(`${ttl('Queue', 'Swipe a song or open its menu')}${slot('swipe')}${slot('bottomsheet')}${row(hero)}`));
    const lock = phone(`<div style="text-align:center;color:#fff;padding-top:30px"><div style="font:300 64px/1 ${T.font}">9:41</div><div style="font-size:14px;opacity:.85">Thursday, 17 December</div></div><div style="padding:24px 12px">${slot('liveact')}</div>`, 'linear-gradient(160deg,#241f31,#62a0ea 70%,#f5c211)', '#ffffff');
    const phones = sec('Yaad, Raag and the lock screen \u00b7 phone', 'Mobile layouts: photo grid, Orbit bar, sheets, swipes and the live activity.', yaad + raagPhone + lock);

    const parts = [found, raag, settings, panna, pickers, din, overlays, phones];
    const left = list().filter(x => !used.has(x.id));
    if (left.length) parts.push(sec('Also in your kit', 'Elements not placed on a screen yet.', `<div style="width:100%;color:${T.ink};font-family:${T.font}">${grid(left.map(x => P(x.id)).join(''))}</div>`));
    window.__kitLeft = left.map(x => x.id);
    return parts.join('');
  });

  const ids = Object.keys(CH); const picks = ids.filter(id => CH[id].kind === 'pick'); const rs = ids.filter(id => CH[id].kind === 'r');
  const pending = Object.keys(FIX).filter(id => S.picks[id] !== FIX[id]);
  const fixList = marks ? `<div class="kfix"><b>${picks.length || rs.length ? `${picks.length} pick fixes and ${rs.length} corner fixes` : 'No changes'}</b><ul>${picks.map(id => `<li><b>${esc(nm(id))}:</b> ${esc(CH[id].was)} \u2192 ${esc(CH[id].now)}. ${esc(WHY[id])}</li>`).join('')}${rs.length ? `<li><b>Corner rule:</b> controls are pills; floating surfaces (dialogs, sheets, menus, popovers, pickers) are 24 px; covers and photos are 16 px; other boxes use 8, 12 or 16 px. Changed on ${rs.length} elements: ${rs.map(id => esc(nm(id)) + ' ' + esc(CH[id].was.replace(' corners', '')) + '\u2192' + esc(CH[id].now.replace(' corners', ''))).join(', ')}. This goes in the stylesheet, not in your picks.</li>` : ''}<li><b>Platforms:</b> window buttons follow the system (left on macOS, right on Linux and Windows). On macOS, Taara apps also keep a small native menu bar (App, Edit, Window), because Mac users expect it.</li><li><b>Play All</b> uses Big capsule as the large button size.</li></ul>${pending.length ? `<button class="tbtn kbtn" id="kapply">Use these ${pending.length} fixes in my picks</button>` : '<span style="color:var(--ink2);font-size:14px">The pick fixes are already in your picks.</span>'}</div>` : '';
  return `<div class="kbar">${segBar()}
    <label class="kchk"><input type="checkbox" id="knames" ${KIT.names ? 'checked' : ''}> Show element names</label>
    <span style="color:var(--ink2);font-size:14px">${KIT.mode === 'final' ? 'Your picks with the fixes in place.' : KIT.mode === 'fix' ? 'Yellow dashed outlines mark what changed.' : 'Exactly what you picked, with no fixes.'} Use Preview light and dark at the top.</span></div>${fixList}${html}`;
};
}
