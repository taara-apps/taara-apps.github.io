{
const R = H.r;
// Header-bar icon buttons: the picked icon button (34 px circle), flat unless asked.
const IB = (t, n, k) => iconBtn(Object.assign({}, opt('iconbtn'), { k: k || 'flat', gs: 20 }), t, n);
const dsh = t => t.sh(3) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(3);

// Window frame
def('window', [
  { n: 'Adwaita', r: 12, ctl: 'adw', f: 'libadwaita AdwWindow', d: 'Round corners, close button on the right.' },
  { n: 'macOS', r: 10, ctl: 'mac', f: 'Apple traffic lights on the left' },
  { n: 'Windows 11', r: 8, ctl: 'win', f: 'Windows 11 caption buttons' },
  { n: 'KDE Breeze', r: 6, ctl: 'kde', f: 'KDE Plasma', d: 'Small round buttons, crisp border.' },
  { n: 'Square', r: 0, ctl: 'win', f: 'Older Windows, tiling desktops' },
  { n: 'Large radius', r: 20, ctl: 'adw', f: 'iPadOS, HarmonyOS PC windows' },
  { n: 'All three buttons', r: 12, ctl: 'adw3', f: 'GNOME with minimise and maximise on', d: 'Minimise, maximise and close.' },
  { n: 'Coloured close', r: 12, ctl: 'red', d: 'Close button turns red on hover.' },
  { n: 'Glow edge', r: 12, ctl: 'adw', glow: 1, f: 'Apple dark mode', d: 'Light inner edge in dark mode.' },
  { n: 'Borderless', r: 12, ctl: 'adw', flat: 1, f: 'Tiled or full-screen apps', d: 'No outline or shadow.' }
], (o, t) => { const c = o.ctl;
  // Window controls: 24 px visible circle inside a 34 px hit area (foundations, D8).
  const btn = (k, col) => `<span style="display:grid;place-items:center;width:34px;height:34px;margin:-5px"><span style="display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:${col || C.rgba(t.ink, 0.1)}">${k ? ic(k, 16, t.ink, { sw: 1.8, cap: 'round' }) : ''}</span></span>`;
  let ctl = btn('close');
  if (c === 'adw3') ctl = btn('minus') + btn('grid') + btn('close');
  if (c === 'red') ctl = `<span style="display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:#e01b24">${ic('close', 16, '#fff', { sw: 1.8, cap: 'round' })}</span>`;
  if (c === 'mac') ctl = ['#ff5f57', '#febc2e', '#28c840'].map(x => `<span style="width:12px;height:12px;border-radius:50%;background:${x}"></span>`).join('');
  if (c === 'win') ctl = ['minus', 'grid', 'close'].map(k => `<span style="display:grid;place-items:center;width:34px;height:30px">${ic(k, 12, t.ink, { sw: 1.4, cap: 'butt' })}</span>`).join('');
  if (c === 'kde') ctl = ['down', 'up', 'close'].map(k => `<span style="display:grid;place-items:center;width:18px;height:18px;border-radius:50%;${k === 'close' ? `background:${C.rgba(t.ink, 0.15)}` : ''}">${ic(k, 11, t.ink, { sw: 2, cap: 'round' })}</span>`).join('');
  const sh = o.flat ? 'none' : `${o.glow && t.mode === 'dark' ? 'inset 0 0 0 1px rgba(255,255,255,.15),' : ''}${t.sh(3) === 'none' ? `0 0 0 1px ${t.mode === 'dark' ? 'rgba(255,255,255,.12)' : 'rgba(0,0,0,.12)'},0 8px 28px rgba(0,0,0,${t.mode === 'dark' ? 0.5 : 0.2})` : t.sh(3)}`;
  return `<div style="width:220px;height:120px;border-radius:${R(o.r)};background:${t.win};box-shadow:${sh};overflow:hidden"><div style="display:flex;align-items:center;gap:${c === 'mac' ? 8 : 6}px;height:${c === 'win' ? 30 : 38}px;padding:0 ${c === 'win' ? 0 : 8}px 0 10px;${c === 'mac' ? '' : 'flex-direction:row-reverse;'}">${c === 'mac' ? `${ctl}<b style="flex:1;text-align:center;margin-right:40px;font-size:14px">Raag</b>` : `${ctl}<b style="flex:1;font-size:14px;${c === 'win' || c === 'kde' ? 'text-align:left' : 'text-align:center;margin-left:30px'}">Raag</b>`}</div><div style="margin:0 8px;height:70px;border-radius:${o.r >= 12 ? 8 : Math.max(0, o.r - 4)}px;background:${t.view}"></div></div>`; });

// Alert dialog
window.alertHtml = (o, t) => { const c = o.center !== 0; const btns = o.bk === 'stack' ? `<div style="display:flex;flex-direction:column;gap:8px;margin-top:16px">${btnHtml({ k: 'fill', r: o.br ?? 8, h: 34 }, t, 'dst', 'Delete')}${btnHtml({ k: 'fill', r: o.br ?? 8, h: 34 }, t, 'sec', 'Cancel')}</div>`
  : o.bk === 'split' ? `<div style="display:flex;margin:16px -16px -16px;border-top:1px solid ${t.sep}"><span style="flex:1;padding:12px;text-align:center;color:${t.accT};font-weight:500;border-right:1px solid ${t.sep}">Cancel</span><span style="flex:1;padding:12px;text-align:center;color:${t.red};font-weight:700">Delete</span></div>`
  : o.bk === 'text' ? `<div style="display:flex;gap:4px;justify-content:flex-end;margin-top:16px">${btnHtml({ k: 'ghost', r: 999, h: 32 }, t, 'pri', 'Cancel')}${btnHtml({ k: 'ghost', r: 999, h: 32 }, t, 'dst', 'Delete')}</div>`
  : o.bk === 'carbon' ? `<div style="display:flex;margin:16px -16px -16px"><span style="flex:1;padding:12px;background:${C.mix(t.ink2, t.view, 0.2)};color:#fff;font-size:14px">Cancel</span><span style="flex:1;padding:12px;background:${t.redBg};color:#fff;font-size:14px">Delete</span></div>`
  : `<div style="display:flex;gap:8px;margin-top:16px;${o.bk === 'right' ? 'justify-content:flex-end' : ''}">${btnHtml({ k: o.bk === 'right' ? 'outline' : 'fill', r: o.br ?? 8, h: 34 }, t, 'sec', 'Cancel').replace('display:inline-flex', `display:inline-flex;${o.bk === 'right' ? '' : 'flex:1'}`)}${btnHtml({ k: 'fill', r: o.br ?? 8, h: 34 }, t, 'dst', 'Delete').replace('display:inline-flex', `display:inline-flex;${o.bk === 'right' ? '' : 'flex:1'}`)}</div>`;
  return `<div style="width:230px;padding:${o.icon ? 18 : 14}px 16px 14px;border-radius:${R(o.r)};background:${o.dark ? '#2e2e33' : t.view};color:${o.dark ? '#fff' : t.ink};box-shadow:${dsh(t)};text-align:${c ? 'center' : 'left'};overflow:hidden">${o.icon ? `<div style="display:grid;place-items:${c ? 'center' : 'start'};margin-bottom:8px"><span style="width:40px;height:40px;border-radius:50%;background:${C.rgba(t.redBg, 0.15)};display:grid;place-items:center">${t.i('trash', 20, t.red)}</span></div>` : ''}<b style="font-size:${o.tfs || 16}px;display:block">Delete Playlist?</b><div style="font-size:14px;color:${o.dark ? '#c6c6c6' : t.ink2};margin-top:4px">\u201cRoad trip mix\u201d will be removed. Songs stay in your library.</div>${btns}</div>`; };
def('alert', [
  { n: 'Adwaita', r: 18, bk: 'side', f: 'libadwaita AdwAlertDialog', d: 'Centred text, wide side-by-side buttons.' },
  { n: 'iOS', r: 14, bk: 'split', f: 'Apple alert', d: 'Buttons split by thin lines.' },
  { n: 'macOS', r: 12, bk: 'stack', icon: 1, f: 'macOS alert', d: 'App icon on top, stacked buttons.' },
  { n: 'Windows 11', r: 8, bk: 'side', center: 0, br: 4, f: 'Windows ContentDialog', d: 'Left-aligned, buttons in a footer.' },
  { n: 'Material 3', r: 28, bk: 'text', center: 0, tfs: 22, f: 'Material 3 dialog', d: 'Text buttons at the right.' },
  { n: 'HarmonyOS', r: 24, bk: 'side', br: 999, f: 'HarmonyOS AlertDialog', d: 'Pill buttons.' },
  { n: 'Ant Modal confirm', r: 8, bk: 'right', center: 0, icon: 1, f: 'Ant Design Modal.confirm' },
  { n: 'IBM Carbon', r: 0, bk: 'carbon', center: 0, f: 'Carbon danger modal', d: 'Full-width coloured footer buttons.' },
  { n: 'Icon on top', r: 20, bk: 'stack', icon: 1, br: 999, f: 'One UI, modern iOS' },
  { n: 'Dark', r: 16, bk: 'side', dark: 1, d: 'Always dark, like media apps.' }
], (o, t) => alertHtml(o, t));

// Dialog
def('dialog', [
  { n: 'Adwaita', r: 14, hd: 'bar', f: 'libadwaita AdwDialog', d: 'Header bar inside, close at top right.' },
  { n: 'iOS sheet', r: 12, hd: 'ios', f: 'Apple sheet', d: 'Cancel and Done in the header.' },
  { n: 'macOS sheet', r: 10, hd: 'none', foot: 1, f: 'macOS sheet', d: 'Buttons at the bottom right.' },
  { n: 'Windows 11', r: 8, hd: 'left', foot: 1, br: 4, f: 'Windows ContentDialog', d: 'Grey footer with buttons.' },
  { n: 'Material 3', r: 28, hd: 'left', foot: 1, tbtn: 1, f: 'Material 3 dialog' },
  { n: 'Full-screen', r: 0, hd: 'm3full', f: 'Material full-screen dialog, Android', d: 'Close at left, Save at right.' },
  { n: 'Ant Modal', r: 8, hd: 'leftx', foot: 1, f: 'Ant Design Modal' },
  { n: 'HarmonyOS', r: 24, hd: 'center', foot: 1, br: 999, f: 'HarmonyOS CustomDialog', d: 'Centred title, 24 px corners and pill buttons in the footer.' },
  { n: 'Carbon', r: 0, hd: 'leftx', cfoot: 1, f: 'IBM Carbon modal' },
  { n: 'Floating close', r: 20, hd: 'float', f: 'One UI, modern web' }
], (o, t) => { const body = `<div style="padding:12px 16px">${fieldHtml(opt('entry'), t, `<span>Road trip mix</span>`, 0, 'Name').replace('width:210px', 'width:100%')}<div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;font-size:14px">Public playlist${switchHtml(opt('switch'), t, 0)}</div></div>`;
  const H2 = { bar: `<div style="display:flex;align-items:center;height:40px;padding:0 8px">${'<span style="width:28px"></span>'}<b style="flex:1;text-align:center">New Playlist</b>${IB(t, 'close')}</div>`,
    ios: `<div style="display:flex;align-items:center;height:40px;padding:0 12px;border-bottom:1px solid ${t.sep}"><span style="color:${t.accT}">Cancel</span><b style="flex:1;text-align:center">New Playlist</b><b style="color:${t.accT}">Done</b></div>`,
    none: `<b style="display:block;padding:16px 16px 0">New Playlist</b>`, left: `<b style="display:block;padding:16px 16px 0;font-size:16px">New Playlist</b>`,
    leftx: `<div style="display:flex;align-items:center;padding:12px 8px 0 16px"><b style="flex:1;font-size:16px">New Playlist</b>${IB(t, 'close')}</div>`, center: `<div style="display:grid;grid-template-columns:34px 1fr 34px;align-items:center;padding:12px 12px 0"><span></span><b style="text-align:center;font-size:16px">New Playlist</b>${IB(t, 'close')}</div>`,
    m3full: `<div style="display:flex;align-items:center;gap:8px;height:44px;padding:0 8px;border-bottom:1px solid ${t.sep}">${IB(t, 'close')}<b style="flex:1;font-size:16px">New Playlist</b><span style="color:${t.accT};font-weight:700;padding-right:8px">Save</span></div>`,
    float: `<div style="position:relative"><b style="display:block;padding:16px 16px 0;font-size:16px">New Playlist</b><span style="position:absolute;right:8px;top:8px">${iconBtn({ k: 'neutral', r: 999, s: 28 }, t, 'close')}</span></div>` }[o.hd];
  const foot = o.cfoot ? `<div style="display:flex;margin-top:4px"><span style="flex:1;padding:12px;background:${C.mix(t.ink2, t.view, 0.2)};color:#fff;font-size:14px">Cancel</span><span style="flex:1;padding:12px;background:${t.acc};color:${t.onAcc};font-size:14px">Create</span></div>`
    : o.foot ? `<div style="display:flex;gap:8px;justify-content:flex-end;padding:12px 16px;${o.hd === 'left' && o.br === 4 ? `background:${t.win};border-top:1px solid ${t.sep};` : ''}">${btnHtml({ k: o.tbtn ? 'ghost' : 'fill', r: o.br ?? 8, h: 34 }, t, o.tbtn ? 'pri' : 'sec', 'Cancel')}${btnHtml({ k: o.tbtn ? 'ghost' : 'fill', r: o.br ?? 8, h: 34 }, t, 'pri', 'Create')}</div>` : o.hd === 'bar' ? `<div style="padding:0 16px 16px">${btnHtml({ k: 'fill', r: 8, h: 34 }, t, 'pri', 'Create').replace('display:inline-flex', 'display:flex')}</div>` : '';
  return `<div style="width:236px;border-radius:${R(o.r)};background:${t.view};box-shadow:${dsh(t)};overflow:hidden;text-align:left;font-size:14px">${H2}${body}${foot}</div>`; });

// Bottom sheet
def('bottomsheet', [
  { n: 'Adwaita', r: 16, grab: 1, f: 'libadwaita AdwBottomSheet', d: 'Grab handle on top.' },
  { n: 'iOS sheet', r: 12, grab: 1, f: 'Apple sheet (medium detent)' },
  { n: 'iOS action sheet', k: 'action', r: 14, f: 'Apple action sheet', d: 'Choices in a box, Cancel separate.' },
  { n: 'Material', r: 28, grab: 1, f: 'Material 3 bottom sheet' },
  { n: 'HarmonyOS', r: 24, grab: 0, title: 1, f: 'HarmonyOS bindSheet', d: 'Title and close button.' },
  { n: 'Ant Drawer', r: 0, title: 1, f: 'Ant Design Drawer (bottom)' },
  { n: 'Floating card', k: 'float', r: 20, f: 'iOS 26, One UI', d: 'Inset from the screen edges.' },
  { n: 'Grid of actions', k: 'grid', r: 20, grab: 1, f: 'Share sheets, HarmonyOS' },
  { n: 'Dark', r: 16, grab: 1, dark: 1, f: 'Media apps' },
  { n: 'Square', r: 0, grab: 0, title: 1, f: 'IBM Carbon' }
], (o, t) => { const bg = o.dark ? '#2e2e33' : t.view, fg = o.dark ? '#fff' : t.ink;
  const scr = inner => `<div style="width:220px;height:250px;border-radius:16px;overflow:hidden;position:relative;background:${t.win};box-shadow:0 0 0 1px ${t.sep}"><div style="position:absolute;inset:0;background:rgba(0,0,0,.3)"></div>${inner}</div>`;
  if (o.k === 'action') return scr(`<div style="position:absolute;left:8px;right:8px;bottom:8px;font-size:14px;text-align:center"><div style="border-radius:${R(o.r)};background:${t.view};overflow:hidden">${['Play Next', 'Add to Playlist\u2026', 'Delete'].map((s, i) => `<div style="display:grid;place-items:center;min-height:44px;${i ? `border-top:1px solid ${t.sep};` : ''}color:${i === 2 ? t.red : t.accT}">${s}</div>`).join('')}</div><div style="margin-top:8px;display:grid;place-items:center;min-height:44px;border-radius:${R(o.r)};background:${t.view};font-weight:600;color:${t.accT}">Cancel</div></div>`);
  const content = o.k === 'grid' ? `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:8px 12px">${['copy', 'heart', 'list', 'trash'].map(n => `<span style="display:flex;flex-direction:column;align-items:center;gap:4px;font-size:12px"><span style="width:34px;height:34px;border-radius:12px;background:${t.fill};display:grid;place-items:center">${t.i(n, 16, t.ink)}</span>${n}</span>`).join('')}</div>`
    : `<div style="padding:4px 12px 12px;font-size:14px">${['Play Next', 'Add to Queue', 'Show Album'].map(s => `<div style="display:flex;align-items:center;min-height:44px">${s}</div>`).join('')}</div>`;
  const head = o.title ? `<div style="display:flex;align-items:center;padding:8px 8px 0 12px"><b style="flex:1">Song options</b>${iconBtn({ k: 'neutral', r: o.r ? 999 : 0, s: 34 }, t, 'close')}</div>` : '';
  const grab = o.grab ? `<span style="display:block;width:36px;height:5px;border-radius:4px;background:${C.rgba(fg, 0.3)};margin:8px auto 2px"></span>` : '';
  return scr(`<div style="position:absolute;left:${o.k === 'float' ? 8 : 0}px;right:${o.k === 'float' ? 8 : 0}px;bottom:${o.k === 'float' ? 8 : 0}px;border-radius:${o.k === 'float' ? R(o.r) : `${R(o.r)} ${R(o.r)} 0 0`};background:${bg};color:${fg};box-shadow:${t.sh(3) === 'none' ? '0 -4px 16px rgba(0,0,0,.2)' : t.sh(3)}">${grab}${head}${content}</div>`); });

// Side panel
def('sidesheet', [
  { n: 'Adwaita overlay', k: 'overlay', r: 0, f: 'libadwaita AdwOverlaySplitView', d: 'Slides over content, no dimming.' },
  { n: 'Inline panel', k: 'inline', r: 0, f: 'macOS inspector, GNOME Builder', d: 'Pushes content aside.' },
  { n: 'Ant Drawer', k: 'drawer', r: 0, f: 'Ant Design Drawer', d: 'Dims the page, title and close.' },
  { n: 'Material side sheet', k: 'drawer', r: 16, f: 'Material 3 side sheet' },
  { n: 'Floating card', k: 'float', r: 16, f: 'Windows 11, Arc browser', d: 'Inset card with a gap.' },
  { n: 'Glass', k: 'glass', r: 16, gk: 3, f: 'macOS and iPadOS' },
  { n: 'Carbon panel', k: 'inline', r: 0, dark: 1, f: 'IBM Carbon side panel' },
  { n: 'HarmonyOS', k: 'float', r: 24, f: 'HarmonyOS SideBarContainer' },
  { n: 'Narrow tools', k: 'tools', r: 0, f: 'Pro apps', d: 'Thin panel of tool buttons.' },
  { n: 'Tinted', k: 'inline', r: 0, tint: 1, d: 'Panel slightly tinted with the accent.' }
], (o, t) => { const W = 92; const pbg = o.dark ? '#262626' : o.tint ? C.mix(t.view, t.acc, 0.08) : t.view; const pfg = o.dark ? '#f4f4f4' : t.ink;
  const panelInner = o.k === 'tools' ? ['edit', 'image', 'copy', 'trash'].map(n => `<div style="padding:8px;display:grid;place-items:center">${t.i(n, 16, pfg)}</div>`).join('') : `<div style="padding:8px;font-size:12px"><b style="font-size:12px">Details</b><div style="color:${o.dark ? '#c6c6c6' : t.ink2};margin-top:4px">Pixel 8<br>f/1.7 \u00b7 ISO 800<br>4032 \u00d7 3024</div></div>`;
  const w = o.k === 'tools' ? 36 : W;
  const panel = `<div style="position:absolute;top:${o.k === 'float' || o.k === 'glass' ? 6 : 0}px;bottom:${o.k === 'float' || o.k === 'glass' ? 6 : 0}px;right:${o.k === 'float' || o.k === 'glass' ? 6 : 0}px;width:${w}px;border-radius:${R(o.r)};background:${o.k === 'glass' ? C.rgba(t.view, 0.7) : pbg};color:${pfg};${o.k === 'glass' ? 'backdrop-filter:blur(10px);' : ''}box-shadow:${o.k === 'inline' || o.k === 'tools' ? `-1px 0 0 ${t.sep}` : t.sh(3) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(3)}">${o.k === 'drawer' ? `<div style="display:flex;justify-content:space-between;padding:8px 8px 0 8px;font-size:12px"><b>Details</b>${t.i('close', 12, t.ink2)}</div>` : ''}${panelInner}</div>`;
  return `<div style="width:220px;height:130px;border-radius:12px;overflow:hidden;position:relative;background:${t.win};box-shadow:0 0 0 1px ${t.sep}">${H.art('b', `position:absolute;left:8px;top:8px;bottom:8px;right:${o.k === 'inline' || o.k === 'tools' ? w + 8 : 8}px;border-radius:8px`)}${o.k === 'drawer' ? '<div style="position:absolute;inset:0;background:rgba(0,0,0,.35)"></div>' : ''}${panel}</div>`; });

// Preferences window
def('prefs', [
  { n: 'Adwaita', k: 'adw', r: 14, f: 'libadwaita AdwPreferencesDialog', d: 'Pages as a view switcher, groups of boxed rows.' },
  { n: 'macOS Settings', k: 'mac', r: 10, f: 'macOS System Settings', d: 'Sidebar of sections on the left.' },
  { n: 'macOS toolbar tabs', k: 'mactab', r: 10, f: 'Classic macOS app settings', d: 'Icon tabs across the top.' },
  { n: 'Windows 11', k: 'win', r: 8, f: 'Windows Settings', d: 'Cards with an icon, title and control.' },
  { n: 'iOS', k: 'ios', r: 12, f: 'iOS Settings', d: 'Coloured icon squares on each row.' },
  { n: 'Material', k: 'm3', r: 0, f: 'Android Settings', d: 'Flat list with section titles.' },
  { n: 'HarmonyOS', k: 'ios', r: 20, round: 1, f: 'HarmonyOS Settings' },
  { n: 'KDE', k: 'kde', r: 6, f: 'KDE System Settings', d: 'Icon list on the left, form on the right.' },
  { n: 'Search first', k: 'adw', r: 14, search: 1, f: 'libadwaita with search on', d: 'Search field across all settings.' },
  { n: 'Single page', k: 'single', r: 14, f: 'Small apps', d: 'One scroll of groups, no pages.' }
], (o, t) => { const rowsHtml = (rs, ios) => `<div style="border-radius:${R(Math.min(o.r, 16))};background:${t.view};box-shadow:${o.k === 'm3' ? 'none' : t.sh(1)};overflow:hidden">${rs.map(([s, c, col], i) => `<div style="display:flex;align-items:center;gap:8px;min-height:46px;box-sizing:border-box;padding:0 12px 0 16px;${i ? `border-top:1px solid ${t.sep};` : ''}font-size:14px">${ios ? `<span style="width:20px;height:20px;border-radius:${o.round ? 999 : 5}px;background:${col};display:grid;place-items:center">${ic(c, 12, '#fff', { sw: 2, cap: 'round' })}</span>` : o.k === 'win' ? t.i(c, 16, t.ink) : ''}<span style="flex:1">${s}</span>${i === 0 ? switchHtml(opt('switch'), t, 1) : t.i('chev', 16, t.ink2)}</div>`).join('')}</div>`;
  const R1 = [['Crossfade', 'music', '#e66100'], ['Library folders', 'folder', '#1c71d8'], ['Lyrics', 'list', '#26a269']];
  const win = (inner, side) => `<div style="width:340px;border-radius:${R(o.r)};background:${t.win};box-shadow:${dsh(t)};overflow:hidden;text-align:left">${inner}</div>`;
  if (o.k === 'mac' || o.k === 'kde') return win(`<div style="display:flex;height:170px"><div style="width:104px;padding:8px;border-right:1px solid ${t.sep};font-size:14px">${['General', 'Playback', 'Library'].map((s, i) => `<div style="display:flex;align-items:center;height:36px;padding:0 8px;border-radius:8px;${i === 1 ? (o.k === 'mac' ? `background:${t.acc};color:${t.onAcc};` : `background:${t.selBg};`) : ''}">${s}</div>`).join('')}</div><div style="flex:1;padding:8px"><b style="font-size:14px">Playback</b><div style="margin-top:8px">${rowsHtml(R1.slice(0, 2))}</div></div></div>`);
  if (o.k === 'mactab') return win(`<div style="display:flex;justify-content:center;gap:8px;padding:8px;border-bottom:1px solid ${t.sep}">${[['gear', 'General'], ['play', 'Playback'], ['folder', 'Library']].map(([n, s], i) => `<span style="display:flex;flex-direction:column;align-items:center;font-size:12px;padding:4px 8px;border-radius:8px;${i === 1 ? `background:${t.hover};color:${t.accT};` : ''}">${t.i(n, 20, i === 1 ? t.accT : t.ink2)}${s}</span>`).join('')}</div><div style="padding:8px">${rowsHtml(R1.slice(0, 2))}</div>`);
  const top = o.k === 'adw' ? `<div style="display:flex;align-items:center;justify-content:center;gap:4px;padding:8px;font-size:12px">${['General', 'Playback'].map((s, i) => `<span style="padding:4px 12px;border-radius:8px;${i === 1 ? `background:${t.fill};font-weight:700` : ''}">${s}</span>`).join('')}</div>${o.search ? `<div style="padding:0 8px 8px">${fieldHtml({ k: 'fill', r: 8, h: 26 }, t, `${t.i('search', 12, t.ink2)}<span style="font-size:12px;color:${t.ink2}">Search settings</span>`).replace('width:210px', 'width:100%')}</div>` : ''}` : `<b style="display:block;padding:12px 12px 4px;font-size:${o.k === 'ios' || o.k === 'm3' ? 18 : 14}px">Settings</b>`;
  const gtitle = s => `<div style="font-size:12px;font-weight:700;color:${o.k === 'm3' ? t.accT : t.ink2};padding:8px 2px 4px">${s}</div>`;
  return win(`${top}<div style="padding:0 8px 12px">${gtitle('Playback')}${rowsHtml(R1, o.k === 'ios')}</div>`); });

// About window
def('about', [
  { n: 'Adwaita', k: 'adw', r: 14, f: 'libadwaita AdwAboutDialog', d: 'Icon, name, developer, version pill, rows.' },
  { n: 'macOS', k: 'mac', r: 10, f: 'macOS About panel', d: 'Small and centred, text only.' },
  { n: 'Windows 11', k: 'win', r: 8, f: 'Windows Settings \u203a About', d: 'Icon left, text right, links below.' },
  { n: 'iOS settings page', k: 'ios', r: 12, f: 'iOS app info pages' },
  { n: 'HarmonyOS', k: 'adw', r: 24, pill: 1, support: 1, f: 'HarmonyOS About', d: 'Large radius, pill version, and the Website, Report an Issue and Support Taara rows.' },
  { n: 'KDE', k: 'kde', r: 6, f: 'KDE About dialog', d: 'Tabs for About, Authors, Licence.' },
  { n: 'Taara with Support row', k: 'adw', r: 14, support: 1, f: 'Raag today', d: 'Adwaita plus the Support Taara row.' },
  { n: 'Banner header', k: 'banner', r: 16, d: 'App colour band behind the icon.' },
  { n: 'Minimal', k: 'min', r: 14, d: 'Name, version and one link.' },
  { n: 'Material', k: 'm3', r: 28, f: 'Android app info' }
], (o, t) => { const icon = s => `<span style="display:grid;place-items:center;width:${s}px;height:${s}px;border-radius:${s * 0.22}px;background:#3d3846;margin:0 auto">${ic('music', s * 0.55, '#f5c211', { sw: 2.2, cap: 'round' })}</span>`;
  const rows = (rs) => `<div style="border-radius:16px;background:${t.view};box-shadow:0 0 0 1px ${t.sep};overflow:hidden;margin-top:8px;text-align:left">${rs.map((s, i) => `<div style="display:flex;justify-content:space-between;align-items:center;min-height:46px;box-sizing:border-box;padding:0 16px;font-size:14px;${i ? `border-top:1px solid ${t.sep}` : ''}">${s}${t.i(s === 'What\u2019s New' ? 'chev' : 'ext', 16, t.ink2)}</div>`).join('')}</div>`;
  const box = inner => `<div style="width:220px;padding:16px;border-radius:${R(o.r)};background:${t.win};box-shadow:${dsh(t)};text-align:center;overflow:hidden">${inner}</div>`;
  if (o.k === 'mac') return box(`${icon(46)}<b style="display:block;margin-top:8px">Raag</b><div style="font-size:12px;color:${t.ink2}">Version 0.2.2<br>\u00a9 2026 Taara</div>`);
  if (o.k === 'win') return box(`<div style="display:flex;gap:12px;align-items:center;text-align:left">${icon(40).replace('margin:0 auto', 'margin:0')}<div><b>Raag</b><div style="font-size:12px;color:${t.ink2}">Taara \u00b7 0.2.2</div></div></div>${rows(['Website', 'Report an Issue'])}`);
  if (o.k === 'kde') return box(`${icon(40)}<b style="display:block;margin-top:8px">Raag 0.2.2</b><div style="display:flex;justify-content:center;gap:4px;margin-top:8px;font-size:12px">${['About', 'Authors', 'Licence'].map((s, i) => `<span style="padding:4px 8px;${i === 0 ? `box-shadow:inset 0 -2px 0 ${t.acc};font-weight:700` : `color:${t.ink2}`}">${s}</span>`).join('')}</div><div style="font-size:12px;color:${t.ink2};margin-top:8px">Music player for GNOME</div>`);
  if (o.k === 'min') return box(`<b style="font-size:16px">Raag</b><div style="font-size:12px;color:${t.ink2}">Version 0.2.2</div><div style="margin-top:8px;color:${t.accT};font-weight:600;font-size:14px">Visit website</div>`);
  const ver = `<span style="display:inline-block;margin-top:8px;padding:2px 12px;border-radius:999px;background:${t.tint};color:${t.accT};font-size:12px;font-weight:700">0.2.2</span>`;
  const top = o.k === 'banner' ? `<div style="margin:-16px -16px 0;padding:16px 0 8px;background:linear-gradient(135deg,#241f31,#62a0ea)">${icon(52)}</div>` : icon(o.k === 'ios' || o.k === 'm3' ? 44 : 52);
  return box(`${top}<b style="display:block;margin-top:8px;font-size:16px">Raag</b><div style="font-size:12px;color:${t.ink2}">Taara</div>${ver}${rows(o.support ? ['Website', 'Report an Issue', 'Support Taara'] : ['What\u2019s New', 'Website'])}`); });

// Shortcuts window
def('shortcuts', [
  { n: 'Adwaita', k: 'adw', r: 14, f: 'libadwaita AdwShortcutsDialog', d: 'Boxed rows with key caps.' },
  { n: 'Key caps raised', k: 'adw', r: 14, cap: 'raised', d: 'Keys look like physical keys.' },
  { n: 'Plain text keys', k: 'adw', r: 14, cap: 'text', f: 'macOS menus', d: 'Symbols like \u2318 with no boxes.' },
  { n: 'Two columns', k: 'cols', r: 14, f: 'GTK 3 ShortcutsWindow', d: 'Groups side by side.' },
  { n: 'Searchable list', k: 'search', r: 12, f: 'VS Code, KDE', d: 'Search field filters shortcuts.' },
  { n: 'Cheat sheet', k: 'sheet', r: 16, f: 'Linear, Figma', d: 'Dense grid, for a quick glance.' },
  { n: 'Accent keys', k: 'adw', r: 14, cap: 'acc', d: 'Keys tinted in accent.' },
  { n: 'Windows', k: 'adw', r: 8, cap: 'outline', f: 'Windows shortcut lists' },
  { n: 'Square', k: 'adw', r: 0, cap: 'outline', f: 'IBM Carbon' },
  { n: 'Dark overlay', k: 'dark', r: 16, f: 'GitHub ? overlay, games', d: 'Shows over a dimmed app.' }
], (o, t) => { const SC = [['Play or pause', ['Space']], ['Next song', ['Ctrl', '\u2192']], ['Search', ['Ctrl', 'F']]];
  const cap = s => { const k = o.cap || 'flat'; if (k === 'text') return `<span style="font-size:12px;color:${t.ink2}">${s === 'Ctrl' ? '\u2318' : s}</span>`; let st = 'display:inline-block;min-width:20px;padding:1px 8px;border-radius:4px;font-size:12px;font-weight:600;text-align:center;';
    st += k === 'raised' ? `background:${t.view};box-shadow:0 0 0 1px ${t.sep},0 2px 0 ${t.sep};` : k === 'acc' ? `background:${t.tint};color:${t.accT};` : k === 'outline' ? `box-shadow:inset 0 0 0 1px ${t.sep};` : `background:${t.fill};`; return `<span style="${st}">${s}</span>`; };
  const row = ([s, ks], i) => `<div style="display:flex;justify-content:space-between;align-items:center;min-height:46px;box-sizing:border-box;padding:0 12px 0 16px;font-size:14px;${i ? `border-top:1px solid ${t.sep}` : ''}">${s}<span style="display:flex;gap:4px">${ks.map(cap).join('')}</span></div>`;
  const list = rs => `<div style="border-radius:16px;background:${t.view};box-shadow:${t.sh(1) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(1)};overflow:hidden">${rs.map(row).join('')}</div>`;
  const dark = o.k === 'dark';
  const inner = o.k === 'sheet' ? `<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 10px;font-size:12px">${SC.concat([['Shuffle', ['Ctrl', 'S']]]).map(([s, ks]) => `<div style="display:flex;justify-content:space-between">${s}<span>${ks.map(cap).join('')}</span></div>`).join('')}</div>` : o.k === 'cols' ? `<div style="display:flex;gap:8px">${list(SC.slice(0, 2))}${list(SC.slice(2))}</div>` : `${o.k === 'search' ? fieldHtml(opt('search'), t, `${t.i('search', 16, t.ink2)}<span style="font-size:14px;color:${t.ink2}">Search shortcuts</span>`).replace('width:210px', 'width:100%;margin-bottom:8px') : ''}<div style="font-size:12px;font-weight:700;color:${t.ink2};margin:0 2px 4px">Playback</div>${list(SC)}`;
  const box = `<div style="width:280px;padding:12px;border-radius:${R(o.r)};background:${dark ? '#2e2e33' : t.win};color:${dark ? '#fff' : t.ink};box-shadow:${dsh(t)};text-align:left">${o.k === 'adw' || o.k === 'search' ? `<b style="display:block;text-align:center;margin-bottom:8px;font-size:14px">Keyboard Shortcuts</b>` : ''}${inner}</div>`;
  return dark ? `<div style="padding:12px;border-radius:12px;background:rgba(0,0,0,.4)">${box}</div>` : box; });

// Result page
def('result', [
  { n: 'Status page', k: 'status', f: 'libadwaita AdwStatusPage', d: 'Big icon, title, text, one button.' },
  { n: 'Ant Result', k: 'ant', f: 'Ant Design Result', d: 'Coloured icon, two buttons.' },
  { n: 'Check circle', k: 'circle', f: 'Apple Pay, HarmonyOS', d: 'Green check in a filled circle.' },
  { n: 'Illustration', k: 'illus', f: 'Material, TDesign', d: 'Friendly picture above the text.' },
  { n: 'Toast only', k: 'toast', f: 'GNOME', d: 'No page; a toast says it worked.' },
  { n: 'Inline banner', k: 'banner', f: 'Carbon, Windows', d: 'Success banner on the same page.' },
  { n: 'Summary card', k: 'card', f: 'Fiori, banking apps', d: 'What happened, with key numbers.' },
  { n: 'Confetti', k: 'confetti', d: 'A little celebration for big moments.' },
  { n: 'Error with retry', k: 'error', f: 'All systems', d: 'What went wrong and Try Again.' },
  { n: 'Accent circle', k: 'circle', acc: 1, d: 'Check in the accent colour.' }
], (o, t) => { const ok = o.k !== 'error'; const col = o.acc ? t.acc : ok ? t.greenBg : t.redBg;
  if (o.k === 'toast') return toastHtml(opt('toast'), t, '243 payments imported', '');
  if (o.k === 'banner') return `<div style="width:220px;display:flex;gap:8px;padding:12px;border-radius:8px;background:${C.rgba(t.greenBg, 0.14)};box-shadow:inset 3px 0 0 ${t.greenBg};font-size:14px;text-align:left">${t.i('ok', 20, t.green)}<div><b>Import finished</b><br><span style="color:${t.ink2}">243 payments added.</span></div></div>`;
  if (o.k === 'card') return `<div style="width:220px;padding:12px;border-radius:12px;background:${t.view};box-shadow:0 0 0 1px ${t.sep};text-align:left;font-size:14px"><div style="display:flex;gap:8px;align-items:center">${t.i('ok', 20, t.green)}<b>Import finished</b></div><div style="display:flex;gap:16px;margin-top:8px"><div><b style="font-size:16px">243</b><br><span style="color:${t.ink2};font-size:12px">payments</span></div><div><b style="font-size:16px">12</b><br><span style="color:${t.ink2};font-size:12px">need a category</span></div></div></div>`;
  const iconB = o.k === 'status' ? t.i('ok', 54, t.ink2) : o.k === 'illus' ? `<div style="position:relative;width:70px;height:60px;margin:0 auto">${H.art('c', 'position:absolute;inset:8px 0 0 10px;border-radius:12px;transform:rotate(-6deg)')}${H.art('a', 'position:absolute;inset:0 14px 10px 0;border-radius:12px')}</div>` : o.k === 'confetti' ? `<div style="font-size:40px">\u{1F389}</div>` : o.k === 'circle' || o.k === 'error' ? `<span style="display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:${col};margin:0 auto">${ic(ok ? 'check' : 'close', 28, '#fff', { sw: 1.8, cap: 'round' })}</span>` : t.i(ok ? 'ok' : 'warn', 48, col);
  return `<div style="text-align:center;max-width:220px">${iconB}<b style="display:block;font-size:16px;margin-top:8px">${ok ? 'Import finished' : 'Couldn\u2019t read the file'}</b><div style="font-size:14px;color:${t.ink2};margin:2px 0 12px">${ok ? '243 payments were added.' : 'The PDF may be password-protected.'}</div><div style="display:flex;gap:8px;justify-content:center">${btnHtml({ k: 'fill', r: 999, h: 32 }, t, 'pri', ok ? 'View Payments' : 'Try Again')}${o.k === 'ant' ? btnHtml({ k: 'outline', r: 6, h: 32 }, t, 'sec', 'Import More') : ''}</div></div>`; });
}
