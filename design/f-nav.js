{
const R = H.r;
const frame = (t, inner, w, h) => `<div style="width:${w || 230}px;max-width:100%;${h ? `height:${h}px;` : ''}border-radius:12px;overflow:hidden;background:${t.view};box-shadow:0 0 0 1px ${t.sep};text-align:left;font-size:14px;position:relative">${inner}</div>`;
// Header-bar icon buttons: the picked icon button (34 px circle), flat unless asked.
const IB = (t, n, k) => iconBtn(Object.assign({}, opt('iconbtn'), { k: k || 'flat', gs: 20 }), t, n);

// Header bar
def('headerbar', [
  { n: 'Adwaita', k: 'flat', f: 'libadwaita AdwHeaderBar', d: 'Same colour as the window, centred title.' },
  { n: 'Raised', k: 'raised', f: 'GTK 3 era, KDE', d: 'Header a shade darker, with a line.' },
  { n: 'Large title', k: 'large', gk: 2, f: 'Apple large titles, HarmonyOS', d: 'Small bar, big title below that shrinks on scroll.' },
  { n: 'Left title', k: 'left', f: 'Windows 11, Material top app bar', d: 'Title at the left after the back button.' },
  { n: 'Accent bar', k: 'accent', f: 'Ant Design Pro, older Android', d: 'Header in the accent colour.' },
  { n: 'Dark bar', k: 'dark', f: 'IBM Carbon UI shell, Spotify' },
  { n: 'Glass', k: 'glass', gk: 3, f: 'macOS and iOS blurred bars', d: 'Content blurs under the bar.' },
  { n: 'Search in bar', k: 'search', f: 'Windows File Explorer, Material search bar', d: 'A search field is the title.' },
  { n: 'Tabs in bar', k: 'tabs', f: 'Chrome, Edge, GNOME Web' },
  { n: 'Floating capsules', k: 'capsule', gk: 2, f: 'iOS 26, visionOS', d: 'Buttons float in rounded groups.' },
  { n: 'Borderless', k: 'none', f: 'GNOME .flat header, Apple Music', d: 'No line; merges with the content.' }
], (o, t) => { const k = o.k; let bg = t.win, fg = t.ink, bb = `border-bottom:1px solid ${t.sep};`, title = `<b style="flex:1;text-align:center">Library</b>`;
  if (k === 'raised') bg = C.mix(t.win, t.ink, 0.06); if (k === 'accent') { bg = t.acc; fg = t.onAcc; bb = ''; } if (k === 'dark') { bg = '#161616'; fg = '#f4f4f4'; bb = ''; } if (k === 'none') bb = '';
  if (k === 'glass') { bg = C.rgba(t.view, 0.6); bb = `border-bottom:1px solid ${C.rgba(t.ink, 0.08)};backdrop-filter:blur(8px);`; }
  if (k === 'left') title = `<b style="flex:1">Library</b>`; if (k === 'search') title = `<span style="flex:1;margin:0 8px">${fieldHtml({ k: 'fill', r: 8, h: 26 }, t, `${t.i('search', 16, t.ink2)}<span style="color:${t.ink2};font-size:12px">Search</span>`).replace('width:210px', 'width:100%')}</span>`;
  if (k === 'tabs') title = `<span style="flex:1;display:flex;gap:4px;margin:0 8px">${['Library', 'Queue'].map((s, i) => `<span style="flex:1;padding:4px 8px;border-radius:8px;${i === 0 ? `background:${t.view};box-shadow:${t.sh(1) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(1)}` : `color:${t.ink2}`}">${s}</span>`).join('')}</span>`;
  const fgT = Object.assign({}, t, { ink: fg });
  const left = k === 'capsule' ? `<span style="display:flex;border-radius:999px;background:${t.view};box-shadow:0 1px 6px rgba(0,0,0,.15)">${IB(fgT, 'back')}</span>` : IB(fgT, k === 'left' || k === 'large' || k === 'none' ? 'back' : 'side');
  const right = k === 'capsule' ? `<span style="display:flex;border-radius:999px;background:${t.view};box-shadow:0 1px 6px rgba(0,0,0,.15)">${IB(fgT, 'search')}${IB(fgT, 'menu')}</span>` : `${IB(fgT, 'search')}${IB(fgT, 'menu')}`;
  const bar = `<div style="display:flex;align-items:center;gap:2px;height:44px;padding:0 8px;background:${k === 'capsule' ? 'transparent' : bg};color:${fg};${k === 'capsule' ? '' : bb}">${left}${k === 'large' || k === 'capsule' ? '<span style="flex:1"></span>' : title}${right}</div>`;
  const body = k === 'large' ? `<div style="padding:0 12px 8px;font-size:26px;font-weight:800">Library</div>` : '';
  const content = `<div style="padding:12px 12px;color:${t.ink2}">${k === 'glass' ? `<div style="height:40px;border-radius:8px;background:linear-gradient(135deg,#62a0ea,#c061cb)"></div>` : 'Rule Breakers<br>ML4U'}</div>`;
  return frame(t, k === 'glass' ? `<div style="position:relative"><div style="position:absolute;inset:0;top:30px;background:linear-gradient(135deg,#f5c211,#e66100)"></div><div style="position:relative">${bar}</div>${content}</div>` : bar + body + content); });

// Sidebar
const sideRows = [['home', 'Home', 0], ['music', 'Songs', 693], ['grid', 'Albums', 415], ['user', 'Artists', 282], ['heart', 'Favourites', 1]];
def('sidebar', [
  { n: 'Adwaita', k: 'neutral', r: 6, f: 'libadwaita AdwSidebar', d: 'Grey pill behind the selected row.' },
  { n: 'Accent fill', k: 'acc', r: 8, f: 'macOS Finder (focused), Windows', d: 'on_accent text on the ink fill.' },
  { n: 'Tinted', k: 'tint', r: 8, f: 'HarmonyOS, One UI' },
  { n: 'Accent bar', k: 'bar', r: 6, f: 'Windows 11 NavigationView', d: 'Small accent bar at the left of the selected row.' },
  { n: 'Pill tint', k: 'tint', r: 999, f: 'Material 3 navigation drawer' },
  { n: 'Navigation rail', k: 'rail', r: 16, f: 'Material 3 rail, Windows compact', d: 'Icons with small labels, very narrow.' },
  { n: 'Dark sidebar', k: 'dark', r: 6, f: 'IBM Carbon, Slack, Discord', d: 'Darker panel than the content.' },
  { n: 'Outline', k: 'outline', r: 8, d: 'Thin accent outline on the selected row.' },
  { n: 'Bold only', k: 'bold', r: 6, f: 'Apple Music, Notion', d: 'Selected row bold, accent icon.' },
  { n: 'Raised card', k: 'raised', r: 10, f: 'Arc browser, Things', d: 'Selected row lifts off as a card.' },
  { n: 'Square full width', k: 'square', r: 0, f: 'KDE Breeze, Ant Design Menu', d: 'Selection reaches both edges.' }
], (o, t) => { const k = o.k, dark = k === 'dark';
  const bg = dark ? '#1f1f24' : t.win, fg = dark ? '#f2f2f4' : t.ink, fg2 = dark ? '#a8a8b0' : t.ink2;
  if (k === 'rail') return frame(t, `<div style="display:flex"><div style="width:64px;background:${t.win};border-right:1px solid ${t.sep};padding:8px 0;display:flex;flex-direction:column;gap:8px;align-items:center">${sideRows.slice(0, 4).map(([i, s], j) => `<div style="text-align:center;font-size:12px;${j === 1 ? `color:${t.ink};font-weight:700` : `color:${t.ink2}`}"><span style="display:grid;place-items:center;width:44px;height:26px;border-radius:${R(o.r)};margin:0 auto 2px;${j === 1 ? `background:${t.tint}` : ''}">${t.i(i, 16, j === 1 ? t.accT : t.ink2)}</span>${s}</div>`).join('')}</div><div style="flex:1;padding:12px">Rule Breakers</div></div>`);
  const row = ([ic, s, n], j) => { const on = j === 1; let st = `display:flex;align-items:center;gap:8px;height:30px;padding:0 8px;margin:${k === 'square' ? '0' : '0 6px'};border-radius:${R(o.r)};position:relative;`; let ifg = fg2, tfg = fg;
    if (on) { if (k === 'neutral') st += `background:${t.fill};`; if (k === 'acc') { st += `background:${t.acc};`; ifg = tfg = t.onAcc; } if (k === 'tint') { st += `background:${t.tint};`; tfg = t.accT; ifg = t.accT; } if (k === 'bar') st += `background:${t.hover};`; if (k === 'dark') st += 'background:rgba(255,255,255,.12);'; if (k === 'outline') st += `box-shadow:inset 0 0 0 1.5px ${t.acc};`; if (k === 'bold') { st += 'font-weight:800;'; ifg = t.accT; } if (k === 'raised') st += `background:${t.view};box-shadow:${t.sh(1) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(1)};`; if (k === 'square') st += `background:${t.selBg};`; }
    return `<div style="${st}color:${tfg}">${on && k === 'bar' ? `<span style="position:absolute;left:0;top:8px;bottom:8px;width:3px;border-radius:2px;background:${t.acc}"></span>` : ''}${ic === 'home' ? t.i(ic, 16, ifg).replace(/stroke="[^"]+"/, `stroke="${ifg}"`) : ic && t.i(ic, 16, ifg)}<span style="flex:1">${s}</span>${n ? `<span style="font-size:12px;color:${on && k === 'acc' ? t.onAcc : fg2}">${n}</span>` : ''}</div>`; };
  return frame(t, `<div style="display:flex"><div style="width:150px;background:${bg};color:${fg};border-right:1px solid ${t.sep};padding:8px 0;display:flex;flex-direction:column;gap:2px"><div style="font-size:12px;color:${fg2};padding:2px 16px">Library</div>${sideRows.map(row).join('')}</div><div style="flex:1;padding:12px">Songs</div></div>`); });

// View switcher (top)
def('viewswitch', [
  { n: 'Adwaita', k: 'adw', f: 'libadwaita AdwViewSwitcher', d: 'Icon and label side by side; selected gets a grey fill.' },
  { n: 'Taara round', k: 'round', f: 'Taara toggle group as switcher' },
  { n: 'Underline', k: 'under', f: 'Windows Pivot, Material primary tabs, Ant Tabs' },
  { n: 'Stacked icon', k: 'stack', f: 'libadwaita narrow switcher, Windows', d: 'Icon above the label.' },
  { n: 'Accent pill', k: 'pill', f: 'HarmonyOS, One UI' },
  { n: 'Bold text', k: 'bold', f: 'Apple Music, App Store sections' },
  { n: 'Selector bar', k: 'sel', f: 'Windows SelectorBar', d: 'Short accent line under the text.' },
  { n: 'Boxed', k: 'box', f: 'Ant Design card tabs, Carbon contained tabs' },
  { n: 'Thick underline', k: 'thick', f: 'Material 3 secondary tabs, Carbon' },
  { n: 'Tinted pill', k: 'tint', f: 'Material-style tonal' }
], (o, t) => { const L = [['music', 'Songs'], ['grid', 'Albums'], ['user', 'Artists']];
  const it = ([i, s], j) => { const on = j === 0; let st = 'display:inline-flex;align-items:center;justify-content:center;gap:8px;font-size:14px;font-weight:600;'; let c = on ? t.ink : t.ink2;
    if (o.k === 'adw') st += `height:36px;padding:0 12px;border-radius:8px;${on ? `background:${t.fill};` : ''}`;
    if (o.k === 'round') return '';
    if (o.k === 'under' || o.k === 'sel' || o.k === 'thick') { st += `height:34px;padding:0 12px;${on ? `box-shadow:inset 0 -${o.k === 'thick' ? 3 : 2}px 0 ${t.acc};` : ''}`; if (on) c = t.accT; if (o.k === 'sel' && on) st = st.replace(/box-shadow:[^;]+;/, ''); }
    if (o.k === 'stack') st += 'flex-direction:column;gap:2px;font-size:12px;padding:4px 12px;';
    if (o.k === 'pill') st += `height:36px;padding:0 12px;border-radius:999px;${on ? `background:${t.acc};` : ''}`; if (o.k === 'pill' && on) c = t.onAcc;
    if (o.k === 'tint') st += `height:36px;padding:0 12px;border-radius:999px;${on ? `background:${t.tint};` : ''}`; if (o.k === 'tint' && on) c = t.accT;
    if (o.k === 'bold') st += `font-size:${on ? 15 : 14}px;font-weight:${on ? 800 : 500};padding:0 8px;`;
    if (o.k === 'box') st += `height:32px;padding:0 12px;border-radius:8px 6px 0 0;${on ? `background:${t.view};box-shadow:0 0 0 1px ${t.sep};` : `background:${t.fill};`}`;
    const sel = o.k === 'sel' && on ? `<span style="position:absolute;bottom:0;left:50%;margin-left:-8px;width:16px;height:3px;border-radius:2px;background:${t.acc}"></span>` : '';
    return `<span style="position:relative;${st}color:${c}">${['bold', 'under', 'thick', 'sel', 'box'].includes(o.k) ? '' : t.i(i, 16, c)}${s}${sel}</span>`; };
  if (o.k === 'round') return toggleHtml({ k: 'thumb', r: 999, h: 36 }, t, L.map(x => x[1]), 0);
  return `<div style="display:flex;gap:${o.k === 'box' ? 2 : 4}px;align-items:flex-end;${['under', 'thick', 'sel', 'box'].includes(o.k) ? `box-shadow:inset 0 -1px 0 ${t.sep};` : ''}">${L.map(it).join('')}</div>`; });

// Orbit bar (bottom tab bar)
def('tabbar', [
  { n: 'Adwaita', k: 'adw', f: 'libadwaita AdwViewSwitcherBar', d: 'Icon over label; selected gets a grey fill.' },
  { n: 'iOS', k: 'ios', f: 'Apple tab bar', d: 'Selected icon and label in accent.' },
  { n: 'Material 3', k: 'm3', f: 'Material 3 navigation bar', d: 'Pill indicator behind the icon.' },
  { n: 'HarmonyOS', k: 'ios', f: 'HarmonyOS tabs (bottom)' },
  { n: 'Floating capsule', k: 'float', gk: 2, f: 'iOS 26, One UI', d: 'Bar floats above content as a capsule.' },
  { n: 'Icons only', k: 'icon', f: 'Instagram, minimal apps' },
  { n: 'Top line', k: 'line', f: 'Older Android, Windows Phone', d: 'Accent line above the selected tab.' },
  { n: 'Accent pill', k: 'pill', f: 'One UI', d: 'Selected tab becomes a pill with its label.' },
  { n: 'Dark bar', k: 'dark', f: 'Spotify, YouTube Music' },
  { n: 'Dot under', k: 'dot', d: 'Small accent dot under the selected icon.' }
], (o, t) => { const L = [['home', 'Home'], ['search', 'Search'], ['grid', 'Library'], ['list', 'Playlists']]; const dark = o.k === 'dark';
  const it = ([i, s], j) => { const on = j === 2; const c = on ? (['ios', 'line', 'dot', 'icon'].includes(o.k) ? t.accT : dark ? '#fff' : t.ink) : dark ? '#9a9aa2' : t.ink2;
    const ind = o.k === 'm3' ? `display:grid;place-items:center;width:44px;height:24px;border-radius:12px;${on ? `background:${t.tint};` : ''}` : o.k === 'adw' ? `display:grid;place-items:center;width:44px;height:24px;border-radius:8px;${on ? `background:${t.fill};` : ''}` : 'display:grid;place-items:center;height:24px;';
    if (o.k === 'pill') return `<span style="display:inline-flex;align-items:center;gap:4px;height:30px;padding:0 ${on ? 12 : 6}px;border-radius:999px;${on ? `background:${t.acc};color:${t.onAcc};font-weight:700;font-size:12px;` : ''}">${t.i(i, 20, on ? t.onAcc : t.ink2)}${on ? s : ''}</span>`;
    return `<span style="display:flex;flex-direction:column;align-items:center;gap:1px;font-size:12px;font-weight:${on ? 700 : 500};color:${c};position:relative;${o.k === 'line' && on ? `box-shadow:inset 0 2px 0 ${t.acc};padding-top:4px;` : 'padding-top:4px;'}"><span style="${ind}">${t.i(i, 20, c)}</span>${o.k === 'icon' || o.k === 'dot' ? '' : s}${o.k === 'dot' && on ? `<span style="width:4px;height:4px;border-radius:50%;background:${t.acc};margin-top:2px"></span>` : ''}</span>`; };
  const bar = `<div style="display:flex;justify-content:space-around;align-items:center;padding:4px 4px 8px;${o.k === 'float' ? `margin:0 12px 12px;border-radius:999px;background:${t.view};box-shadow:${t.sh(2)};` : `background:${dark ? '#121212' : t.win};border-top:1px solid ${dark ? '#2a2a2a' : t.sep};`}">${L.map(it).join('')}</div>`;
  return frame(t, `<div style="height:76px;padding:12px;color:${t.ink2}">Library content</div>${bar}`, 240); });

// Document tabs
def('tabs', [
  { n: 'Adwaita', k: 'adw', f: 'libadwaita AdwTabBar', d: 'Selected tab gets a soft fill; tabs share the width.' },
  { n: 'Chrome', k: 'chrome', f: 'Chrome, Edge, Firefox', d: 'Selected tab joins the page below.' },
  { n: 'Safari', k: 'safari', f: 'Safari, macOS tab groups', d: 'Equal tabs in a grey strip; the open tab is raised.' },
  { n: 'Fluent', k: 'fluent', f: 'Windows TabView', d: 'Rounded top corners, selected one white.' },
  { n: 'Underline', k: 'under', f: 'VS Code, Ant Design editable tabs' },
  { n: 'Pills', k: 'pill', f: 'Arc, HarmonyOS', d: 'Each tab is a pill.' },
  { n: 'Boxed', k: 'box', f: 'KDE Breeze, Carbon' },
  { n: 'Accent top line', k: 'topline', f: 'VS Code, JetBrains', d: 'Accent line on top of the selected tab.' },
  { n: 'Square', k: 'square', f: 'IBM Carbon tabs' },
  { n: 'Tinted', k: 'tint', d: 'Selected tab in accent tint.' }
], (o, t) => { const T = ['Notes.md', 'Ideas.md', 'Budget.csv'];
  const it = (s, j) => { const on = j === 0; let st = `flex:1;display:flex;align-items:center;gap:8px;height:30px;padding:0 8px;font-size:12px;min-width:0;white-space:nowrap;overflow:hidden;`; const close = t.i('close', 12, t.ink2);
    if (o.k === 'adw') st += `border-radius:8px;${on ? `background:${t.fill};font-weight:700;` : ''}`;
    if (o.k === 'chrome') st += `border-radius:8px 8px 0 0;${on ? `background:${t.view};font-weight:700;` : ''}`;
    if (o.k === 'safari') st += `border-radius:8px;justify-content:center;${on ? `background:${t.view};box-shadow:${t.sh(1) === 'none' ? '0 1px 3px rgba(0,0,0,.15)' : t.sh(1)};font-weight:700;` : ''}`;
    if (o.k === 'fluent') st += `border-radius:8px 6px 0 0;${on ? `background:${t.view};box-shadow:0 0 0 1px ${t.sep};font-weight:600;` : ''}`;
    if (o.k === 'under') st += `${on ? `box-shadow:inset 0 -2px 0 ${t.acc};color:${t.accT};font-weight:700;` : ''}`;
    if (o.k === 'pill') st += `border-radius:999px;${on ? `background:${t.acc};color:${t.onAcc};font-weight:700;` : `background:${t.fill};`}`;
    if (o.k === 'box') st += `box-shadow:inset 0 0 0 1px ${t.sep};${on ? `background:${t.view};font-weight:700;` : `background:${t.fill};`}`;
    if (o.k === 'topline') st += `${on ? `background:${t.view};box-shadow:inset 0 2px 0 ${t.acc};font-weight:700;` : ''}`;
    if (o.k === 'square') st += `${on ? `background:${t.view};box-shadow:inset 0 2px 0 ${t.acc};font-weight:700;` : `background:${t.fill};box-shadow:inset -1px 0 0 ${t.sep};`}`;
    if (o.k === 'tint') st += `border-radius:8px;${on ? `background:${t.tint};color:${t.accT};font-weight:700;` : ''}`;
    return `<span style="${st}"><span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;text-align:center">${s}</span>${on ? close : ''}</span>`; };
  return frame(t, `<div style="display:flex;gap:${['pill', 'adw', 'tint'].includes(o.k) ? 4 : o.k === 'safari' ? 2 : 0}px;padding:${['pill', 'adw', 'tint', 'safari'].includes(o.k) ? '6px' : '6px 6px 0'};background:${o.k === 'safari' ? t.fill : t.win};${['safari', 'pill', 'adw', 'tint'].includes(o.k) ? `border-bottom:1px solid ${t.sep};` : ''}">${T.map(it).join('')}<span style="display:grid;place-items:center;width:26px">${t.i('plus', 16, t.ink2)}</span></div><div style="height:50px;padding:12px;color:${t.ink2}">Notes.md</div>`, 250); });

// Tab overview
def('taboverview', [
  { n: 'Adwaita', k: 'grid', r: 12, f: 'libadwaita AdwTabOverview', d: 'Grid of tab thumbnails with titles.' },
  { n: 'Safari', k: 'grid', r: 10, title: 'below', f: 'Safari tab overview' },
  { n: 'Stack', k: 'stack', r: 14, f: 'iOS app switcher', d: 'Cards overlap in a stack.' },
  { n: 'List', k: 'list', r: 10, f: 'Firefox mobile list view' },
  { n: 'Large cards', k: 'grid', r: 18, big: 1, f: 'Chrome Android' },
  { n: 'Accent selected', k: 'grid', r: 12, acc: 1, d: 'Current tab outlined in accent.' },
  { n: 'Square', k: 'grid', r: 0, f: 'IBM Carbon' },
  { n: 'Carousel', k: 'carousel', r: 16, f: 'HarmonyOS multitasking' },
  { n: 'Compact', k: 'grid', r: 8, small: 1, d: 'Three across.' },
  { n: 'Shadowed', k: 'grid', r: 12, shadow: 1, f: 'macOS Mission Control' }
], (o, t) => { const arts = ['a', 'b', 'c', 'd']; const tile = (a, i, w, h) => `<div style="width:${w}px"><div style="height:${h}px;border-radius:${R(o.r)};overflow:hidden;${o.acc && i === 0 ? `box-shadow:0 0 0 2px ${t.acc};` : o.shadow ? `box-shadow:${t.sh(2) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(2)};` : `box-shadow:0 0 0 1px ${t.sep};`}">${H.art(a, `height:100%`)}</div><div style="font-size:12px;margin-top:4px;${o.title === 'below' ? 'text-align:center;' : ''}white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${['Notes', 'Ideas', 'Budget', 'Peti'][i]}</div></div>`;
  if (o.k === 'stack') return `<div style="position:relative;width:200px;height:110px">${arts.slice(0, 3).map((a, i) => `<div style="position:absolute;left:${i * 40}px;top:${i * 8}px;width:110px;height:90px;border-radius:${R(o.r)};overflow:hidden;box-shadow:0 4px 14px rgba(0,0,0,.25)">${H.art(a, 'height:100%')}</div>`).join('')}</div>`;
  if (o.k === 'list') return `<div style="width:200px;display:flex;flex-direction:column;gap:8px">${arts.slice(0, 3).map((a, i) => `<div style="display:flex;gap:8px;align-items:center;padding:4px;border-radius:${R(o.r)};background:${t.view};box-shadow:0 0 0 1px ${t.sep};font-size:12px">${H.art(a, `width:34px;height:26px;border-radius:${Math.min(o.r, 6)}px`)}${['Notes', 'Ideas', 'Budget'][i]}<span style="margin-left:auto">${t.i('close', 12, t.ink2)}</span></div>`).join('')}</div>`;
  if (o.k === 'carousel') return `<div style="display:flex;gap:8px;align-items:center">${tile('b', 1, 60, 90)}${tile('a', 0, 80, 120)}${tile('c', 2, 60, 90)}</div>`;
  const c = o.small ? 3 : 2, w = o.big ? 96 : o.small ? 60 : 86;
  return `<div style="display:grid;grid-template-columns:repeat(${c},${w}px);gap:12px">${arts.slice(0, c === 3 ? 3 : 4).map((a, i) => tile(a, i, w, Math.round(w * 0.7))).join('')}</div>`; });

// Breadcrumb
def('breadcrumb', [
  { n: 'Slashes', k: 'slash', f: 'Ant Design Breadcrumb, Carbon' },
  { n: 'Chevrons', k: 'chev', f: 'Windows BreadcrumbBar, Material' },
  { n: 'Path bar buttons', k: 'btns', f: 'GNOME Files path bar', d: 'Each folder is a button.' },
  { n: 'macOS path control', k: 'mac', f: 'Apple path control', d: 'Folder icons with small arrows.' },
  { n: 'Pills', k: 'pills', f: 'HarmonyOS, TDesign', d: 'Each level is a chip.' },
  { n: 'Arrows', k: 'arrow', f: 'Classic wizards, SAP Fiori', d: 'Chevron-shaped segments.' },
  { n: 'Accent current', k: 'chev', acc: 1, d: 'Last level in accent.' },
  { n: 'Collapsed', k: 'collapse', f: 'Windows BreadcrumbBar overflow', d: 'Middle levels hide behind dots.' },
  { n: 'Linked buttons', k: 'linked', f: 'GNOME Files (older), KDE Dolphin' },
  { n: 'Underlined links', k: 'links', f: 'Web documentation sites' }
], (o, t) => { const P = ['Home', 'Music', 'Powfu', 'Poems'];
  if (o.k === 'btns' || o.k === 'linked') return `<div style="display:inline-flex;gap:${o.k === 'btns' ? 4 : 0}px">${P.map((s, i) => `<span style="display:inline-flex;align-items:center;gap:4px;height:30px;padding:0 12px;font-size:14px;font-weight:${i === 3 ? 700 : 500};background:${i === 3 ? C.mix(t.fill, t.ink, 0.1) : t.fill};border-radius:${o.k === 'btns' ? '8px' : i === 0 ? '8px 0 0 8px' : i === 3 ? '0 8px 8px 0' : '0'};${o.k === 'linked' && i ? `box-shadow:inset 1px 0 0 ${C.rgba(t.ink, 0.12)};` : ''}">${i === 0 ? t.i('home', 16, t.ink) : ''}${i ? s : ''}</span>`).join('')}</div>`;
  if (o.k === 'pills') return `<nav aria-label="Breadcrumb" style="display:flex;gap:4px;align-items:center;flex-wrap:wrap">${P.map((s, i) => i === 3 ? `<span aria-current="page" style="padding:0 8px;font-size:14px;font-weight:700;color:${t.ink}">${s}</span>` : chipHtml({ k: 'tint', r: 999, h: 34 }, t, s, false)).join(t.i('chev', 16, t.ink2))}</nav>`;
  if (o.k === 'arrow') return `<div style="display:flex">${P.slice(1).map((s, i) => `<span style="display:inline-flex;align-items:center;height:28px;padding:0 16px 0 ${i ? 18 : 10}px;margin-left:${i ? -8 : 0}px;font-size:12px;font-weight:600;background:${i === 2 ? t.acc : C.mix(t.fill, t.ink, i * 0.06)};color:${i === 2 ? t.onAcc : t.ink};clip-path:polygon(0 0,calc(100% - 9px) 0,100% 50%,calc(100% - 9px) 100%,0 100%${i ? ',9px 50%' : ''})">${s}</span>`).join('')}</div>`;
  const sep = o.k === 'slash' ? `<span style="color:${t.ink2}">/</span>` : t.i('chev', 16, t.ink2);
  const parts = o.k === 'collapse' ? ['Home', '\u2026', 'Poems'] : P;
  return `<div style="display:flex;gap:8px;align-items:center;font-size:14px;flex-wrap:wrap">${parts.map((s, i, a) => { const last = i === a.length - 1; return `<span style="display:inline-flex;align-items:center;gap:4px;${last ? `font-weight:700;${o.acc ? `color:${t.accT};` : ''}` : `color:${o.k === 'links' ? t.accT : t.ink2};${o.k === 'links' ? 'text-decoration:underline;' : ''}`}">${o.k === 'mac' ? t.i('folder', 16, last ? t.accT : t.ink2) : ''}${s}</span>`; }).join(sep)}</div>`; });

// Back navigation
def('backnav', [
  { n: 'Back icon', k: 'icon', f: 'libadwaita AdwNavigationView', d: 'Arrow only, page title centred.' },
  { n: 'Back with label', k: 'label', f: 'iOS', d: 'Arrow plus the previous page\u2019s name in accent.' },
  { n: 'Fluent', k: 'fluent', f: 'Windows NavigationView', d: 'Arrow in the title bar corner.' },
  { n: 'Material', k: 'm3', f: 'Material 3 top app bar', d: 'Arrow and title at the left.' },
  { n: 'Circle button', k: 'circle', f: 'HarmonyOS, One UI', d: 'Arrow in a grey circle.' },
  { n: 'Close for sheets', k: 'close', f: 'Dialogs on every platform', d: 'Uses X when the page is a sheet.' },
  { n: 'Breadcrumb back', k: 'crumb', f: 'Carbon, Fiori', d: 'Previous page shown as a link.' },
  { n: 'Pill', k: 'pill', f: 'iOS 26, visionOS', d: 'Floating rounded back button.' },
  { n: 'Accent arrow', k: 'accicon', d: 'Arrow in the accent colour.' },
  { n: 'Swipe hint', k: 'swipe', f: 'iOS and libadwaita swipe back', d: 'Edge swipe goes back too.' }
], (o, t) => { const bar = (l, title, c) => `<div style="display:flex;align-items:center;gap:8px;height:42px;padding:0 8px;background:${t.win};border-bottom:1px solid ${t.sep}">${l}<b style="flex:1;${c ? 'text-align:center;margin-right:30px;' : ''}">${title}</b></div>`;
  const B = { icon: IB(t, 'back'), label: `<span style="display:inline-flex;align-items:center;color:${t.accT};font-weight:500">${t.i('back', 20, t.accT)}Albums</span>`, fluent: IB(t, 'back'), m3: IB(t, 'back'), circle: iconBtn({ k: 'neutral', r: 999, s: 34 }, t, 'back'), close: iconBtn({ k: 'neutral', r: 999, s: 28 }, t, 'close'), crumb: `<span style="color:${t.accT};text-decoration:underline">Albums</span><span style="color:${t.ink2}">/</span>`, pill: `<span style="display:inline-flex;align-items:center;height:30px;padding:0 12px;border-radius:999px;background:${t.view};box-shadow:0 2px 8px rgba(0,0,0,.18)">${t.i('back', 16, t.ink)}</span>`, accicon: t.i('back', 20, t.accT), swipe: IB(t, 'back') };
  const centred = ['icon', 'label', 'close', 'pill', 'accicon', 'swipe', 'circle'].includes(o.k);
  const sw = o.k === 'swipe' ? `<div style="position:absolute;left:0;top:42px;bottom:0;width:22px;background:linear-gradient(90deg,${C.rgba(t.acc, 0.35)},transparent)"></div>` : '';
  return frame(t, bar(B[o.k], 'Poems of the Past', centred) + `<div style="height:50px;padding:12px;color:${t.ink2}">12 songs</div>${sw}`); });

// Page indicator
def('pageind', [
  { n: 'Dots', k: 'dot', f: 'libadwaita CarouselIndicatorDots, iOS page control' },
  { n: 'Lines', k: 'line', f: 'libadwaita CarouselIndicatorLines' },
  { n: 'Pill active', k: 'pill', f: 'Material, HarmonyOS Swiper', d: 'Current page is a stretched pill.' },
  { n: 'Pips', k: 'pips', f: 'Windows PipsPager', d: 'Dots with arrows.' },
  { n: 'Numbers', k: 'num', f: 'Photo viewers', d: '3 / 8' },
  { n: 'Progress line', k: 'prog', f: 'Instagram stories', d: 'Segments fill as you go.' },
  { n: 'Accent dots', k: 'dot', acc: 1, d: 'Current dot in accent.' },
  { n: 'Ring dots', k: 'ring', d: 'Empty rings, filled current.' },
  { n: 'Large dots', k: 'dot', big: 1, f: 'Onboarding screens' },
  { n: 'Fading dots', k: 'fade', f: 'iOS with many pages', d: 'Far dots get smaller.' }
], (o, t) => { const n = 6, cur = 2; const c = o.acc ? t.acc : t.ink, off = t.edge;
  if (o.k === 'num') return `<span style="padding:4px 12px;border-radius:999px;background:rgba(0,0,0,.55);color:#fff;font-size:14px;font-weight:700">3 / 8</span>`;
  if (o.k === 'prog') return `<div style="display:flex;gap:4px;width:200px">${Array.from({ length: n }, (_, i) => `<span style="flex:1;height:3px;border-radius:2px;background:${i < cur ? c : i === cur ? `linear-gradient(90deg,${c} 40%,${off} 40%)` : off}"></span>`).join('')}</div>`;
  const s = o.big ? 10 : 7; const dots = Array.from({ length: n }, (_, i) => { const on = i === cur; const fade = o.k === 'fade' ? Math.max(0.4, 1 - Math.abs(i - cur) * 0.2) : 1;
    if (o.k === 'line') return `<span style="width:${on ? 28 : 18}px;height:3px;border-radius:2px;background:${on ? c : off}"></span>`;
    if (o.k === 'pill') return `<span style="width:${on ? 20 : s}px;height:${s}px;border-radius:${s}px;background:${on ? t.acc : off}"></span>`;
    if (o.k === 'ring') return `<span style="width:${s + 1}px;height:${s + 1}px;border-radius:50%;${on ? `background:${c}` : `box-shadow:inset 0 0 0 1.5px ${C.rgba(t.ink, 0.45)}`}"></span>`;
    return `<span style="width:${s * fade}px;height:${s * fade}px;border-radius:50%;background:${on ? c : off}"></span>`; }).join('');
  return `<div style="display:flex;gap:8px;align-items:center">${o.k === 'pips' ? t.i('back', 16, t.ink2) : ''}${dots}${o.k === 'pips' ? t.i('chev', 16, t.ink2) : ''}</div>`; });

// Pagination
def('pagination', [
  { n: 'Ant', k: 'box', r: 6, f: 'Ant Design Pagination', d: 'Outlined current page.' },
  { n: 'Accent current', k: 'acc', r: 6, f: 'TDesign, Arco' },
  { n: 'Circles', k: 'acc', r: 999, f: 'Material, HarmonyOS' },
  { n: 'Simple', k: 'simple', f: 'Ant Design simple mode', d: 'Previous, page 3 of 12, next.' },
  { n: 'Carbon bar', k: 'carbon', r: 0, f: 'IBM Carbon pagination', d: 'Items per page and page select.' },
  { n: 'Text only', k: 'text', f: 'Search engines', d: 'Current page bold.' },
  { n: 'Tinted', k: 'tint', r: 8, d: 'Current page tinted.' },
  { n: 'Load more', k: 'more', r: 999, f: 'Apple, GNOME', d: 'One button at the end instead of pages.' },
  { n: 'Linked', k: 'linked', r: 8, f: 'Bootstrap, KDE' },
  { n: 'Fluent', k: 'fluent', r: 4, f: 'Windows', d: 'Arrows and a page number box.' }
], (o, t) => { const P = ['1', '2', '3', '4', '\u2026', '12'], cur = 2;
  if (o.k === 'simple' || o.k === 'fluent') return `<div style="display:flex;gap:8px;align-items:center;font-size:14px">${iconBtn({ k: o.k === 'fluent' ? 'flat' : 'neutral', r: o.r || 8, s: 30 }, t, 'back')}<span>Page ${o.k === 'fluent' ? `<span style="display:inline-block;padding:4px 12px;border-radius:4px;box-shadow:inset 0 0 0 1px ${t.sep}">3</span>` : '<b>3</b>'} of 12</span>${iconBtn({ k: o.k === 'fluent' ? 'flat' : 'neutral', r: o.r || 8, s: 30 }, t, 'chev')}</div>`;
  if (o.k === 'carbon') return `<div style="display:flex;align-items:center;font-size:12px;background:${t.fill};width:230px;height:40px;box-shadow:inset 0 1px 0 ${t.sep}"><span style="padding:0 12px;flex:1">21\u201330 of 120 items</span><span style="padding:0 12px;box-shadow:inset 1px 0 0 ${t.sep};height:100%;display:flex;align-items:center">3 ${t.i('down', 12, t.ink2)}</span><span style="width:40px;height:100%;display:grid;place-items:center;box-shadow:inset 1px 0 0 ${t.sep}">${t.i('back', 16, t.ink)}</span><span style="width:40px;height:100%;display:grid;place-items:center;box-shadow:inset 1px 0 0 ${t.sep}">${t.i('chev', 16, t.ink)}</span></div>`;
  if (o.k === 'more') return btnHtml({ k: 'fill', r: o.r, h: 36 }, t, 'sec', 'Show more songs');
  const it = (s, i) => { const on = i === cur; let st = `display:inline-grid;place-items:center;min-width:34px;height:34px;padding:0 4px;font-size:14px;border-radius:${R(o.r ?? 6)};`;
    if (o.k === 'box') st += on ? `box-shadow:inset 0 0 0 1px ${t.acc};color:${t.accT};font-weight:700;` : '';
    if (o.k === 'acc') st += on ? `background:${t.acc};color:${t.onAcc};font-weight:700;` : '';
    if (o.k === 'tint') st += on ? `background:${t.tint};color:${t.accT};font-weight:700;` : '';
    if (o.k === 'text') st += on ? 'font-weight:800;text-decoration:underline;' : `color:${t.accT};`;
    if (o.k === 'linked') st += `border-radius:0;box-shadow:inset 0 0 0 1px ${t.sep};margin-left:-1px;${on ? `background:${t.acc};color:${t.onAcc};` : ''}`;
    return `<span style="${st}">${s}</span>`; };
  return `<div style="display:flex;gap:${o.k === 'linked' ? 0 : 4}px;align-items:center">${iconBtn({ k: 'flat', r: 999, s: 34 }, t, 'back')}${P.map(it).join('')}${iconBtn({ k: 'flat', r: 999, s: 34 }, t, 'chev')}</div>`; });

// Steps
def('steps', [
  { n: 'Numbered circles', k: 'num', f: 'Ant Design Steps, Material stepper' },
  { n: 'Dots and line', k: 'dot', f: 'Ant Design dot style, HarmonyOS' },
  { n: 'Carbon', k: 'carbon', f: 'IBM Carbon progress indicator', d: 'Line on top, labels below.' },
  { n: 'Arrows', k: 'arrow', f: 'SAP Fiori wizard' },
  { n: 'Check marks', k: 'check', f: 'Windows setup, Apple onboarding', d: 'Done steps show a check.' },
  { n: 'Vertical', k: 'vert', f: 'Ant vertical steps, order tracking' },
  { n: 'Segments', k: 'seg', f: 'iOS onboarding', d: 'A bar split into steps.' },
  { n: 'Text count', k: 'count', f: 'GNOME Initial Setup', d: 'Step 2 of 4, no graphic.' },
  { n: 'Tinted pills', k: 'pill', d: 'Each step is a pill.' },
  { n: 'Square', k: 'num', sq: 1, f: 'Carbon-inspired' }
], (o, t) => { const S2 = ['Import', 'Sort', 'Review', 'Done'], cur = 1;
  if (o.k === 'count') return `<div style="text-align:center"><div style="font-size:14px;color:${t.ink2}">Step 2 of 4</div><b style="font-size:16px">Sort payments</b></div>`;
  if (o.k === 'seg') return `<div style="width:220px"><div style="display:flex;gap:4px">${S2.map((_, i) => `<span style="flex:1;height:5px;border-radius:4px;background:${i <= cur ? t.acc : C.rgba(t.ink, 0.15)}"></span>`).join('')}</div><div style="font-size:12px;margin-top:8px">Sort</div></div>`;
  if (o.k === 'pill') return `<div style="display:flex;gap:4px;flex-wrap:wrap">${S2.map((s, i) => chipHtml({ k: i === cur ? 'acc' : 'tint', r: 999, h: 26 }, t, s, i <= cur)).join('')}</div>`;
  if (o.k === 'arrow') return `<div style="display:flex">${S2.map((s, i) => `<span style="display:inline-flex;align-items:center;height:28px;padding:0 12px 0 ${i ? 16 : 10}px;margin-left:${i ? -8 : 0}px;font-size:12px;font-weight:600;background:${i === cur ? t.acc : i < cur ? t.tint : t.fill};color:${i === cur ? t.onAcc : t.ink};clip-path:polygon(0 0,calc(100% - 8px) 0,100% 50%,calc(100% - 8px) 100%,0 100%${i ? ',8px 50%' : ''})">${s}</span>`).join('')}</div>`;
  if (o.k === 'vert') return `<div style="text-align:left">${S2.map((s, i) => `<div style="display:flex;gap:8px;align-items:flex-start"><div style="display:flex;flex-direction:column;align-items:center"><span style="width:18px;height:18px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:700;${i < cur ? `background:${t.acc};color:${t.onAcc}` : i === cur ? `box-shadow:inset 0 0 0 2px ${t.acc};color:${t.accT}` : `box-shadow:inset 0 0 0 1.5px ${t.sep};color:${t.ink2}`}">${i < cur ? ic('check', 11, t.onAcc, { sw: 3, cap: 'round' }) : i + 1}</span>${i < 3 ? `<span style="width:2px;height:12px;background:${i < cur ? t.acc : t.sep}"></span>` : ''}</div><span style="font-size:12px;${i === cur ? 'font-weight:700' : ''}">${s}</span></div>`).join('')}</div>`;
  if (o.k === 'carbon') return `<div style="display:flex;gap:4px;width:230px">${S2.map((s, i) => `<div style="flex:1;font-size:12px"><span style="display:block;height:2px;background:${i <= cur ? t.acc : t.sep};margin-bottom:8px"></span><span style="display:flex;gap:4px;align-items:center">${i < cur ? t.i('ok', 12, t.accT) : `<span style="width:10px;height:10px;border-radius:50%;box-shadow:inset 0 0 0 1.5px ${i === cur ? t.acc : t.ink2}"></span>`}${s}</span></div>`).join('')}</div>`;
  const node = i => { const done = i < cur, now = i === cur; const s = o.k === 'dot' ? 10 : 22; const rr = o.sq ? '4px' : '50%';
    if (o.k === 'dot') return `<span style="width:${s}px;height:${s}px;border-radius:50%;background:${i <= cur ? t.acc : C.rgba(t.ink, 0.2)};${now ? `box-shadow:0 0 0 4px ${t.tint};` : ''}"></span>`;
    return `<span style="width:${s}px;height:${s}px;border-radius:${rr};display:grid;place-items:center;font-size:12px;font-weight:700;${done || now ? `background:${t.acc};color:${t.onAcc}` : `box-shadow:inset 0 0 0 1.5px ${t.sep};color:${t.ink2}`}">${done && o.k === 'check' ? ic('check', 12, t.onAcc, { sw: 3, cap: 'round' }) : i + 1}</span>`; };
  return `<div style="display:flex;align-items:flex-start;width:230px">${S2.map((s, i) => `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;position:relative;font-size:12px;${i === cur ? 'font-weight:700' : `color:${t.ink2}`}">${i ? `<span style="position:absolute;top:${o.k === 'dot' ? 4 : 10}px;right:50%;width:100%;height:2px;background:${i <= cur ? t.acc : t.sep};z-index:0"></span>` : ''}<span style="position:relative;z-index:1">${node(i)}</span>${s}</div>`).join('')}</div>`; });

// Menu bar
def('menubar', [
  { n: 'None', k: 'none', f: 'GNOME, most modern apps', d: 'No menu bar; menus live in the header bar.' },
  { n: 'Classic', k: 'classic', f: 'GtkPopoverMenuBar, KDE, Windows', d: 'Text menus under the title bar.' },
  { n: 'macOS global', k: 'mac', f: 'Apple menu bar', d: 'Menus at the top of the screen. GNOME Shell doesn\u2019t do this.', gk: 3 },
  { n: 'Hover boxes', k: 'hover', f: 'Windows 11 MenuBar', d: 'Open menu gets a rounded box.' },
  { n: 'In header bar', k: 'inhb', f: 'GNOME Builder, VS Code', d: 'Menu words inside the header bar.' },
  { n: 'Accent open', k: 'acc', d: 'Open menu in accent.' },
  { n: 'Compact', k: 'compact', f: 'Pro tools, KDE dense', d: 'Small text, tight spacing.' },
  { n: 'Hamburger only', k: 'ham', f: 'Firefox, Chrome', d: 'One menu button holds everything.' },
  { n: 'Underline open', k: 'under', d: 'Open menu underlined.' },
  { n: 'Dark bar', k: 'dark', f: 'IBM Carbon UI shell' }
], (o, t) => { const M = ['File', 'Edit', 'View', 'Help'];
  if (o.k === 'none') return frame(t, `<div style="display:flex;align-items:center;height:40px;padding:0 8px;background:${t.win};border-bottom:1px solid ${t.sep}">${IB(t, 'plus')}<b style="flex:1;text-align:center">Panna</b>${IB(t, 'menu')}</div><div style="height:40px"></div>`);
  if (o.k === 'ham') return frame(t, `<div style="display:flex;align-items:center;height:40px;padding:0 8px;background:${t.win};border-bottom:1px solid ${t.sep}"><b style="flex:1;padding-left:8px">Panna</b>${IB(t, 'menu', 'neutral')}</div><div style="height:40px"></div>`);
  const dark = o.k === 'dark'; const it = (s, i) => { const on = i === 1; let st = `padding:4px 8px;border-radius:8px;font-size:${o.k === 'compact' ? 12 : 13}px;`;
    if (on) { if (o.k === 'acc' || o.k === 'mac') st += `background:${t.acc};color:${t.onAcc};`; else if (o.k === 'under') st += `box-shadow:inset 0 -2px 0 ${t.acc};border-radius:0;`; else st += `background:${dark ? 'rgba(255,255,255,.15)' : C.rgba(t.ink, 0.1)};`; }
    return `<span style="${st}">${s}</span>`; };
  const bar = `<div style="display:flex;align-items:center;gap:${o.k === 'compact' ? 0 : 2}px;height:${o.k === 'mac' ? 24 : 30}px;padding:0 4px;background:${dark ? '#161616' : o.k === 'mac' ? C.rgba(t.view, 0.8) : t.win};color:${dark ? '#f4f4f4' : t.ink};border-bottom:1px solid ${t.sep}">${o.k === 'mac' ? `<b style="padding:0 8px">Panna</b>` : ''}${o.k === 'inhb' ? IB(t, 'side') : ''}${M.map(it).join('')}${o.k === 'inhb' ? `<b style="flex:1;text-align:center">Panna</b>${IB(t, 'search')}` : ''}</div>`;
  return frame(t, (o.k === 'classic' || o.k === 'hover' || o.k === 'acc' || o.k === 'under' || o.k === 'compact' ? `<div style="height:26px;display:flex;align-items:center;justify-content:center;background:${t.win};font-weight:700;font-size:12px">Panna</div>` : '') + bar + `<div style="height:40px"></div>`); });

// Action bar
def('actionbar', [
  { n: 'Adwaita', k: 'adw', f: 'GtkActionBar, libadwaita bottom bar', d: 'Bottom bar with buttons at both ends.' },
  { n: 'Fluent command bar', k: 'fluent', f: 'Windows CommandBar', d: 'Icons with labels, overflow dots.' },
  { n: 'Material bottom app bar', k: 'm3', f: 'Material 3 bottom app bar' },
  { n: 'iOS toolbar', k: 'ios', f: 'Apple toolbar', d: 'Icon buttons spread across, accent icons.' },
  { n: 'Floating', k: 'float', gk: 2, f: 'iOS 26, Notes apps', d: 'Rounded bar floating above content.' },
  { n: 'Selection bar', k: 'sel', f: 'Gmail, GNOME Files selection', d: 'Shows count and actions when items are selected.' },
  { n: 'Text buttons', k: 'text', f: 'Dialog footers, KDE' },
  { n: 'Dark', k: 'dark', f: 'Carbon, photo editors' },
  { n: 'Accent strip', k: 'accent', d: 'Bar in the accent colour.' },
  { n: 'Labels below icons', k: 'stack', f: 'HarmonyOS toolbar, One UI' }
], (o, t) => { const ac = [['trash', 'Delete'], ['copy', 'Copy'], ['heart', 'Favourite'], ['more', 'More']];
  let bg = t.win, fg = t.ink, st = `border-top:1px solid ${t.sep};`;
  if (o.k === 'dark') { bg = '#1f1f24'; fg = '#f2f2f4'; st = ''; } if (o.k === 'accent') { bg = t.acc; fg = t.onAcc; st = ''; } if (o.k === 'float') { bg = t.view; st = `margin:0 12px 12px;border-radius:999px;box-shadow:${t.sh(2)};`; } if (o.k === 'm3') bg = C.mix(t.view, t.acc, t.mode === 'dark' ? 0.12 : 0.06);
  const T = Object.assign({}, t, { ink: fg });
  let inner;
  if (o.k === 'fluent' || o.k === 'stack') inner = ac.map(([i, s]) => `<span style="display:flex;${o.k === 'stack' ? 'flex-direction:column;' : ''}align-items:center;gap:4px;font-size:${o.k === 'stack' ? 10 : 12}px;padding:4px 8px">${t.i(i, 16, fg)}${o.k === 'fluent' && i === 'more' ? '' : s}</span>`).join('');
  else if (o.k === 'sel') inner = `<b style="flex:1;padding-left:8px">3 selected</b>${['trash', 'copy', 'heart'].map(n => IB(T, n)).join('')}`;
  else if (o.k === 'text') inner = `<span style="flex:1"></span>${btnHtml({ k: 'ghost', h: 30 }, t, 'sec', 'Cancel')}${btnHtml({ k: 'ghost', h: 30 }, t, 'pri', 'Save')}`;
  else if (o.k === 'adw') inner = `${btnHtml({ k: 'fill', h: 30, r: 8 }, t, 'sec', 'Cancel')}<span style="flex:1"></span>${btnHtml({ k: 'fill', h: 30, r: 8 }, t, 'pri', 'Import')}`;
  else if (o.k === 'm3') inner = `${['trash', 'copy', 'heart'].map(n => IB(T, n)).join('')}<span style="flex:1"></span><span style="width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:${t.tint}">${t.i('edit', 20, t.accT)}</span>`;
  else if (o.k === 'float') inner = `<b style="padding:0 8px 0 10px;font-size:14px">3 selected</b><span style="flex:1"></span>${[['copy', 'Copy'], ['more', 'More']].map(([i, l]) => `<span title="${l}" aria-label="${l}">${IB(T, i)}</span>`).join('')}<span title="Delete" aria-label="Delete">${IB(Object.assign({}, T, { ink: t.red }), 'trash')}</span>`;
  else inner = ac.map(([i]) => o.k === 'ios' ? `<span style="padding:8px">${t.i(i, 20, o.k === 'ios' ? t.accT : fg)}</span>` : IB(T, i)).join('');
  return frame(t, `<div style="height:60px;padding:12px;color:${t.ink2}">Photos</div><div style="display:flex;align-items:center;justify-content:${['ios', 'fluent', 'stack', 'float', 'dark', 'accent'].includes(o.k) ? 'space-around' : 'flex-start'};gap:4px;min-height:44px;padding:4px 8px;background:${bg};color:${fg};${st}">${inner}</div>`); });

// Alphabet index
def('alphaidx', [
  { n: 'iOS strip', k: 'strip', f: 'Apple contacts, HarmonyOS AlphabetIndexer', d: 'Letters down the right edge.' },
  { n: 'Bubble', k: 'bubble', f: 'Android contacts', d: 'Big letter bubble while dragging.' },
  { n: 'Accent current', k: 'acc', f: 'HarmonyOS', d: 'Current letter in an accent circle.' },
  { n: 'Section headers', k: 'headers', f: 'GNOME Contacts', d: 'Sticky letter headers, no strip.' },
  { n: 'Letter grid', k: 'grid', f: 'Windows semantic zoom', d: 'Tap a header to see all letters.' },
  { n: 'Dots between', k: 'dots', f: 'iOS when short on space' },
  { n: 'Scrubber', k: 'scrub', f: 'Taara Yaad timeline', d: 'Thin bar with a label bubble.' },
  { n: 'Chips row', k: 'chips', d: 'Letters as chips across the top.' },
  { n: 'Large strip', k: 'strip', big: 1, f: 'Touch screens' },
  { n: 'Ink', k: 'acc', ink: 1, d: 'Current letter in a text-colour circle.' }
], (o, t) => { const L = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#'.split('');
  const list = `<div style="flex:1;padding:8px 12px">${['Aarav', 'Aditi', 'Bina'].map((s, i) => `${i === 2 || i === 0 ? `<div style="font-size:12px;font-weight:700;color:${t.accT};margin-top:${i ? 6 : 0}px">${s[0]}</div>` : ''}<div style="padding:4px 0">${s}</div>`).join('')}</div>`;
  if (o.k === 'grid') return `<div style="display:grid;grid-template-columns:repeat(6,28px);gap:8px">${L.slice(0, 18).map((l, i) => `<span style="display:grid;place-items:center;height:28px;border-radius:8px;font-weight:700;font-size:14px;background:${i % 5 === 3 ? t.fill : t.tint};color:${i % 5 === 3 ? t.ink2 : t.accT}">${l}</span>`).join('')}</div>`;
  if (o.k === 'chips') return `<div style="display:flex;gap:4px;flex-wrap:wrap;max-width:230px">${L.slice(0, 10).map((l, i) => chipHtml({ k: 'acc', r: 999, h: 26 }, t, l, i === 1)).join('')}</div>`;
  if (o.k === 'headers') return frame(t, `<div style="padding:0 12px 8px">${['A', 'B'].map(h => `<div style="position:sticky;top:0;font-weight:800;font-size:14px;padding:8px 0 2px;border-bottom:1px solid ${t.sep};background:${t.view}">${h}</div><div style="padding:4px 0">${h === 'A' ? 'Aarav<br>Aditi' : 'Bina'}</div>`).join('')}</div>`);
  const strip = o.k === 'scrub' ? `<div style="width:24px;position:relative"><span style="position:absolute;right:10px;top:6px;bottom:6px;width:3px;border-radius:2px;background:${C.rgba(t.ink, 0.15)}"></span><span style="position:absolute;right:6px;top:30px;width:11px;height:20px;border-radius:8px;background:${t.acc}"></span><span style="position:absolute;right:26px;top:30px;padding:1px 8px;${t.inklineCss()}font-size:12px;font-weight:700">B</span></div>`
    : `<div style="display:flex;flex-direction:column;align-items:center;font-size:${o.big ? 11 : 9}px;line-height:${o.big ? 12 : 9.4}px;font-weight:700;color:${t.accT};padding:4px 4px">${(o.k === 'dots' ? ['A', '\u2022', 'F', '\u2022', 'K', '\u2022', 'P', '\u2022', 'U', '\u2022', 'Z'] : L.slice(0, o.big ? 10 : 14)).map(l => `<span style="${l === 'B' && o.k === 'acc' ? `display:grid;place-items:center;width:14px;height:14px;border-radius:50%;background:${o.ink ? t.ink : t.acc};color:${o.ink ? t.view : t.onAcc};` : ''}">${l}</span>`).join('')}</div>`;
  const bub = o.k === 'bubble' ? `<span style="position:absolute;right:34px;top:34px;width:48px;height:48px;border-radius:50% 50% 0 50%;background:${t.acc};color:${t.onAcc};display:grid;place-items:center;font-size:24px;font-weight:800">B</span>` : '';
  return frame(t, `<div style="display:flex;position:relative">${list}${strip}${bub}</div>`, 200); });

// Jump links (Anchor)
def('anchor', [
  { n: 'Side list with bar', k: 'bar', f: 'Ant Design Anchor', d: 'Thin line, accent marker on current.' },
  { n: 'Plain list', k: 'plain', f: 'Docs sites, GNOME Help', d: 'Current link bold.' },
  { n: 'Pills row', k: 'pills', f: 'Long settings pages', d: 'Sections as chips across the top.' },
  { n: 'Tinted current', k: 'tint', f: 'Material docs', d: 'The current section has a light fill and bold text.' },
  { n: 'Numbered', k: 'num', d: 'Sections numbered.' },
  { n: 'Back to top button', k: 'top', f: 'Ant BackTop, TDesign', d: 'One floating button to the top.' },
  { n: 'Dots', k: 'dots', f: 'One-page sites', d: 'Dots on the right edge.' },
  { n: 'Underline row', k: 'under', f: 'Carbon, product pages' },
  { n: 'Indented tree', k: 'tree', f: 'Long documents', d: 'Sub-sections indented.' },
  { n: 'None', k: 'none', f: 'GNOME, Apple apps', d: 'No jump links. Keep pages short instead.' }
], (o, t) => { const S3 = ['Import', 'Categories', 'Budgets', 'Backup'], cur = 1;
  if (o.k === 'none') return `<div style="font-size:14px;color:${t.ink2};max-width:200px;text-align:center">Short pages, no jump links.</div>`;
  if (o.k === 'top') return `<div style="width:200px;height:110px;border-radius:12px;background:${t.view};box-shadow:0 0 0 1px ${t.sep};position:relative"><span style="position:absolute;right:12px;bottom:12px;width:38px;height:38px;border-radius:12px;background:${t.view};box-shadow:${t.sh(2) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(2)};display:grid;place-items:center">${t.i('up', 20, t.ink)}</span></div>`;
  if (o.k === 'pills') return `<div style="display:flex;gap:8px;flex-wrap:wrap;max-width:230px">${S3.map((s, i) => chipHtml({ k: 'acc', r: 999, h: 28 }, t, s, i === cur)).join('')}</div>`;
  if (o.k === 'under') return `<div style="display:flex;gap:12px;font-size:14px;box-shadow:inset 0 -1px 0 ${t.sep}">${S3.map((s, i) => `<span style="padding:8px 2px;${i === cur ? `box-shadow:inset 0 -2px 0 ${t.acc};font-weight:700;color:${t.accT}` : `color:${t.ink2}`}">${s}</span>`).join('')}</div>`;
  if (o.k === 'dots') return `<div style="display:flex;flex-direction:column;gap:12px">${S3.map((s, i) => `<span style="display:flex;align-items:center;gap:8px;justify-content:flex-end;font-size:12px;color:${t.ink2}">${i === cur ? s : ''}<span style="width:${i === cur ? 10 : 7}px;height:${i === cur ? 10 : 7}px;border-radius:50%;background:${i === cur ? t.acc : C.rgba(t.ink, 0.3)}"></span></span>`).join('')}</div>`;
  const items = o.k === 'tree' ? [['Import', 0], ['CSV files', 1], ['PDF files', 1], ['Categories', 0]] : S3.map(s => [s, 0]);
  return `<div style="font-size:14px;text-align:left;${o.k === 'bar' ? `box-shadow:inset 2px 0 0 ${t.sep};` : ''}">${items.map(([s, d], i) => { const on = o.k === 'tree' ? i === 2 : i === cur; return `<div style="display:flex;align-items:center;min-height:36px;box-sizing:border-box;padding:0 12px 0 ${10 + d * 14}px;border-radius:${o.k === 'tint' ? 8 : 0}px;${on ? `font-weight:700;${o.k === 'bar' ? `box-shadow:inset 2px 0 0 ${t.acc};color:${t.accT};` : o.k === 'tint' ? `background:${t.tint};color:${t.accT};` : ''}` : `color:${t.ink2};`}">${o.k === 'num' ? `${i + 1}. ` : ''}${s}</div>`; }).join('')}</div>`; });
}
