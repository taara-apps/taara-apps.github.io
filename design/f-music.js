// Raag music components: Now playing, Queue, Drag to reorder, Album header, Playing indicator.
// Song, album and lyric text are made up for Taara.
{
const R = H.r;
const SONG = { t: 'Long Way Home', a: 'The Quiet Hours', al: 'Night Walks' };
const TR = [['Streetlights', '3:12'], ['Long Way Home', '3:48'], ['Paper Moon', '2:57'], ['Northbound', '4:05'], ['Until Morning', '3:30']];
const phn = (t, inner, h) => `<div style="position:relative;width:170px;height:${h || 350}px;border-radius:22px;overflow:hidden;background:${t.view};box-shadow:0 0 0 1px ${t.sep};text-align:left;font-size:12px;color:${t.ink};flex:none;font-family:${t.font}">${inner}</div>`;
const BARCSS = '<style>@keyframes tpi0{from{height:4px}to{height:12px}}@keyframes tpi1{from{height:12px}to{height:5px}}@keyframes tpi2{from{height:6px}to{height:11px}}@media (prefers-reduced-motion:reduce){.tpi span{animation:none!important}}</style>';
// Moving bars; play = false draws them still (paused or Reduce Motion).
const bars = (t, play, c) => `${play ? BARCSS : ''}<span class="tpi" role="img" aria-label="${play ? 'Playing' : 'Paused'}" style="display:inline-flex;align-items:flex-end;gap:2px;width:13px;height:12px">${[8, 12, 6].map((h, i) => `<span style="width:3px;height:${h}px;border-radius:1px;background:${c || t.acc};${play ? `animation:tpi${i} ${0.7 + i * 0.15}s ease-in-out infinite alternate` : ''}"></span>`).join('')}</span>`;
const pill = (t, label, pri, icon) => `<span style="display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px;border-radius:999px;font-size:12px;font-weight:700;${pri ? `background:${t.acc};color:${t.onAcc}` : `background:${t.fill};color:${t.ink}`}">${icon ? t.i(icon, 14, 'currentColor') : ''}${label}</span>`;
const circ = (t, icon, s, bg) => `<span style="display:grid;place-items:center;width:${s}px;height:${s}px;border-radius:50%;flex:none;${bg ? `background:${bg};` : ''}">${t.i(icon, s * 0.55, t.ink)}</span>`;
// Wave timeline: wavy up to the playhead while playing, flat after it. Flat everywhere when paused or with Reduce Motion.
const wave = (t, w, frac, flat) => { const p = Math.round(w * (frac || 0.38)); let d = 'M1 6'; for (let x = 1; x <= p; x += 1.5) d += ` L${x.toFixed(1)} ${flat ? 6 : (6 + 3 * Math.sin(x / 11 * 2 * Math.PI)).toFixed(2)}`; return `<svg width="${w}" height="12" viewBox="0 0 ${w} 12" style="display:block" aria-hidden="true"><path d="M${p + 4} 6H${w - 1}" stroke="${C.rgba(t.ink, 0.18)}" stroke-width="3" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${t.acc}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="${p}" y="0" width="3" height="12" rx="1.5" fill="${t.acc}"/></svg>`; };
const tl = t => `<div style="height:4px;border-radius:999px;background:${C.rgba(t.ink, 0.15)}"><span style="display:block;width:38%;height:100%;border-radius:999px;background:${t.acc}"></span></div>`;
const ctr = (t, s) => `<div style="display:flex;justify-content:center;align-items:center;gap:${s}px">${t.i('prev', s, t.ink)}<span style="display:grid;place-items:center;width:${s * 2.6}px;height:${s * 2.6}px;border-radius:50%;background:${t.acc}">${ic('pause', s, t.onAcc, { sw: 1.8, cap: 'round', fill: 1 })}</span>${t.i('next', s, t.ink)}</div>`;
const cap = (t, s) => `<div style="font-size:11px;font-weight:700;color:${t.ink2};margin:10px 0 4px">${s}</div>`;

// One track row: lead is the number column, playing marks the row.
const trow = (t, n, title, sub, lead, trail, css) => `<div style="display:flex;align-items:center;gap:10px;min-height:40px;${css || ''}"><span style="min-width:16px;display:grid;place-items:center;color:${t.ink2};font-size:12px;flex:none">${lead != null ? lead : n}</span><div style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"><div style="font-size:14px">${title}</div>${sub ? `<div style="font-size:12px;color:${t.ink2}">${sub}</div>` : ''}</div>${trail || ''}</div>`;
const grip = t => t.i('grip', 16, t.ink2);

// Playing indicator
def('playing', [
  { n: 'Moving bars', k: 'bars', f: 'Most music players', d: 'Three bars move in the number column. They stop when the song is paused.' },
  { n: 'Speaker icon', k: 'spk', f: 'Desktop music players', d: 'A speaker icon takes the place of the track number.' },
  { n: 'Bold title', k: 'bold', f: 'Simple players', d: 'Only the title turns bold.' },
  { n: 'Filled row', k: 'fill', f: 'Older desktop players', d: 'The whole row is filled.' }
], (o, t) => `<div style="width:230px;padding:4px 12px;border-radius:16px;background:${t.view};box-shadow:0 0 0 1px ${t.sep};text-align:left">${TR.slice(0, 3).map(([s, d], i) => { const on = i === 1;
  const lead = on ? (o.k === 'bars' ? bars(t, 1) : o.k === 'spk' ? t.i('vol', 14, o.k === 'fill' ? t.view : t.ink) : null) : null;
  const css = on && o.k === 'fill' ? `background:${t.acc};color:${t.onAcc};margin:0 -8px;padding:0 8px;border-radius:8px;` : '';
  const title = on && o.k === 'bold' ? `<b>${s}</b>` : s;
  return trow(t, i + 1, title, '', lead, `<span style="font-size:12px;color:${on && o.k === 'fill' ? t.onAcc : t.ink2}">${d}</span>`, css); }).join('')}</div>`, { bg: 'win' });

// Album header
def('albumhead', [
  { n: 'Cover beside title', k: 'side', r: 16, f: 'Desktop music players', d: 'Cover on the left; title, details, Play All and Shuffle on the right. Stacks on phones.' },
  { n: 'Centred', k: 'center', r: 16, f: 'Phone music players', d: 'Cover on top and everything centred.' },
  { n: 'Text on the cover', k: 'over', r: 16, f: 'Streaming apps', d: 'Title over a full-width cover.' }
], (o, t) => { const meta = `<div style="font-size:14px;color:${t.ink2}">${SONG.a} · 2025<br>5 songs, 17 min</div>`;
  const ib = opt('iconbtn');
  const btns = `<div style="display:flex;gap:8px;align-items:center;margin-top:16px">${btnHtml(EL.button.opts[2], t, 'pri', 'Play All', 'play')}${iconBtn(ib, t, 'shuffle')}${iconBtn(Object.assign({}, ib, { k: 'flat' }), t, 'more')}</div>`;
  if (o.k === 'over') return `<div style="position:relative;width:280px;height:140px;border-radius:${R(o.r)};overflow:hidden;text-align:left">${H.art('d', 'position:absolute;inset:0')}<div style="position:absolute;left:14px;bottom:12px;color:#fff"><div style="font:700 32px/1.2 ${t.font}">${SONG.al}</div><div style="font-size:12px;opacity:.85">${SONG.a} · 2025</div></div></div>`;
  if (o.k === 'center') return `<div style="width:260px;text-align:center">${H.art('d', `width:140px;height:140px;border-radius:${R(o.r)};margin:0 auto 12px`)}<div style="font:700 32px/1.2 ${t.font}">${SONG.al}</div>${meta}<div style="display:flex;justify-content:center">${btns}</div></div>`;
  return `<div style="display:flex;gap:24px;align-items:center;width:440px;text-align:left">${H.art('d', `width:160px;height:160px;border-radius:${R(o.r)};flex:none`)}<div style="min-width:0"><div style="font-size:12px;font-weight:700;color:${t.ink2}">Album</div><div style="font:700 32px/1.2 ${t.font}">${SONG.al}</div>${meta}${btns}</div></div>`; });

// Queue
const queue = (t, o, w, nohead) => { const small = (w || 220) < 200;
  const menu = iconBtn({ k: 'flat', r: 999, s: small ? 24 : 34 }, t, 'more');
  const tr = (s, i) => trow(t, '', s[0], SONG.a, H.art('abcdef'[i % 6], 'width:28px;height:28px;border-radius:8px'), o.k === 'flat' ? '' : `<span style="display:flex;align-items:center;gap:2px;flex:none">${menu}${grip(t)}</span>`);
  const head = `<div style="display:flex;align-items:center;justify-content:space-between"><b style="font-size:16px">Queue</b>${btnHtml({ k: 'ghost', r: 999, h: small ? 28 : 34, w: 600, fs: small ? 12 : 14 }, t, 'sec', 'Clear')}</div>`;
  const cov = `<span style="position:relative;display:grid;place-items:center;width:28px;height:28px">${H.art('d', 'position:absolute;inset:0;border-radius:8px')}<span style="position:relative;display:grid;place-items:center;width:28px;height:28px;border-radius:8px;background:rgba(0,0,0,.45)">${bars(t, 1, '#ffffff')}</span></span>`;
  const now = trow(t, '', SONG.t, SONG.a, cov, '');
  const lead = (s, i) => trow(t, '', s[0], SONG.a, H.art('abcdef'[i % 6], 'width:28px;height:28px;border-radius:8px'), '');
  let body;
  if (o.k === 'flat') body = [TR[0], [SONG.t], TR[2], TR[3], TR[4]].map((s, i) => i === 1 ? now : lead(s, i)).join('');
  else if (o.k === 'hist') body = cap(t, 'Played') + lead(TR[0], 0) + cap(t, 'Now playing') + now + cap(t, 'Next') + [TR[2], TR[3]].map(tr).join('');
  else body = cap(t, 'Now playing') + now + cap(t, 'Next from you') + [TR[2], TR[3]].map(tr).join('') + cap(t, 'Then from ' + SONG.al) + lead(TR[4], 4);
  return `<div style="width:${w || 220}px;text-align:left;font-family:${t.font}">${nohead ? '' : head}${body}</div>`; };
window.queueHtml = queue;
def('queue', [
  { n: 'Now, then up next', k: 'sections', f: 'Phone and desktop music players', d: 'The playing song on top, then the songs you added, then what plays after them.' },
  { n: 'One flat list', k: 'flat', f: 'Simple players', d: 'All songs in one list; the playing one is marked.' },
  { n: 'History above', k: 'hist', f: 'Desktop music players', d: 'Played songs stay above the playing one.' }
], (o, t) => `<div style="padding:12px 14px;border-radius:16px;background:${t.view};box-shadow:0 0 0 1px ${t.sep}">${queue(t, o)}</div>`, { bg: 'win' });

// Drag to reorder
def('reorder', [
  { n: 'Handle and drop line', k: 'line', r: 16, f: 'GNOME, Apple', d: 'Drag a row by the handle at its right. A line shows where it will land.' },
  { n: 'Gap opens', k: 'gap', f: 'Phone lists', d: 'Rows move apart to make room.' },
  { n: 'No handle', k: 'none', f: 'Some web apps', d: 'Drag a row from anywhere. Nothing shows that rows can move.' }
], (o, t) => { const h = o.k === 'none' ? '' : grip(t); const r = (s, i, css) => trow(t, i + 1, s[0], '', null, h, `padding:0 4px;${css || ''}`);
  const lifted = `<div style="position:relative;z-index:1;margin:4px -4px 4px 12px;border-radius:16px;background:${t.view};box-shadow:${t.sh(2)}">${trow(t, 3, TR[2][0], '', null, h, 'padding:0 8px')}</div>`;
  const line = `<div style="position:relative;height:2px;margin:0 4px;background:${t.acc};border-radius:2px"><span style="position:absolute;left:-3px;top:-3px;width:8px;height:8px;border-radius:50%;background:${t.acc}"></span></div>`;
  const rows = o.k === 'gap' ? r(TR[0], 0) + `<div style="height:36px;margin:2px 0;border-radius:10px;border:1.5px dashed ${C.rgba(t.ink, 0.35)}"></div>` + lifted.replace('margin:4px -4px 4px 12px', 'margin:-34px -4px 8px 12px') + r(TR[1], 1) + r(TR[3], 3)
    : r(TR[0], 0) + line + lifted + r(TR[1], 1) + r(TR[3], 3);
  return `<div style="width:230px;padding:6px 8px;border-radius:16px;background:${t.view};box-shadow:0 0 0 1px ${t.sep};text-align:left">${rows}</div>`; }, { bg: 'win' });

// Now playing
const lyrSheet = t => `<div style="position:absolute;left:0;right:0;bottom:0;padding:0 12px 12px;border-radius:24px 24px 0 0;background:${t.view};box-shadow:${t.sh(3)}"><span style="display:block;width:32px;height:4px;border-radius:4px;background:${C.rgba(t.ink, 0.25)};margin:6px auto 6px"></span><div style="font-size:12px;font-weight:700;color:${t.ink2};margin-bottom:2px">Lyrics</div><div style="font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${LYR[2]}</div><div style="font-size:13px;font-weight:700;color:${t.ink2};white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${LYR[3]}</div></div>`;
const np = (t, o) => { const disc = o.k === 'disc'; const bg = o.k === 'tint' ? C.mix(t.view, '#c01c28', t.mode === 'dark' ? 0.3 : 0.14) : t.view;
  const cover = disc ? `<span style="position:relative;display:block;width:104px;height:104px;margin:0 auto">${H.art('d', 'width:104px;height:104px;border-radius:50%')}<span style="position:absolute;left:44px;top:44px;width:16px;height:16px;border-radius:50%;background:${bg}"></span></span>` : H.art('d', 'width:104px;height:104px;border-radius:16px;margin:0 auto');
  const inner = `<div style="position:absolute;inset:0;background:${bg};padding:10px 14px 0">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">${t.i('down', 16, t.ink)}<span style="font-size:10px;color:${t.ink2}">From ${SONG.al}</span><span style="display:flex;gap:6px" aria-label="Lyrics, More">${t.i('lyric', 16, t.ink)}${t.i('more', 16, t.ink)}</span></div>
    ${cover}
    <div style="display:flex;align-items:center;gap:8px;margin:10px 0 8px"><div style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"><b style="font-size:14px">${SONG.t}</b><div style="color:${t.ink2}">${SONG.a}</div></div>${t.i('heart', 16, t.ink)}</div>
    ${wave(t, 142)}<div style="display:flex;justify-content:space-between;font-size:10px;color:${t.ink2};margin:3px 0 4px"><span>1:24</span><span>−2:24</span></div>
    <div style="display:flex;align-items:center;justify-content:space-between">${t.i('output', 16, t.ink)}${ctr(t, 14)}${t.i('list', 16, t.ink)}</div></div>`;
  return phn(t, inner + (o.k === 'cover' || o.k === 'tint' ? lyrSheet(t) : '')); };
window.nowPlayingHtml = np;
def('nowplaying', [
  { n: 'Cover first', k: 'cover', r: 16, f: 'Phone music players', d: 'Big cover, title, timeline and controls. The lyrics sheet waits below.' },
  { n: 'Cover colour', k: 'tint', r: 16, f: 'Phone music players', d: 'The background takes a soft colour from the cover.' },
  { n: 'Spinning record', k: 'disc', r: 999, f: 'Retro players', d: 'The cover spins like a record while the song plays.' }
], (o, t) => np(t, o), { bg: 'win' });

window.MUS = { SONG, TR, phn, bars, pill, circ, trow, grip, cap, tl, ctr, wave };
}
