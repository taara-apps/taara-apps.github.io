{
const R = H.r;
// Card
def('card', [
  { n: 'Adwaita card', k: 'border', r: 12, f: 'libadwaita .card', d: 'Thin outline, white on grey.' },
  { n: 'Raised soft', k: 'raised', r: 16, e: 1, f: 'One UI, Material elevated card' },
  { n: 'Flat filled', k: 'fill', r: 12, f: 'Material filled card, iOS widgets', d: 'Fill colour, no line, no shadow.' },
  { n: 'Outlined', k: 'outline', r: 8, f: 'Material outlined card, Ant Card' },
  { n: 'Fluent', k: 'border', r: 8, f: 'Windows 11 cards', d: 'Slightly rounded, light stroke.' },
  { n: 'Square tile', k: 'tile', r: 0, f: 'IBM Carbon Tile' },
  { n: 'Big radius', k: 'raised', r: 24, e: 1, f: 'HarmonyOS service cards, iOS', d: 'A raised card with 24 px corners.' },
  { n: 'Tinted', k: 'tint', r: 16, d: 'Card tinted with the accent.' },
  { n: 'Glass', k: 'glass', r: 20, gk: 3, f: 'visionOS, iOS 26' },
  { n: 'Image top', k: 'media', r: 14, e: 1, f: 'Material media card, Apple News' },
  { n: 'Hard shadow', k: 'hard', r: 10, f: 'Neo-brutalist web' }
], (o, t) => { let st = `width:210px;border-radius:${R(o.r)};overflow:hidden;text-align:left;`;
  if (o.k === 'border') st += `background:${t.view};box-shadow:0 0 0 1px ${t.sep}${t.sh(1) === 'none' ? '' : ',' + t.sh(1)};`;
  if (o.k === 'raised' || o.k === 'media') st += `background:${t.view};box-shadow:${t.sh(1) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(1)};`;
  if (o.k === 'fill') st += `background:${t.fill};`; if (o.k === 'outline') st += `background:transparent;box-shadow:inset 0 0 0 1px ${t.sep};`;
  if (o.k === 'tile') st += `background:${t.view};`; if (o.k === 'tint') st += `background:${t.tint};`;
  if (o.k === 'glass') st += `background:${C.rgba(t.view, 0.55)};backdrop-filter:blur(12px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.35),0 6px 20px rgba(0,0,0,.18);`;
  if (o.k === 'hard') st += `background:${t.view};box-shadow:0 0 0 2px ${t.ink},4px 4px 0 ${t.ink};`;
  const body = `<div style="padding:12px"><div style="display:flex;gap:12px;align-items:center">${o.k === 'media' ? '' : H.art('a', 'width:40px;height:40px;border-radius:8px;flex:none')}<div><b style="font-size:14px">This month</b><div style="font-size:12px;color:${t.ink2}">\u20b918,450 spent</div></div></div><div role="progressbar" aria-valuenow="62" aria-valuemin="0" aria-valuemax="100" aria-label="Budget used" style="margin-top:12px;height:6px;border-radius:999px;background:${C.rgba(t.ink, 0.12)}"><span style="display:block;width:62%;height:100%;border-radius:999px;background:${t.acc}"></span></div><div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px"><span style="font-size:12px;color:${t.ink2};white-space:nowrap">62 % used</span>${btnHtml({ k: 'ghost', r: 999, h: 34, px: 12 }, t, 'pri', 'See Budget')}</div></div>`;
  const card = `<div style="${st}">${o.k === 'media' ? H.art('b', 'height:64px') : ''}${body}</div>`;
  return o.k === 'glass' ? `<div style="padding:16px;border-radius:16px;background:linear-gradient(135deg,#62a0ea,#c061cb 60%,#f5c211)">${card}</div>` : card; });

// Split view
def('split', [
  { n: 'Adwaita split', k: 'adw', f: 'libadwaita AdwNavigationSplitView', d: 'Sidebar in the window colour, content in view colour.' },
  { n: 'macOS', k: 'mac', gk: 2, f: 'macOS sidebar (translucent)', d: 'Sidebar slightly see-through.' },
  { n: 'Windows', k: 'win', f: 'Windows NavigationView' },
  { n: 'Inset content', k: 'inset', gk: 2, f: 'macOS Tahoe, Arc', d: 'Content floats as a rounded card.' },
  { n: 'Three panes', k: 'three', f: 'Mail apps, GNOME Notes', d: 'Sidebar, list, content.' },
  { n: 'Handle', k: 'handle', f: 'GtkPaned, KDE, Ant Splitter', d: 'Visible drag handle between panes.' },
  { n: 'Dark sidebar', k: 'dark', f: 'Carbon, VS Code' },
  { n: 'Same colour', k: 'same', f: 'Material, HarmonyOS', d: 'One colour, a line divides them.' },
  { n: 'Floating sidebar', k: 'float', gk: 2, f: 'iPadOS 26, HarmonyOS PC', d: 'Sidebar is a rounded card.' },
  { n: 'Tinted sidebar', k: 'tint', d: 'Sidebar tinted with the accent.' }
], (o, t) => { const W = 230, Hh = 120; let sb = t.win, ct = t.view, gap = 0, sr = 0, cr = 0, div = `box-shadow:1px 0 0 ${t.sep};`;
  if (o.k === 'mac') sb = C.rgba(t.fill, 0.7); if (o.k === 'dark') sb = '#1f1f24'; if (o.k === 'same') sb = t.view; if (o.k === 'tint') sb = C.mix(t.win, t.acc, 0.1);
  if (o.k === 'inset') { ct = t.view; gap = 6; cr = 10; div = ''; } if (o.k === 'float') { gap = 6; sr = 12; div = ''; sb = t.view; ct = t.win; }
  const side = `<div style="width:${o.k === 'three' ? 50 : 70}px;margin:${o.k === 'float' ? 6 : 0}px;margin-right:0;border-radius:${sr}px;background:${sb};${div}${o.k === 'float' ? `box-shadow:${t.sh(2) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(2)};` : ''}padding:8px;display:flex;flex-direction:column;gap:4px">${[1, 0, 0].map(on => `<span style="height:10px;border-radius:4px;background:${on ? (o.k === 'dark' ? 'rgba(255,255,255,.25)' : C.rgba(t.ink, 0.15)) : (o.k === 'dark' ? 'rgba(255,255,255,.1)' : C.rgba(t.ink, 0.07))}"></span>`).join('')}</div>`;
  const list = o.k === 'three' ? `<div style="width:66px;padding:8px;box-shadow:1px 0 0 ${t.sep};background:${t.view};display:flex;flex-direction:column;gap:4px">${[1, 0, 0].map(on => `<span style="height:22px;border-radius:8px;background:${on ? t.selBg : t.fill}"></span>`).join('')}</div>` : '';
  const handle = o.k === 'handle' ? `<span style="width:6px;background:${t.win};box-shadow:inset 1px 0 0 ${t.sep},inset -1px 0 0 ${t.sep};display:grid;place-items:center"><span style="width:2px;height:18px;border-radius:1px;background:${t.ink2}"></span></span>` : '';
  const content = `<div style="flex:1;margin:${gap}px;border-radius:${cr}px;background:${ct};${o.k === 'inset' ? `box-shadow:${t.sh(1) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(1)};` : ''}padding:8px">${H.art('c', 'height:46px;border-radius:8px')}<span style="display:block;height:8px;width:70%;border-radius:4px;background:${t.fill};margin-top:8px"></span></div>`;
  return `<div style="width:${W}px;height:${Hh}px;display:flex;border-radius:12px;overflow:hidden;background:${o.k === 'inset' || o.k === 'float' ? t.win : t.view};box-shadow:0 0 0 1px ${t.sep}">${side}${handle}${list}${content}</div>`; });

// Carousel
def('carousel', [
  { n: 'Adwaita carousel', k: 'full', f: 'libadwaita AdwCarousel', d: 'One page at a time, dots below.' },
  { n: 'Peek next', k: 'peek', f: 'App Store, Apple Music', d: 'Next card peeks in at the edge.' },
  { n: 'Material hero', k: 'hero', f: 'Material 3 hero carousel', d: 'Big item, small items shrink at the side.' },
  { n: 'Arrows', k: 'arrows', f: 'Windows FlipView, Ant Carousel', d: 'Arrow buttons on the sides.' },
  { n: 'HarmonyOS Swiper', k: 'full', pill: 1, f: 'HarmonyOS Swiper', d: 'Pill indicator.' },
  { n: 'Stacked cards', k: 'stack', f: 'Tinder, Apple Wallet', d: 'Cards stacked; top one swipes away.' },
  { n: 'Coverflow', k: 'flow', gk: 3, f: 'Classic iTunes', d: '3D tilted covers.' },
  { n: 'Scroll row', k: 'row', f: 'Netflix, Spotify shelves', d: 'Plain horizontal scroll, no paging.' },
  { n: 'Lines indicator', k: 'full', lines: 1, f: 'libadwaita CarouselIndicatorLines' },
  { n: 'Number badge', k: 'full', num: 1, f: 'Photo galleries', d: '2 / 5 in the corner.' }
], (o, t) => { const W = 220;
  const dots = o.pill ? `<div style="display:flex;gap:4px;justify-content:center;margin-top:8px">${[0, 1, 0, 0].map(on => `<span style="width:${on ? 16 : 6}px;height:6px;border-radius:4px;background:${on ? t.acc : C.rgba(t.ink, 0.25)}"></span>`).join('')}</div>` : o.lines ? `<div style="display:flex;gap:4px;justify-content:center;margin-top:8px">${[0, 1, 0, 0].map(on => `<span style="width:${on ? 24 : 16}px;height:3px;border-radius:2px;background:${on ? t.ink : C.rgba(t.ink, 0.25)}"></span>`).join('')}</div>` : o.num ? '' : `<div style="display:flex;gap:8px;justify-content:center;margin-top:8px">${[0, 1, 0, 0].map(on => `<span style="width:6px;height:6px;border-radius:50%;background:${on ? t.ink : C.rgba(t.ink, 0.25)}"></span>`).join('')}</div>`;
  if (o.k === 'full') return `<div style="width:${W}px;position:relative">${H.art('b', 'height:96px;border-radius:16px')}${o.num ? `<span style="position:absolute;right:8px;top:8px;padding:2px 8px;border-radius:999px;background:rgba(0,0,0,.55);color:#fff;font-size:12px">2 / 5</span>` : ''}${dots}</div>`;
  if (o.k === 'peek') return `<div style="width:${W}px;overflow:hidden"><div style="display:flex;gap:8px">${H.art('b', 'flex:none;width:180px;height:96px;border-radius:16px')}${H.art('a', 'flex:none;width:180px;height:96px;border-radius:16px')}</div></div>`;
  if (o.k === 'hero') return `<div style="display:flex;gap:8px;width:${W}px">${H.art('b', 'flex:none;width:140px;height:100px;border-radius:20px')}${H.art('a', 'flex:none;width:44px;height:100px;border-radius:20px')}${H.art('c', 'flex:none;width:20px;height:100px;border-radius:20px')}</div>`;
  if (o.k === 'arrows') return `<div style="width:${W}px;position:relative">${H.art('b', 'height:96px;border-radius:8px')}${['back', 'chev'].map((n, i) => `<span style="position:absolute;top:32px;${i ? 'right' : 'left'}:6px">${iconBtn({ k: 'osd', r: 999, s: 30 }, t, n)}</span>`).join('')}${dots}</div>`;
  if (o.k === 'stack') return `<div style="position:relative;width:160px;height:120px">${['c', 'a', 'b'].map((a, i) => H.art(a, `position:absolute;left:${10 - i * 5}px;right:${10 - i * 5}px;top:${16 - i * 8}px;height:100px;border-radius:16px;box-shadow:0 4px 12px rgba(0,0,0,.2)`)).join('')}</div>`;
  if (o.k === 'flow') return `<div style="display:flex;align-items:center;gap:0;perspective:300px">${H.art('a', 'width:60px;height:70px;transform:rotateY(45deg)')}${H.art('b', 'width:84px;height:84px;margin:0 -8px;position:relative;z-index:1;box-shadow:0 6px 16px rgba(0,0,0,.35)')}${H.art('c', 'width:60px;height:70px;transform:rotateY(-45deg)')}</div>`;
  return `<div style="width:${W}px;overflow:hidden"><div style="display:flex;gap:8px">${['a', 'b', 'c', 'd'].map(a => `<div style="flex:none;width:70px">${H.art(a, 'height:70px;border-radius:8px')}<div style="font-size:12px;font-weight:700;margin-top:4px">Album</div></div>`).join('')}</div></div>`; });

// Separator
def('separator', [
  { n: 'Hairline', k: 'line', w: 1, f: 'libadwaita, Apple, most systems', d: 'A 1 px line in the separator colour.' },
  { n: 'Inset', k: 'line', w: 1, inset: 1, f: 'iOS lists', d: 'Starts after the icon.' },
  { n: 'Thicker', k: 'line', w: 2, f: 'IBM Carbon section divider' },
  { n: 'Gap only', k: 'gap', f: 'Material 3, modern GNOME', d: 'No line, just space.' },
  { n: 'With label', k: 'label', f: 'Ant Design Divider with text', d: 'Text in the middle of the line.' },
  { n: 'Dashed', k: 'dash', f: 'Ant Divider dashed' },
  { n: 'Fade ends', k: 'fade', d: 'Line fades at both ends.' },
  { n: 'Accent short', k: 'short', d: 'Short accent line, for headings.' },
  { n: 'Dotted', k: 'dot', d: 'Light dotted line.' },
  { n: 'Vertical bar', k: 'vert', f: 'Toolbars, Windows CommandBar', d: 'Divides buttons in a row.' }
], (o, t) => { const text = s => `<div style="font-size:14px;color:${t.ink2};padding:4px 0">${s}</div>`;
  if (o.k === 'vert') return `<div style="display:flex;align-items:center;gap:8px">${iconBtn({ k: 'flat', r: 999, s: 34 }, t, 'copy')}${iconBtn({ k: 'flat', r: 999, s: 34 }, t, 'edit')}<span style="width:1px;height:20px;background:${t.sep}"></span>${iconBtn({ k: 'flat', r: 999, s: 34 }, t, 'trash')}</div>`;
  const ln = { line: `<div style="height:${o.w}px;background:${t.sep};${o.inset ? 'margin-left:40px;' : ''}"></div>`, gap: '<div style="height:14px"></div>', dash: `<div style="border-top:1px dashed ${t.sep}"></div>`, dot: `<div style="border-top:2px dotted ${t.sep}"></div>`, fade: `<div style="height:1px;background:linear-gradient(90deg,transparent,${t.sep},transparent)"></div>`, short: `<div style="height:3px;width:32px;border-radius:2px;background:${t.acc};margin:4px 0"></div>`, label: `<div style="display:flex;align-items:center;gap:8px;font-size:12px;color:${t.ink2}"><span style="flex:1;height:1px;background:${t.sep}"></span>or<span style="flex:1;height:1px;background:${t.sep}"></span></div>` }[o.k];
  return `<div style="width:210px;text-align:left">${text('Import from CSV')}${ln}${text('Import from PDF')}</div>`; });

// Scrollbar
def('scrollbar', [
  { n: 'Adwaita overlay', k: 'overlay', w: 4, f: 'GTK overlay scrollbar', d: 'Thin until hovered, floats over content.' },
  { n: 'Hovered overlay', k: 'overlay', w: 8, f: 'GTK when the pointer is near' },
  { n: 'macOS', k: 'overlay', w: 6, dark: 1, f: 'Apple overlay scrollbar', d: 'A thin thumb that floats over the content.' },
  { n: 'Windows 11', k: 'win', w: 6, f: 'Windows ScrollBar', d: 'Thin with tiny arrows on hover.' },
  { n: 'Classic track', k: 'track', w: 12, f: 'Old GTK, Windows 10, KDE', d: 'Always visible with a track.' },
  { n: 'Accent thumb', k: 'overlay', w: 5, acc: 1, d: 'Thumb in the accent colour.' },
  { n: 'Pill in track', k: 'track', w: 10, pill: 1, f: 'Material web' },
  { n: 'Hidden', k: 'none', f: 'Mobile, HarmonyOS', d: 'Appears only while scrolling.' },
  { n: 'Annotated', k: 'notes', w: 6, f: 'Windows AnnotatedScrollBar, Yaad timeline', d: 'Labels beside the bar.' },
  { n: 'Square', k: 'track', w: 8, sq: 1, f: 'IBM Carbon' }
], (o, t) => { const thumbC = o.acc ? t.acc : C.rgba(t.ink, 0.45);
  const bar = o.k === 'none' ? '' : `<div style="position:absolute;right:3px;top:6px;bottom:6px;width:${o.w + (o.k === 'track' ? 4 : 0)}px;${o.k === 'track' ? `background:${t.fill};border-radius:${o.sq ? 0 : 999}px;padding:2px;` : ''}">${o.k === 'win' ? `<span style="display:block;text-align:center;font-size:7px;color:${t.ink2}">\u25B2</span>` : ''}<span style="display:block;margin-top:${o.k === 'win' ? 2 : 18}px;height:40px;width:${o.w}px;border-radius:${o.sq ? 0 : 999}px;background:${thumbC}"></span></div>`;
  const notes = o.k === 'notes' ? `<div style="position:absolute;right:${o.w + 10}px;top:10px;bottom:10px;display:flex;flex-direction:column;justify-content:space-between;font-size:12px;color:${t.ink2};text-align:right"><span>2026</span><span>2025</span><span>2024</span></div>` : '';
  return `<div style="position:relative;width:200px;height:120px;border-radius:12px;background:${t.view};box-shadow:0 0 0 1px ${t.sep};overflow:hidden;padding:8px;text-align:left;font-size:12px;line-height:1.8;color:${t.ink2}">Rule Breakers<br>ML4U<br>Death bed<br>Poems<br>Air${bar}${notes}</div>`; });

// Media tile
def('lockup', [
  { n: 'Cover and two lines', k: 'std', r: 8, f: 'GNOME Music, Apple Music' },
  { n: 'Square', k: 'std', r: 0, f: 'Bandcamp, Windows' },
  { n: 'Large radius', k: 'std', r: 16, f: 'HarmonyOS, One UI', d: 'Cover with 16 px corners, title and artist under it.' },
  { n: 'Text inside', k: 'over', r: 12, f: 'Spotify mixes, Apple Music playlists', d: 'Title over a colour band.' },
  { n: 'Play on hover', k: 'play', r: 10, f: 'Spotify, YouTube Music', d: 'Play button appears on the cover.' },
  { n: 'Shadow lift', k: 'std', r: 8, sh: 1, f: 'Apple TV lockups', d: 'Cover casts a shadow.' },
  { n: 'Round', k: 'round', r: 999, f: 'Artists everywhere' },
  { n: 'Wide', k: 'wide', r: 10, f: 'Podcasts, videos', d: '16:9 picture.' },
  { n: 'Caption below, centred', k: 'center', r: 8, f: 'iOS Photos albums' },
  { n: 'Badge corner', k: 'badge', r: 10, f: 'Apple Music lossless, new episode', d: 'Small badge on the cover.' }
], (o, t) => { const W = o.k === 'wide' ? 150 : 100; const Hh = o.k === 'wide' ? 84 : 100;
  const cover = `<div style="position:relative;width:${W}px;height:${Hh}px;border-radius:${o.r >= 999 ? '50%' : R(o.r)};overflow:hidden;${o.sh ? 'box-shadow:0 8px 18px rgba(0,0,0,.3);' : ''}">${H.art('d', 'position:absolute;inset:0')}${o.k === 'over' ? `<span style="position:absolute;left:0;right:0;bottom:0;padding:8px 8px;background:${t.acc};color:${t.onAcc};font-size:12px;font-weight:800">Daily Mix 1</span>` : ''}${o.k === 'play' ? `<span style="position:absolute;right:6px;bottom:6px;width:32px;height:32px;border-radius:50%;background:${t.acc};display:grid;place-items:center;box-shadow:0 2px 8px rgba(0,0,0,.35)">${ic('play', 16, t.onAcc, { sw: 1.8, cap: 'round', fill: 1 })}</span>` : ''}${o.k === 'badge' ? `<span style="position:absolute;left:6px;top:6px;padding:1px 8px;border-radius:4px;background:rgba(0,0,0,.6);color:#fff;font-size:12px;font-weight:700">LOSSLESS</span>` : ''}</div>`;
  if (o.k === 'over') return cover;
  return `<div style="width:${W}px;text-align:${o.k === 'center' || o.k === 'round' ? 'center' : 'left'}">${cover}<div style="font-size:14px;font-weight:700;margin-top:8px">${o.k === 'round' ? 'Powfu' : 'Poems of the Past'}</div>${o.k === 'round' ? `<div style="font-size:12px;color:${t.ink2}">Artist</div>` : `<div style="font-size:12px;color:${t.ink2}">Powfu \u00b7 2020</div>`}</div>`; });

// Masonry
def('masonry', [
  { n: 'Even gaps', k: 'gap', g: 6, r: 8, f: 'Pinterest, Ant Masonry, HarmonyOS WaterFlow', d: 'Pictures keep their shapes, with even gaps between them.' },
  { n: 'Tight', k: 'gap', g: 2, r: 2, f: 'Photo apps' },
  { n: 'Rounded cards', k: 'card', g: 8, r: 14, f: 'Xiaohongshu, HarmonyOS', d: 'Picture with a caption under it.' },
  { n: 'Square corners', k: 'gap', g: 4, r: 0, f: 'Editorial sites' },
  { n: 'Three columns', k: 'gap', g: 4, r: 6, cols: 3, d: 'More, smaller items.' },
  { n: 'Justified rows', k: 'rows', g: 4, r: 4, f: 'Google Photos, Flickr', d: 'Rows of equal height instead of columns.' },
  { n: 'Shadowed', k: 'card', g: 10, r: 12, sh: 1, d: 'Cards with shadow.' },
  { n: 'Caption overlay', k: 'over', g: 6, r: 10, d: 'Text over the picture.' },
  { n: 'Uniform grid', k: 'uniform', g: 4, r: 6, f: 'GNOME, Apple Photos', d: 'Not masonry: all squares. Taara default.' },
  { n: 'Large radius', k: 'gap', g: 8, r: 18, f: 'iOS 26 Photos' }
], (o, t) => { const hs = [[70, 40, 56], [44, 72, 50], [60, 50, 60]]; const cols = o.cols || 2; const arts = ['a', 'b', 'c', 'd', 'e', 'f'];
  if (o.k === 'uniform') return `<div style="display:grid;grid-template-columns:repeat(3,56px);gap:${o.g}px">${arts.map(a => H.art(a, `height:56px;border-radius:${R(o.r)}`)).join('')}</div>`;
  if (o.k === 'rows') return `<div style="width:200px;display:flex;flex-direction:column;gap:${o.g}px">${[[70, 50, 80], [110, 90]].map(r => `<div style="display:flex;gap:${o.g}px">${r.map((w, i) => H.art(arts[(w + i) % 6], `flex:${w};height:56px;border-radius:${R(o.r)}`)).join('')}</div>`).join('')}</div>`;
  return `<div style="display:flex;gap:${o.g}px;width:${cols === 3 ? 200 : 180}px">${Array.from({ length: cols }, (_, c) => `<div style="flex:1;display:flex;flex-direction:column;gap:${o.g}px">${hs[c].slice(0, 2).map((h, i) => { const a = arts[(c * 2 + i) % 6]; if (o.k === 'card') return `<div style="border-radius:${R(o.r)};background:${t.view};overflow:hidden;box-shadow:${o.sh ? (t.sh(1) === 'none' ? `0 0 0 1px ${t.sep}` : t.sh(1)) : `0 0 0 1px ${t.sep}`}">${H.art(a, `height:${h}px`)}<div style="font-size:12px;padding:4px 8px;font-weight:600">Ladakh trip</div></div>`;
    return `<div style="position:relative">${H.art(a, `height:${h}px;border-radius:${R(o.r)}`)}${o.k === 'over' ? `<span style="position:absolute;left:5px;bottom:4px;color:#fff;font-size:12px;font-weight:700;text-shadow:0 1px 2px #000">Ladakh</span>` : ''}</div>`; }).join('')}</div>`).join('')}</div>`; });
}
