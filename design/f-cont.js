{
const R = H.r;
// Avatar
def('avatar', [
  { n: 'Adwaita initials', k: 'init', r: 999, f: 'libadwaita AdwAvatar', d: 'Colour from the name, white initials.' },
  { n: 'Photo circle', k: 'photo', r: 999, f: 'Every system' },
  { n: 'Rounded square', k: 'init', r: 10, f: 'Slack, Discord servers, HarmonyOS' },
  { n: 'Apple grey', k: 'apple', r: 999, f: 'iOS Contacts', d: 'Grey gradient, white initials.' },
  { n: 'Material tonal', k: 'tonal', r: 999, f: 'Material 3', d: 'Tinted circle, coloured letter.' },
  { n: 'Ring for status', k: 'ring', r: 999, f: 'Instagram stories, Teams', d: 'Coloured ring around the photo.' },
  { n: 'Status dot', k: 'dot', r: 999, f: 'Teams, Slack, Ant Badge on Avatar' },
  { n: 'Group stack', k: 'stack', r: 999, f: 'Ant Avatar.Group, GitHub', d: 'Faces overlap, with +3.' },
  { n: 'Square', k: 'init', r: 0, f: 'IBM Carbon' },
  { n: 'Icon only', k: 'icon', r: 999, f: 'Ant default avatar, guest users' }
], (o, t) => { const s = 48; const cols = ['#1c71d8', '#26a269', '#e66100', '#9141ac'];
  const one = (k, i, sz) => { sz = sz || s; const base = `width:${sz}px;height:${sz}px;border-radius:${o.r >= 999 ? '50%' : R(o.r)};display:grid;place-items:center;flex:none;font-weight:700;font-size:${sz * 0.38}px;`;
    if (k === 'photo' || k === 'ring' || k === 'dot' || k === 'stack') return H.art(['a', 'b', 'c', 'd'][i % 4], base);
    if (k === 'apple') return `<span style="${base}background:linear-gradient(#6e7480,#565a63);color:#fff">NA</span>`;
    if (k === 'tonal') return `<span style="${base}background:${t.tint};color:${t.accT}">N</span>`;
    if (k === 'icon') return `<span style="${base}background:${t.fill}">${t.i('user', sz * 0.5, t.ink2)}</span>`;
    return `<span style="${base}background:${cols[i % 4]};color:#fff">${['NA', 'PS', 'RK', 'AM'][i % 4]}</span>`; };
  if (o.k === 'stack') return `<div style="display:flex">${[0, 1, 2].map(i => `<span style="margin-left:${i ? -12 : 0}px;border-radius:50%;box-shadow:0 0 0 2px ${t.view}">${one('photo', i, 40)}</span>`).join('')}<span style="margin-left:-12px;width:40px;height:40px;border-radius:50%;background:${t.fill};box-shadow:0 0 0 2px ${t.view};display:grid;place-items:center;font-size:14px;font-weight:700">+3</span></div>`;
  const wrap = (x, i) => o.k === 'ring' ? `<span style="padding:4px;border-radius:50%;background:${i ? C.rgba(t.ink, 0.2) : `conic-gradient(${t.acc},#f5c211,${t.acc})`}"><span style="display:block;padding:2px;border-radius:50%;background:${t.view}">${x}</span></span>` : o.k === 'dot' ? `<span style="position:relative">${x}<span style="position:absolute;right:0;bottom:0;width:13px;height:13px;border-radius:50%;background:${i ? '#c88800' : '#26a269'};box-shadow:0 0 0 2px ${t.view}"></span></span>` : x;
  return `<div style="display:flex;gap:12px;align-items:center">${[0, 1, 2].map(i => wrap(one(o.k, i, i === 2 ? 32 : s), i)).join('')}</div>`; });

// Image
def('image', [
  { n: 'Rounded', k: 'std', r: 12, f: 'libadwaita, most apps', d: 'A picture with rounded corners and nothing on top.' },
  { n: 'Square', k: 'std', r: 0, f: 'Carbon, editorial' },
  { n: 'Large radius', k: 'std', r: 22, f: 'HarmonyOS, iOS 26' },
  { n: 'Inner stroke', k: 'stroke', r: 12, f: 'Apple artwork, GNOME Music', d: 'Faint line so light pictures keep an edge.' },
  { n: 'Shadow', k: 'shadow', r: 10, f: 'Apple Music Now Playing', d: 'Picture lifts off the page.' },
  { n: 'Caption below', k: 'cap', r: 10, f: 'Material, Ant Image' },
  { n: 'Preview on click', k: 'zoom', r: 10, f: 'Ant Image preview, Arco', d: 'Shows a zoom hint on hover.' },
  { n: 'Placeholder icon', k: 'ph', r: 12, f: 'Every system while loading', d: 'Icon on grey until the picture loads.' },
  { n: 'Circle crop', k: 'std', r: 999, f: 'Profile pictures' },
  { n: 'Squircle', k: 'squircle', gk: 3, f: 'Apple app icons, HarmonyOS', d: 'Smooth corners, not plain arcs.' }
], (o, t) => { const W = 180, Hh = 110; const rad = o.r >= 999 ? '50%' : R(o.r);
  if (o.k === 'ph') return `<div style="width:${W}px;height:${Hh}px;border-radius:${rad};background:${t.fill};display:grid;place-items:center">${t.i('image', 32, C.rgba(t.ink, 0.35))}</div>`;
  if (o.k === 'squircle') return `<div style="width:110px;height:110px;clip-path:path('M55 0C95 0 110 15 110 55S95 110 55 110 0 95 0 55 15 0 55 0Z')">${H.art('d', 'width:100%;height:100%')}</div>`;
  const sz = o.r >= 999 ? `width:${Hh}px;height:${Hh}px;` : `width:${W}px;height:${Hh}px;`;
  const img = `<div style="position:relative;${sz}border-radius:${rad};overflow:hidden;${o.k === 'shadow' ? 'box-shadow:0 10px 24px rgba(0,0,0,.3);' : ''}">${H.art('a', 'position:absolute;inset:0')}${o.k === 'stroke' ? `<span style="position:absolute;inset:0;border-radius:${rad};box-shadow:inset 0 0 0 1px rgba(0,0,0,.12)"></span>` : ''}${o.k === 'zoom' ? `<span style="position:absolute;inset:0;background:rgba(0,0,0,.35);display:grid;place-items:center;color:#fff;font-size:12px;font-weight:700">${ic('eye', 20, '#fff', { sw: 1.8, cap: 'round' })}</span>` : ''}</div>`;
  return o.k === 'cap' ? `<div style="text-align:left">${img}<div style="font-size:12px;color:${t.ink2};margin-top:4px">Ladakh, Sept 2026</div></div>` : img; });

// Shortcut label
def('shortcutlabel', [
  { n: 'Adwaita key caps', k: 'cap', f: 'GtkShortcutLabel', d: 'Each key in a light box.' },
  { n: 'Raised keys', k: 'raised', f: 'Docs sites, KDE', d: 'Keys look pressed into the page.' },
  { n: 'macOS symbols', k: 'mac', f: 'macOS menus', d: '\u2318\u21e7F, no boxes.' },
  { n: 'Windows text', k: 'win', f: 'Windows menus', d: 'Ctrl+Shift+F as plain text.' },
  { n: 'Outlined', k: 'outline', f: 'GitHub, Linear' },
  { n: 'Dark keys', k: 'dark', f: 'Figma, Raycast' },
  { n: 'Accent keys', k: 'acc', d: 'Keys tinted with the accent.' },
  { n: 'Joined', k: 'joined', d: 'All keys in one box.' },
  { n: 'Square', k: 'square', f: 'IBM Carbon' },
  { n: 'Tiny muted', k: 'muted', f: 'Menus and tooltips', d: 'Small and grey beside a label.' }
], (o, t) => { const keys = o.k === 'mac' ? ['\u2318', '\u21e7', 'F'] : ['Ctrl', 'Shift', 'F'];
  if (o.k === 'mac') return `<span style="font-size:15px;color:${t.ink2};letter-spacing:.08em">${keys.join('')}</span>`;
  if (o.k === 'win' || o.k === 'muted') return `<span style="font-size:${o.k === 'muted' ? 12 : 14}px;color:${t.ink2}">${o.k === 'muted' ? 'Find all ' : ''}<span style="${o.k === 'muted' ? 'opacity:.75' : ''}">${keys.join('+')}</span></span>`;
  if (o.k === 'joined') return `<span style="padding:4px 8px;border-radius:8px;background:${t.fill};font-size:12px;font-weight:600">${keys.join(' + ')}</span>`;
  const cap = s => { let st = `display:inline-block;min-width:22px;padding:2px 8px;border-radius:${o.k === 'square' ? 0 : 4}px;font-size:12px;font-weight:600;text-align:center;`;
    st += o.k === 'raised' ? `background:${t.view};box-shadow:0 0 0 1px ${t.sep},0 2px 0 ${C.rgba(t.ink, 0.25)};` : o.k === 'outline' ? `box-shadow:inset 0 0 0 1px ${C.rgba(t.ink, 0.25)};` : o.k === 'dark' ? 'background:#2e2e33;color:#fff;' : o.k === 'acc' ? `background:${t.tint};color:${t.accT};` : o.k === 'square' ? `background:${t.fill};` : `background:${t.fill};`; return `<span style="${st}">${s}</span>`; };
  return `<span style="display:inline-flex;gap:4px;align-items:center">${keys.map(cap).join('')}</span>`; });

// Media controls
def('media', [
  { n: 'Adwaita OSD', k: 'osd', f: 'GNOME Videos (Showtime), Totem', d: 'Dark bar over the video, round buttons.' },
  { n: 'Apple', k: 'apple', f: 'AVKit, QuickTime', d: 'Floating glass bar.' },
  { n: 'Raag bar', k: 'bar', f: 'Spotify, Apple Music mini player', d: 'Cover, title, controls at the bottom.' },
  { n: 'Big play', k: 'big', f: 'YouTube start, Material', d: 'Large play button in the middle.' },
  { n: 'Windows', k: 'win', f: 'Windows Media Player', d: 'Flat bar with time on both sides.' },
  { n: 'HarmonyOS', k: 'pill', f: 'HarmonyOS Video, Huawei Music', d: 'Pill play button, thick timeline.' },
  { n: 'Now playing card', k: 'card', f: 'iOS Control Center, GNOME media', d: 'Card with cover, title and controls.' },
  { n: 'Minimal', k: 'min', f: 'Instagram, TikTok', d: 'Only a thin timeline.' },
  { n: 'Wave line', k: 'wave', f: 'Raag, Android 13 media controls', d: 'Previous, Play and Next under a wave line that is also the seek bar.' },
  { n: 'Accent play', k: 'bar', acc: 1, d: 'Play button in accent.' }
], (o, t) => { const tl = (c, tr, h) => `<span style="flex:1;height:${h || 4}px;border-radius:999px;background:${tr};position:relative"><span style="position:absolute;left:0;top:0;bottom:0;width:38%;border-radius:999px;background:${c}"></span></span>`;
  const vid = inner => `<div style="position:relative;width:236px;height:130px;border-radius:12px;overflow:hidden">${H.art('b', 'position:absolute;inset:0')}${inner}</div>`;
  const wb = (n, s) => `<span style="display:grid;place-items:center;width:${s}px;height:${s}px">${ic(n, s * 0.55, '#fff', { sw: 2, cap: 'round', fill: n === 'play' || n === 'pause' ? 1 : 0 })}</span>`;
  if (o.k === 'osd') return vid(`<div style="position:absolute;left:8px;right:8px;bottom:8px;display:flex;align-items:center;gap:8px;padding:4px 12px 4px 4px;border-radius:12px;background:rgba(0,0,0,.65);color:#fff;font-size:12px">${wb('pause', 28)}<span>1:12</span>${tl('#fff', 'rgba(255,255,255,.3)')}<span>3:04</span>${wb('vol', 22)}</div>`);
  if (o.k === 'apple') return vid(`<div style="position:absolute;left:10px;right:10px;bottom:10px;padding:8px 12px;border-radius:16px;background:rgba(60,60,67,.55);backdrop-filter:blur(10px);color:#fff;font-size:12px"><div style="display:flex;justify-content:center;gap:12px">${wb('prev', 20)}${wb('pause', 24)}${wb('next', 20)}</div><div style="display:flex;gap:8px;align-items:center">1:12${tl('#fff', 'rgba(255,255,255,.3)')}\u22121:52</div></div>`);
  if (o.k === 'big') return vid(`<span style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:54px;height:54px;border-radius:50%;background:rgba(0,0,0,.55);display:grid;place-items:center">${ic('play', 24, '#fff', { sw: 1.8, cap: 'round', fill: 1 })}</span>`);
  if (o.k === 'min') return vid(`<div style="position:absolute;left:0;right:0;bottom:0;display:flex">${tl('#fff', 'rgba(255,255,255,.3)', 3).replace('border-radius:999px;background:rgba', 'border-radius:0;background:rgba')}</div>`);
  if (o.k === 'win') return vid(`<div style="position:absolute;left:0;right:0;bottom:0;padding:8px 12px;background:${C.rgba(t.view, 0.92)};color:${t.ink};font-size:12px"><div style="display:flex;gap:8px;align-items:center">1:12${tl(t.acc, C.rgba(t.ink, 0.2))}3:04</div><div style="display:flex;justify-content:center;gap:12px;margin-top:4px">${['prev', 'pause', 'next'].map(n => t.i(n, 16, t.ink)).join('')}</div></div>`);
  if (o.k === 'pill') return vid(`<div style="position:absolute;left:10px;right:10px;bottom:10px;display:flex;align-items:center;gap:8px;color:#fff;font-size:12px"><span style="display:grid;place-items:center;width:40px;height:28px;border-radius:999px;background:rgba(255,255,255,.9)">${ic('pause', 16, '#000', { sw: 1.8, cap: 'round', fill: 1 })}</span>${tl('#fff', 'rgba(255,255,255,.35)', 6)}<span>3:04</span></div>`);
  if (o.k === 'wave') { const fb = n => iconBtn({ k: 'flat', r: 999, s: 34 }, t, n); return `<div style="display:flex;flex-direction:column;gap:8px;width:260px;padding:12px 16px;border-radius:24px;background:${t.view};box-shadow:0 0 0 1px ${t.sep}"><div style="display:flex;align-items:center;gap:8px;font-size:12px;color:${t.ink2};font-variant-numeric:tabular-nums"><span>1:24</span><span style="flex:1">${window.MUS.wave(t, 150, 0.37)}</span><span>3:48</span></div><div style="display:flex;align-items:center;justify-content:center;gap:12px">${fb('prev')}<span role="button" aria-label="Pause" style="display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:${t.acc}">${ic('pause', 16, t.onAcc, { sw: 1.8, cap: 'round', fill: 1 })}</span>${fb('next')}</div></div>`; }
  if (o.k === 'card') return `<div style="width:200px;padding:12px;border-radius:24px;background:${t.view};box-shadow:${t.sh(2) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(2)};text-align:left"><div style="display:flex;gap:12px;align-items:center">${H.art('d', 'width:44px;height:44px;border-radius:8px;flex:none')}<div style="min-width:0"><b style="font-size:14px">Rule Breakers</b><div style="font-size:12px;color:${t.ink2}">Powfu</div></div></div><div style="display:flex;align-items:center;margin:12px 0 4px">${tl(t.ink, C.rgba(t.ink, 0.15))}</div><div style="display:flex;justify-content:space-around">${['prev', 'pause', 'next'].map((n, i) => t.i(n, i === 1 ? 24 : 20, t.ink)).join('')}</div></div>`;
  const play = `<span style="display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:${o.acc ? t.acc : t.ink};flex:none">${ic('pause', 16, o.acc ? t.onAcc : t.view, { sw: 1.8, cap: 'round', fill: 1 })}</span>`;
  return `<div style="width:236px;border-radius:12px;background:${t.view};box-shadow:0 0 0 1px ${t.sep};overflow:hidden"><div style="display:flex;align-items:center;gap:8px;padding:8px">${H.art('d', 'width:36px;height:36px;border-radius:8px;flex:none')}<div style="flex:1;min-width:0;text-align:left"><b style="font-size:12px">Rule Breakers</b><div style="font-size:12px;color:${t.ink2}">Powfu</div></div>${t.i('prev', 16, t.ink)}${play}${t.i('next', 16, t.ink)}</div><div style="height:3px;background:${t.fill}"><span style="display:block;width:38%;height:100%;background:${o.acc ? t.acc : t.ink}"></span></div></div>`; });

// Lyrics
// Demo words are written for Taara, not taken from a real song.
window.LYR = ['Streetlights hum a quiet tune', 'I take the long way home', 'The night is wide and so are we', 'And nowhere left to go', 'Hold the corner of the sky', 'Until the morning comes'];
def('lyrics', [
  { n: 'Peek and expand', k: 'peek', r: 24, f: 'Phone music players', d: 'A lyrics sheet under the player. Swipe it up for full-screen lyrics.' },
  { n: 'Full screen synced', k: 'full', f: 'Phone music players', d: 'The current line is ink; the others are secondary text.' },
  { n: 'Word by word', k: 'karaoke', f: 'Karaoke apps', d: 'Each word lights up as it is sung.' },
  { n: 'Plain text', k: 'plain', f: 'Desktop players, unsynced lyrics', d: 'No timing. Reads like a page.' },
  { n: 'Side panel', k: 'side', r: 16, f: 'Desktop music players', d: 'Lyrics beside the player on wide windows.' },
  { n: 'Line in the bar', k: 'bar', r: 12, f: 'Car displays', d: 'Only the current line, under the song title.' },
  { n: 'With translation', k: 'trans', f: 'Music apps in Asia', d: 'A translated line under each sung line.' }
], (o, t) => { const L = window.LYR, cur = 2;
  const ph = (inner, w, h) => `<div style="position:relative;width:${w || 170}px;height:${h || 290}px;border-radius:22px;overflow:hidden;background:${t.win};box-shadow:0 0 0 1px ${t.sep};text-align:left;font-size:12px;color:${t.ink};flex:none">${inner}</div>`;
  const tl = (w) => window.MUS.wave(t, w || 142, 0.4);
  const ctr = s => `<div style="display:flex;justify-content:center;align-items:center;gap:16px">${t.i('prev', s, t.ink)}<span style="display:grid;place-items:center;width:${s * 2}px;height:${s * 2}px;border-radius:50%;background:${t.acc}">${ic('pause', s, t.onAcc, { sw: 1.8, cap: 'round', fill: 1 })}</span>${t.i('next', s, t.ink)}</div>`;
  const song = `<b style="font-size:13px">Long Way Home</b><div style="color:${t.ink2}">The Quiet Hours</div>`;
  const line = (s, i) => `<div style="margin:0 0 10px;font-size:13px;line-height:1.25;font-weight:700;color:${i === cur ? t.ink : t.ink2}">${s}</div>`;
  const full = (lines, foot) => `<div style="position:absolute;inset:0;padding:12px;background:${t.view};display:flex;flex-direction:column"><div style="display:flex;align-items:center;gap:8px;margin-bottom:12px">${t.i('down', 16, t.ink)}${H.art('d', 'width:28px;height:28px;border-radius:8px;flex:none')}<div style="flex:1;min-width:0;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"><b>Long Way Home</b><div style="color:${t.ink2};font-size:12px">The Quiet Hours</div></div></div><div style="flex:1;overflow:hidden">${lines}</div>${foot === false ? '' : `<div style="padding-top:8px;font-size:12px;color:${t.ink2};margin-bottom:6px">Synced lyrics · 02 Long Way Home.lrc</div><div>${tl()}<div style="margin-top:8px">${ctr(12)}</div></div>`}</div>`;
  const synced = L.slice(1).map((s, i) => line(s, i + 1)).join('');
  if (o.k === 'peek') {
    const player = `<div style="padding:10px 14px 0;text-align:center"><div style="display:flex;justify-content:space-between;margin-bottom:4px">${t.i('down', 16, t.ink)}<span style="display:flex;gap:6px">${t.i('lyric', 16, t.ink)}${t.i('more', 16, t.ink)}</span></div>${H.art('d', 'width:72px;height:72px;border-radius:16px;margin:0 auto 8px')}${song}<div style="margin:10px 0">${tl()}</div>${ctr(12)}</div>`;
    const sheet = `<div style="position:absolute;left:0;right:0;bottom:0;padding:0 12px 12px;border-radius:${R(o.r)} ${R(o.r)} 0 0;background:${t.view};box-shadow:${t.sh(3)}"><span style="display:block;width:32px;height:4px;border-radius:4px;background:${C.rgba(t.ink, 0.25)};margin:6px auto 8px"></span><div style="font-size:12px;font-weight:700;color:${t.ink2};margin-bottom:4px">Lyrics</div><div style="font-size:13px;font-weight:700;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${L[cur]}</div><div style="font-size:13px;font-weight:700;color:${t.ink2};line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${L[cur + 1]}</div></div>`;
    const arrow = `<div style="display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11px;color:${t.ink2};width:56px;text-align:center">${t.i('up', 18, t.ink2)}Swipe up</div>`;
    return `<div style="display:flex;align-items:center;gap:8px">${ph(player + sheet)}${arrow}${ph(full(synced))}</div>`; }
  if (o.k === 'full') return ph(full(synced), o.w, o.h);
  if (o.k === 'karaoke') { const w = L[cur].split(' '); return ph(full(line(L[1], 1) + `<div style="margin:0 0 10px;font-size:15px;line-height:1.25;font-weight:700">${w.map((x, i) => `<span style="color:${i < 3 ? t.ink : C.rgba(t.ink, 0.3)};font-size:${i === 2 ? 19 : 15}px">${x}</span>`).join(' ')}</div>` + L.slice(3).map((s, i) => line(s, i + 3)).join(''))); }
  if (o.k === 'plain') return ph(full(L.map(s => `<div style="font-size:13px;line-height:1.5">${s}</div>`).join(''), false));
  if (o.k === 'trans') return ph(full([1, 2, 3].map(i => `${line(L[i], i).replace('margin:0 0 10px', 'margin:0')}<div style="margin:0 0 10px;font-size:12px;color:${t.ink2}">${['Ruta larga a casa', 'La noche es amplia, y nosotros también', 'Y ningún lugar adonde ir'][i - 1]}</div>`).join('')));
  if (o.k === 'side') return `<div style="display:flex;width:300px;height:180px;border-radius:12px;overflow:hidden;background:${t.win};box-shadow:0 0 0 1px ${t.sep};text-align:left;font-size:12px;color:${t.ink}"><div style="flex:1;padding:14px;text-align:center">${H.art('d', 'width:72px;height:72px;border-radius:16px;margin:0 auto 8px')}${song}<div style="margin:8px 0">${tl(112)}</div>${ctr(10)}</div><div style="width:140px;margin:8px;padding:10px;border-radius:${R(o.r)};background:${t.view}">${L.slice(1, 5).map((s, i) => `<div style="margin-bottom:6px;font-size:12px;line-height:1.3;font-weight:700;color:${i + 1 === cur ? t.ink : t.ink2}">${s}</div>`).join('')}</div></div>`;
  return `<div style="display:flex;align-items:center;gap:8px;width:236px;padding:8px;border-radius:${R(o.r)};background:${t.view};box-shadow:0 0 0 1px ${t.sep};text-align:left">${H.art('d', 'width:36px;height:36px;border-radius:8px;flex:none')}<div style="flex:1;min-width:0;font-size:12px"><b>Long Way Home</b><div style="color:${t.ink2};white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${L[cur]}</div></div>${t.i('pause', 16, t.ink)}</div>`; });

// Chart
def('chart', [
  { n: 'Accent bars', k: 'bar', pal: 'acc', f: 'GNOME Usage, Apple Screen Time', d: 'One colour, rounded tops.' },
  { n: 'Multi-colour bars', k: 'bar', pal: 'multi', f: 'Ant Charts (G2), ECharts', d: 'One colour per group.' },
  { n: 'Line', k: 'line', f: 'Apple Stocks, Carbon charts' },
  { n: 'Area', k: 'area', f: 'Material, Fluent charts', d: 'Line with a soft fill.' },
  { n: 'Donut', k: 'donut', f: 'Apple storage, Ant Pie', d: 'Ring split into parts.' },
  { n: 'Square bars', k: 'bar', pal: 'acc', sq: 1, f: 'IBM Carbon charts' },
  { n: 'Stacked bars', k: 'stack', f: 'Banking apps, Fiori', d: 'Parts stacked in each bar.' },
  { n: 'Dots', k: 'dots', f: 'Apple Health', d: 'A dot per day.' },
  { n: 'Heat map', k: 'heat', f: 'GitHub contributions, WHOOP', d: 'Squares shaded by amount.' },
  { n: 'Gradient area', k: 'area', grad: 1, f: 'HarmonyOS Health, Stripe' }
], (o, t) => { const v = [40, 62, 30, 78, 55, 90, 48]; const W = 210, Hh = 90; const multi = ['#3584e4', '#26a269', '#e5a50a', '#e66100', '#9141ac', '#2190a4', '#c64600'];
  if (o.k === 'donut') { const parts = [[0.42, t.acc], [0.28, '#26a269'], [0.18, '#e5a50a'], [0.12, C.rgba(t.ink, 0.15)]]; const r = 32, c = 2 * Math.PI * r; let off = 0;
    return `<div style="display:flex;gap:12px;align-items:center"><svg width="84" height="84" viewBox="0 0 84 84">${parts.map(([p, col]) => { const s = `<circle cx="42" cy="42" r="${r}" fill="none" stroke="${col}" stroke-width="12" stroke-dasharray="${c * p - 2} ${c}" stroke-dashoffset="${-off * c}" transform="rotate(-90 42 42)"/>`; off += p; return s; }).join('')}<text x="42" y="46" text-anchor="middle" font-size="12" font-weight="800" fill="${t.ink}">\u20b918k</text></svg><div style="font-size:12px;text-align:left;line-height:1.7">${['Rent', 'Food', 'Travel', 'Other'].map((l, i) => `<div><span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:${parts[i][1]};margin-right:4px"></span>${l}</div>`).join('')}</div></div>`; }
  if (o.k === 'heat') { const lv = i => (i * 7 + (i >> 2)) % 5, al = [0.1, 0.3, 0.55, 0.8, 1];
    const cell = v => `<span style="width:12px;height:12px;border-radius:4px;background:${C.rgba(t.acc, al[v])};box-shadow:inset 0 0 0 1px ${C.rgba(t.ink, 0.14)}"></span>`;
    const days = ['Mon', '', 'Wed', '', 'Fri', '', ''].map(d => `<span style="height:12px;line-height:12px">${d}</span>`).join('');
    return `<figure role="img" aria-label="Songs played each day over 8 weeks. Most days have some plays; Fridays have the most." style="margin:0;font-size:12px;color:${t.ink2};text-align:left"><div style="display:grid;grid-template-columns:28px repeat(8,12px);column-gap:4px;margin-bottom:4px"><span></span><span style="grid-column:span 4">Oct</span><span style="grid-column:span 4">Nov</span></div><div style="display:flex;gap:4px"><div style="display:grid;grid-template-rows:repeat(7,12px);row-gap:4px;width:28px">${days}</div><div style="display:grid;grid-template-rows:repeat(7,12px);grid-auto-flow:column;grid-auto-columns:12px;gap:4px">${Array.from({ length: 56 }, (_, i) => cell(lv(i))).join('')}</div></div><div style="display:flex;align-items:center;gap:4px;margin-top:8px;padding-left:32px">Less ${[0, 1, 2, 3, 4].map(cell).join('')} More</div></figure>`; }
  const axis = `<line x1="0" y1="${Hh}" x2="${W}" y2="${Hh}" stroke="${t.sep}"/>${[0.33, 0.66].map(y => `<line x1="0" y1="${Hh * y}" x2="${W}" y2="${Hh * y}" stroke="${t.sep}" stroke-dasharray="2 3"/>`).join('')}`;
  const bw = 20, gap = (W - v.length * bw) / (v.length - 1);
  if (o.k === 'bar' || o.k === 'stack') return `<svg width="${W}" height="${Hh + 14}">${axis}${v.map((x, i) => { const h = x / 100 * Hh, X = i * (bw + gap); if (o.k === 'stack') return `<rect x="${X}" y="${Hh - h}" width="${bw}" height="${h * 0.55}" fill="${t.acc}" rx="2"/><rect x="${X}" y="${Hh - h * 0.45}" width="${bw}" height="${h * 0.45}" fill="${C.rgba(t.acc, 0.4)}"/>`; return `<rect x="${X}" y="${Hh - h}" width="${bw}" height="${h}" rx="${o.sq ? 0 : 5}" fill="${o.pal === 'multi' ? multi[i] : i === 5 ? t.acc : C.rgba(t.acc, 0.45)}"/>`; }).join('')}${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => `<text x="${i * (bw + gap) + bw / 2}" y="${Hh + 12}" text-anchor="middle" font-size="9" fill="${t.ink2}">${d}</text>`).join('')}</svg>`;
  const pts = v.map((x, i) => [i * W / (v.length - 1), Hh - x / 100 * Hh]);
  if (o.k === 'dots') return `<svg width="${W}" height="${Hh}">${axis}${pts.map(([x, y]) => `<circle cx="${Math.min(W - 5, Math.max(5, x))}" cy="${y}" r="5" fill="${t.acc}"/>`).join('')}</svg>`;
  const path = pts.map((p, i) => (i ? 'L' : 'M') + p[0] + ' ' + p[1]).join(' ');
  return `<svg width="${W}" height="${Hh}"><defs><linearGradient id="tg${o.grad ? 1 : 0}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.grad ? '#c061cb' : t.acc}" stop-opacity=".45"/><stop offset="1" stop-color="${t.acc}" stop-opacity="0"/></linearGradient></defs>${axis}${o.k === 'area' ? `<path d="${path} L${W} ${Hh} L0 ${Hh} Z" fill="url(#tg${o.grad ? 1 : 0})"/>` : ''}<path d="${path}" fill="none" stroke="${t.acc}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/></svg>`; });

// Code block
def('code', [
  { n: 'Adwaita', k: 'std', r: 8, f: 'GNOME Builder, GtkSourceView Adwaita scheme' },
  { n: 'Dark always', k: 'dark', r: 10, f: 'GitHub dark, VS Code', d: 'Dark even in light mode.' },
  { n: 'Line numbers', k: 'std', r: 8, nums: 1, f: 'Every editor' },
  { n: 'Copy button', k: 'std', r: 10, copy: 1, f: 'Docs sites, Panna', d: 'Copy at the top right.' },
  { n: 'Title bar', k: 'title', r: 10, f: 'Carbon CodeSnippet, Notion', d: 'File name and language on top.' },
  { n: 'Inline code', k: 'inline', f: 'Markdown inline code' },
  { n: 'Square', k: 'std', r: 0, f: 'IBM Carbon' },
  { n: 'Tinted', k: 'tint', r: 10, d: 'Background tinted with the accent.' },
  { n: 'Terminal', k: 'term', r: 10, f: 'GNOME Console, Ptyxis', d: 'Prompt with a dollar sign.' },
  { n: 'Accent bar', k: 'bar', r: 4, f: 'Callout style', d: 'Line at the left edge.' }
], (o, t) => { if (o.k === 'inline') return `<span style="font-size:14px">Run <code style="padding:2px 8px;border-radius:8px;background:${t.hover};font-family:'JetBrains Mono',monospace;font-size:12.5px">cargo build</code> to build Raag.</span>`;
  const dark = o.k === 'dark' || o.k === 'term'; const bg = dark ? '#1e1e24' : o.k === 'tint' ? C.mix(t.view, t.acc, 0.08) : t.mode === 'dark' ? '#1f1f24' : '#f6f5f4';
  const kw = dark ? '#ff7b72' : '#c01c28', fn = dark ? '#d2a8ff' : '#813d9c', st = dark ? '#a5d6ff' : '#1a5fb4', tx = dark ? '#e6edf3' : t.ink;
  const lines = o.k === 'term' ? [`<span style="color:#8ff0a4">nave@zenbook</span>:<span style="color:#99c1f1">~/raag</span>$ cargo run`, `<span style="color:#c0bfbc">   Compiling raag v0.2.2</span>`] : [`<span style="color:${kw}">fn</span> <span style="color:${fn}">main</span>() {`, `    <span style="color:${fn}">println!</span>(<span style="color:${st}">"Raag"</span>);`, `}`];
  const body = `<pre style="margin:0;padding:12px 12px;font-family:'JetBrains Mono',monospace;font-size:11.5px;line-height:1.6;color:${tx};text-align:left;white-space:pre">${lines.map((l, i) => o.nums ? `<span style="color:${C.rgba(tx, 0.35)};display:inline-block;width:16px">${i + 1}</span>${l}` : l).join('\n')}</pre>`;
  const head = o.k === 'title' ? `<div style="display:flex;justify-content:space-between;padding:8px 12px;font-size:12px;color:${t.ink2};box-shadow:inset 0 -1px 0 ${t.sep}"><span>main.rs</span><span>Rust</span></div>` : '';
  return `<div style="position:relative;width:236px;border-radius:${R(o.r)};background:${bg};${o.k === 'std' || o.k === 'title' ? `box-shadow:0 0 0 1px ${t.sep};` : ''}${o.k === 'bar' ? `box-shadow:inset 3px 0 0 ${t.acc};` : ''}overflow:hidden">${head}${body}${o.copy ? `<span style="position:absolute;right:6px;top:6px">${iconBtn({ k: 'neutral', r: 6, s: 24 }, t, 'copy')}</span>` : ''}</div>`; });

// QR code
def('qrcode', [
  { n: 'Plain', k: 'sq', f: 'Ant QRCode, HarmonyOS QRCode' },
  { n: 'Rounded dots', k: 'dot', f: 'WeChat, Alipay styles', d: 'Round modules.' },
  { n: 'Accent colour', k: 'sq', acc: 1, d: 'Modules in the accent colour.' },
  { n: 'Logo in middle', k: 'sq', logo: 1, f: 'WeChat, Ant QRCode icon', d: 'App icon in the centre.' },
  { n: 'Card', k: 'card', f: 'Apple Wallet, Ko-fi', d: 'In a card with a title.' },
  { n: 'Rounded eyes', k: 'eye', f: 'Modern QR styles', d: 'Corner squares are rounded.' },
  { n: 'Inverted', k: 'inv', f: 'Dark mode QR', d: 'Light modules on dark.' },
  { n: 'With link below', k: 'link', f: 'Share sheets', d: 'Short link under the code.' },
  { n: 'Expired overlay', k: 'exp', f: 'Ant QRCode status', d: 'Faded with Refresh.' },
  { n: 'Framed', k: 'frame', f: 'Payment stands', d: 'Corner brackets around it.' }
], (o, t) => { const N = 21; const bits = []; let s = 7; for (let i = 0; i < N * N; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; bits.push(s % 100 < 47); }
  const eye = (x, y) => { for (let a = 0; a < 7; a++) for (let b = 0; b < 7; b++) bits[(y + a) * N + x + b] = a === 0 || a === 6 || b === 0 || b === 6 || (a > 1 && a < 5 && b > 1 && b < 5); for (let a = -1; a < 8; a++) for (let b = -1; b < 8; b++) { const Y = y + a, X = x + b; if (Y >= 0 && X >= 0 && Y < N && X < N && (a === -1 || b === -1 || a === 7 || b === 7)) bits[Y * N + X] = false; } };
  eye(0, 0); eye(N - 7, 0); eye(0, N - 7);
  const inv = o.k === 'inv'; const fg = inv ? '#ffffff' : o.acc ? t.acc : '#000000', bg = inv ? '#1e1e24' : '#ffffff'; const m = 4;
  const isEye = (x, y) => (x < 7 && y < 7) || (x >= N - 7 && y < 7) || (x < 7 && y >= N - 7);
  let cells = ''; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (bits[y * N + x]) { if (o.logo && x > 7 && x < 13 && y > 7 && y < 13) continue; if (o.k === 'eye' && isEye(x, y)) continue; cells += o.k === 'dot' && !isEye(x, y) ? `<circle cx="${x * m + 2}" cy="${y * m + 2}" r="1.8" fill="${fg}"/>` : `<rect x="${x * m}" y="${y * m}" width="${m}" height="${m}" fill="${fg}"/>`; }
  if (o.k === 'eye') [[0, 0], [N - 7, 0], [0, N - 7]].forEach(([x, y]) => { cells += `<rect x="${x * m + 2}" y="${y * m + 2}" width="${7 * m - 4}" height="${7 * m - 4}" rx="7" fill="none" stroke="${fg}" stroke-width="4"/><rect x="${(x + 2) * m}" y="${(y + 2) * m}" width="${3 * m}" height="${3 * m}" rx="3" fill="${fg}"/>`; });
  const S = N * m; const svg = `<svg width="${S + 16}" height="${S + 16}" viewBox="-8 -8 ${S + 16} ${S + 16}" style="border-radius:8px;background:${bg};display:block"><rect x="-8" y="-8" width="${S + 16}" height="${S + 16}" fill="${bg}"/>${cells}${o.logo ? `<rect x="${8.5 * m}" y="${8.5 * m}" width="${4 * m}" height="${4 * m}" rx="4" fill="#3d3846"/>` : ''}</svg>`;
  if (o.k === 'card') return `<div style="padding:16px;border-radius:24px;background:${t.view};box-shadow:${t.sh(1) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(1)};text-align:center"><b style="display:block;font-size:14px;margin-bottom:8px">Support Taara</b>${svg}<div style="font-size:12px;color:${t.ink2};margin-top:8px">ko-fi.com/taaraapps</div></div>`;
  if (o.k === 'link') return `<div style="text-align:center">${svg}<div style="font-size:12px;color:${t.accT};margin-top:8px;font-weight:600">ko-fi.com/taaraapps</div></div>`;
  if (o.k === 'exp') return `<div style="position:relative">${svg}<div style="position:absolute;inset:0;border-radius:8px;background:${C.rgba(t.view, 0.9)};display:grid;place-items:center;align-content:center;gap:4px;font-size:12px"><span>Code expired</span><b style="color:${t.accT}">Refresh</b></div></div>`;
  if (o.k === 'frame') return `<div style="position:relative;padding:8px">${['left:0;top:0;border-width:3px 0 0 3px', 'right:0;top:0;border-width:3px 3px 0 0', 'left:0;bottom:0;border-width:0 0 3px 3px', 'right:0;bottom:0;border-width:0 3px 3px 0'].map(p => `<span style="position:absolute;${p};width:18px;height:18px;border-style:solid;border-color:${t.acc}"></span>`).join('')}${svg}</div>`;
  return svg; });

// Scrolling text
def('marquee', [
  { n: 'Fade ends and scroll', k: 'fade', f: 'Apple Music, HarmonyOS Marquee', d: 'Long title scrolls, ends fade out.' },
  { n: 'Ellipsis', k: 'ell', f: 'GTK default, libadwaita', d: 'Cut with \u2026 and no motion. Taara default.' },
  { n: 'Two lines', k: 'two', f: 'Material, Spotify', d: 'Wraps to a second line, then cuts.' },
  { n: 'Scroll on hover', k: 'hover', f: 'Windows media flyout', d: 'Still until the pointer is over it.' },
  { n: 'Bounce', k: 'bounce', f: 'Car stereos, Android Auto', d: 'Scrolls to the end and back.' },
  { n: 'Middle ellipsis', k: 'mid', f: 'macOS file names, GTK middle mode', d: 'Keeps the start and the end.' },
  { n: 'Smaller font', k: 'shrink', f: 'iOS adjustsFontSize', d: 'Text shrinks to fit.' },
  { n: 'Fade at end only', k: 'fadeend', f: 'Spotify, Chrome tabs', d: 'Text fades at the right, no motion.' },
  { n: 'Ticker', k: 'ticker', f: 'News tickers', d: 'Loops without stopping.' },
  { n: 'Tooltip on hover', k: 'tip', f: 'Ant Typography ellipsis tooltip', d: 'Cut, and the full text shows on hover.' }
], (o, t) => { const s = 'Death bed (coffee for your head) \u2014 Powfu feat. beabadoobee';
  const css = '<style>@keyframes tmq{0%,15%{transform:translateX(0)}85%,100%{transform:translateX(-58%)}}@keyframes tmb{0%,10%{transform:translateX(0)}50%,60%{transform:translateX(-58%)}100%{transform:translateX(0)}}@keyframes ttk{from{transform:translateX(0)}to{transform:translateX(-50%)}}</style>';
  const box = (inner, extra) => `<div style="width:180px;overflow:hidden;white-space:nowrap;font-size:14px;font-weight:600;text-align:left;${extra || ''}">${inner}</div>`;
  const mask = 'mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);';
  const g = { fade: box(`<span style="display:inline-block;animation:tmq 5s linear 1">${s}</span>`, mask),
    ell: box(s, 'text-overflow:ellipsis'), two: `<div style="width:180px;font-size:14px;font-weight:600;text-align:left;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${s}</div>`,
    hover: `<style>.tmh{display:inline-block}.tmh-b:hover .tmh,.tmh-b:focus-visible .tmh{animation:tmq 5s linear 1}@media (prefers-reduced-motion:reduce){.tmh-b .tmh{animation:none!important}}</style><div class="tmh-b" tabindex="0" title="${s}" aria-label="${s}" style="width:180px;overflow:hidden;white-space:nowrap;font-size:14px;font-weight:600;text-align:left;text-overflow:ellipsis"><span class="tmh">${s}</span></div><div style="font-size:12px;color:${t.ink2};margin-top:4px">Point at it or Tab to it: it scrolls once</div>`,
    bounce: box(`<span style="display:inline-block;animation:tmb 5s ease-in-out 1">${s}</span>`), mid: box('Death bed (coffee\u2026beabadoobee'),
    shrink: box(s, 'font-size:9px'), fadeend: box(s, 'mask-image:linear-gradient(90deg,#000 75%,transparent);-webkit-mask-image:linear-gradient(90deg,#000 75%,transparent)'),
    ticker: box(`<span style="display:inline-block;animation:ttk 5s linear 1">${s} \u00a0\u00b7\u00a0 ${s} \u00a0\u00b7\u00a0 </span>`),
    tip: `<div style="position:relative">${box(s, 'text-overflow:ellipsis')}<span style="position:absolute;left:0;top:24px;width:200px;padding:4px 8px;border-radius:8px;background:rgba(30,30,34,.92);color:#fff;font-size:12px;white-space:normal;text-align:left">${s}</span></div>` }[o.k];
  return `${css}<div style="display:flex;gap:12px;align-items:center;padding-bottom:${o.k === 'tip' ? 34 : 0}px">${H.art('d', 'width:40px;height:40px;border-radius:8px;flex:none')}<div>${g}${o.k === 'hover' || o.k === 'tip' ? '' : `<div style="font-size:12px;color:${t.ink2};text-align:left">Poems of the Past</div>`}</div></div>`; });

// Drawing tools (Panna whiteboard)
def('ink', [
  { n: 'Floating toolbar', k: 'float', r: 999, f: 'Excalidraw, Apple Freeform', d: 'Tools in a floating bar at the top.' },
  { n: 'Apple tool palette', k: 'apple', r: 16, f: 'PencilKit', d: 'Pens drawn as real tools.' },
  { n: 'Side rail', k: 'rail', r: 12, f: 'Figma, tldraw', d: 'Tools in a column at the left.' },
  { n: 'Windows Ink', k: 'win', r: 8, f: 'Windows Ink toolbar', d: 'Pen buttons with colour drops.' },
  { n: 'Bottom dock', k: 'dock', r: 999, f: 'Samsung Notes, HarmonyOS notes', d: 'Pill dock at the bottom.' },
  { n: 'Header buttons', k: 'head', r: 8, f: 'GNOME apps (Rnote)', d: 'Tools as header bar toggles.' },
  { n: 'Radial menu', k: 'radial', gk: 3, f: 'Microsoft Surface Dial, Krita pop-up', d: 'Circle of tools around the pen.' },
  { n: 'Compact', k: 'float', r: 8, small: 1, f: 'Miro, Notion', d: 'Smaller buttons.' },
  { n: 'Dark bar', k: 'float', r: 12, dark: 1, f: 'Procreate, Concepts' },
  { n: 'With colours row', k: 'colours', r: 14, f: 'Excalidraw style panel', d: 'Tools plus a row of colours.' }
], (o, t) => { const tools = ['edit', 'grid', 'minus', 'image', 'trash']; const cols = ['#241f31', '#e01b24', '#1c71d8', '#26a269', '#e5a50a'];
  const dark = o.dark; const bg = dark ? '#2e2e33' : t.view, fg = dark ? '#fff' : t.ink;
  const tb = (n, i) => { const s = o.small ? 26 : 34; const on = i === 0; return `<span style="display:grid;place-items:center;width:${s}px;height:${s}px;border-radius:${o.r >= 999 ? 999 : 8}px;${on ? `background:${dark ? '#deddda' : t.acc};` : ''}">${ic(n, 16, on ? (dark ? '#241f31' : t.onAcc) : fg, { sw: 1.8, cap: 'round' })}</span>`; };
  const shell = `background:${bg};color:${fg};box-shadow:${t.sh(2) === 'none' ? `0 0 0 1px ${t.sep}` : `0 0 0 1px ${t.sep},${t.sh(2)}`};`;
  const canvas = inner => `<div style="position:relative;width:236px;height:130px;border-radius:12px;background:${t.view};box-shadow:0 0 0 1px ${t.sep};background-image:radial-gradient(${C.rgba(t.ink, 0.15)} 1px,transparent 1px);background-size:14px 14px;overflow:hidden"><svg style="position:absolute;left:70px;top:44px" width="110" height="60"><path d="M5 40 C25 5 45 55 65 25 S95 10 105 30" fill="none" stroke="${t.acc}" stroke-width="3" stroke-linecap="round"/></svg>${inner}</div>`;
  if (o.k === 'apple') return canvas(`<div style="position:absolute;left:16px;right:16px;bottom:8px;display:flex;align-items:flex-end;justify-content:center;gap:12px;padding:4px 12px 0;border-radius:${R(o.r)};${shell}">${['#2e2e33', '#1c71d8', '#e5a50a', '#c0bfbc'].map((c, i) => `<span style="width:12px;height:${i === 1 ? 36 : 28}px;border-radius:8px 6px 0 0;background:linear-gradient(${c} 30%,#f6f5f4 30%)"></span>`).join('')}<span style="display:flex;gap:4px;margin-bottom:8px">${cols.slice(0, 3).map(c => `<span style="width:14px;height:14px;border-radius:50%;background:${c}"></span>`).join('')}</span></div>`);
  if (o.k === 'rail') return canvas(`<div style="position:absolute;left:6px;top:6px;display:flex;flex-direction:column;gap:2px;padding:4px;border-radius:${R(o.r)};${shell}">${tools.slice(0, 4).map(tb).join('')}</div>`);
  if (o.k === 'radial') return canvas(`<div style="position:absolute;left:118px;top:65px;width:0;height:0">${tools.map((n, i) => { const a = i / tools.length * Math.PI * 2 - Math.PI / 2; return `<span style="position:absolute;left:${Math.cos(a) * 44 - 16}px;top:${Math.sin(a) * 44 - 16}px;border-radius:50%;${shell}">${tb(n, i).replace('border-radius:8px', 'border-radius:50%')}</span>`; }).join('')}</div>`);
  if (o.k === 'head') return `<div style="width:236px;border-radius:12px;overflow:hidden;box-shadow:0 0 0 1px ${t.sep}"><div style="display:flex;align-items:center;justify-content:center;gap:2px;height:40px;background:${t.win}">${tools.slice(0, 4).map(tb).join('')}</div>${canvas('').replace('border-radius:12px;', 'border-radius:0;').replace(`box-shadow:0 0 0 1px ${t.sep};`, '')}</div>`;
  const pos = o.k === 'dock' ? 'left:50%;bottom:8px;transform:translateX(-50%);' : 'left:50%;top:8px;transform:translateX(-50%);';
  const extra = o.k === 'win' ? `<span style="width:1px;height:20px;background:${t.sep};margin:0 2px"></span>${cols.slice(1, 4).map(c => `<span style="width:12px;height:12px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:${c};margin:0 4px"></span>`).join('')}` : '';
  const colRow = o.k === 'colours' ? `<div style="display:flex;gap:4px;justify-content:center;padding:4px 0 2px">${cols.map((c, i) => `<span style="width:16px;height:16px;border-radius:8px;background:${c};${i === 2 ? `box-shadow:0 0 0 2px ${t.view},0 0 0 3.5px ${t.acc}` : ''}"></span>`).join('')}</div>` : '';
  return canvas(`<div style="position:absolute;${pos}padding:4px;border-radius:${R(o.r)};${shell}"><div style="display:flex;align-items:center;gap:2px">${tools.map(tb).join('')}${extra}</div>${colRow}</div>`); });
}
