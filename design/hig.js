// Taara Human Interface Guidelines: pages, navigation and visual examples.
{
S.picks = Object.assign({}, window.TAARA_PICKS);
const ORIG = Object.assign({}, window.TAARA_PICKS);
const $ = id => document.getElementById(id);
const ITEMS = INV.filter(x => EL[x.id] && x.st !== 'no' && x.st !== 'sys');
const GN = Object.fromEntries(GROUPS);
let MODE = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
let SAVED = false;
{ const th = document.documentElement.dataset.theme; if (th === 'dark' || th === 'light') MODE = th; }
try { const m = localStorage.getItem('taara-hig-mode'); if (m === 'dark' || m === 'light') { MODE = m; SAVED = true; } } catch (e) {}
new MutationObserver(() => { const th = document.documentElement.dataset.theme; if (!SAVED && (th === 'dark' || th === 'light') && th !== MODE) { MODE = th; const y = scrollY; show(); scrollTo(0, y); } }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

// ---------- helpers ----------
const run = fn => kitRun(true, fn);
const stageBg = (e, t) => (e && e.bg === 'view' ? t.view : e && e.bg === 'dark' ? '#1e1e22' : t.win);
const box = (html, t, bg, pad) => `<div class="st" style="background:${bg || t.win};color:${t.ink};font-family:${t.font};${pad != null ? `padding:${pad}px;` : ''}">${html}</div>`;
const T = () => tok(MODE);
const render = (id, o, t) => { try { return EL[id].r(o || opt(id), t, {}); } catch (e) { console.error('Could not draw %s', String(id), e); return ''; } };
const DO = (html, text) => `<figure class="dd do">${html}<figcaption><b>${ic('check', 16, 'var(--do)', { sw: 1.8, cap: 'round' })} Do</b> ${text}</figcaption></figure>`;
const DONT = (html, text) => `<figure class="dd dont">${html}<figcaption><b>${ic('close', 16, 'var(--dont)', { sw: 1.8, cap: 'round' })} Don\u2019t</b> ${text}</figcaption></figure>`;
const pair = (a, b) => `<div class="pair">${a}${b}</div>`;
const both = fn => `<div class="pair">${['light', 'dark'].map(m => { const t = tok(m); return `<figure class="ex"><div class="st" style="background:${t.win};color:${t.ink};font-family:${t.font}">${fn(t)}</div><figcaption>${m === 'light' ? 'Light' : 'Dark'}</figcaption></figure>`; }).join('')}</div>`;
const href = r => '#' + (r === '' ? 'home' : r.replace('/', '-'));
const link = (r, s) => `<a href="${href(r)}">${s}</a>`;
const cap = s => `<span class="cap">${s}</span>`;
const keys = ks => ks.map(k => `<kbd>${k}</kbd>`).join(' ');

// ---------- per-component guidance ----------
const GUIDE = {
  button: ['Label buttons with a verb: Save, Play, Delete. Buttons use header capitalisation everywhere: Play All, Add to Queue.', 'Use one filled (accent) button for the main action of a view, and plain (fill) buttons for the rest.', 'The large 48 px size is only for the single main action on a page, such as Play All.', 'Destructive buttons use the danger fill and say exactly what is lost.'],
  iconbtn: ['Use icon buttons for well-known actions only: back, menu, search, close, play.', 'Every icon button has a tooltip and a screen-reader name.', 'Keep them as 34 px circles. The hit area on phones is 44 px.'],
  togglebtn: ['Use for an on/off state that applies at once, such as Shuffle or Repeat.', 'On = ink fill, the same as every other selected thing.'],
  splitbtn: ['Use when one action is common and a few related actions are rare.', 'The main part runs the common action; the arrow opens the rest.'],
  menubtn: ['The main menu is the hamburger at the right of the header bar.', 'Order: Preferences, Keyboard Shortcuts, What\u2019s New, separator, Donate to Taara, About.'],
  link: ['Use links to go somewhere, never to run an action. Use a button for actions.', 'Links are ink text, underlined, with a small arrow.'],
  fab: ['Taara has no floating action button. Put the main action in the header bar or the page.'],
  btngroup: ['Use for a small set of related actions, such as Previous, Play, Next.', 'Join them into one pill so they read as one control.'],
  check: ['Use check boxes for options that can be on together, and for agreeing to something.', 'Square means \u201cpick many\u201d. Never make check boxes round.', 'Put the label after the box, and make the label clickable too.'],
  radio: ['Use radio buttons to pick one of 2 to 5 options that people should all see.', 'For more options, use a dropdown.', 'Round means \u201cpick one\u201d.'],
  switch: ['Use a switch for a setting that takes effect at once.', 'If the change only applies after Save, use a check box instead.', 'The I and O marks mean the state doesn\u2019t rely on colour.'],
  toggle: ['Use for 2 to 4 views or modes of the same thing, such as Light / Dark or Day / Week / Month.', 'It is the same control as the view switcher: one look for one job.', 'The chosen segment is a raised thumb, not the ink fill. Segmented controls are the one exception to rule 4. In light mode the thumb has a 1 px field_edge outline.'],
  slider: ['Use for values such as volume and brightness, where people do not need an exact number.', 'Sliders also work with the arrow keys.'],
  stepper: ['Use for small whole numbers with clear limits, such as crossfade seconds.'],
  dropdown: ['Use to pick one of 5 or more options, or when space is short.', 'Show the current value in the closed dropdown.'],
  chips: ['Use chips to filter a list. Selected chips are ink.', 'Keep chip labels to one or two words.'],
  entry: ['Use a label or clear placeholder text. Don\u2019t put instructions only in the placeholder.', 'Show errors under the field in words, not only with colour.'],
  search: ['Search filters as you type. Ctrl+F (Cmd+F on macOS) moves focus to it.', 'Show a clear button when the field has text.'],
  password: ['Offer a button to show the password.', 'For new passwords, show the strength gauge under the field.'],
  textarea: ['Use for text longer than one line. It grows with its content up to a limit, then scrolls.'],
  headerbar: ['Left: sidebar or back button. Centre: title or view switcher. Right: search, then the main menu.', 'The header bar has the window colour, so the content stands out.'],
  sidebar: ['Use for the main places in an app, with 3 to 10 items.', 'Selected item = ink fill. Counts go at the right in caption size.'],
  viewswitch: ['Use for 2 to 4 top-level views of the same content.', 'On phones, the views move to the Orbit bar.'],
  tabbar: ['Phones only. 3 to 5 destinations, each with an icon and a short label.', 'The bar floats as a capsule above the content.'],
  backnav: ['Show a circle Back button at the left of the header bar on detail pages.', 'Esc and the mouse back button also go back.'],
  menu: ['Keep menus short: 3 to 10 items, grouped with separators.', 'Menu items use header capitalisation: Play Next, Add to Queue.', 'Destructive items are red and go last.', 'Show keyboard shortcuts at the right.'],
  popover: ['Use for small, related controls next to the button that opened them.', 'A popover closes when focus leaves it.'],
  tooltip: ['Every icon-only button has a tooltip that names the action.', 'Tooltips are short: one to four words, plus the shortcut if there is one.'],
  tour: ['Teach one control at a time. Put the pill right next to it and ring the control in the accent colour (the Starlight ring), so it is clear which one the hint is about.', 'The hint closes when the person uses the control, presses the close button or presses Esc. Once closed, it never comes back.', 'Show at most one hint per screen, and only for a feature people would miss.', 'The Starlight ring sits flush on the control with no gap. The focus ring has a 2 px gap, so the two never look the same.'],
  nowplaying: ['Opens from the mini player on phones. Swiping down, the down arrow or Esc closes it.', 'From top to bottom: where the music comes from, the cover, the title and artist with Like, the timeline with times, then the controls with Output and Queue at the ends. The timeline waves while playing and is flat when paused or with Reduce Motion.', 'When the song has lyrics, the lyrics sheet waits at the bottom (see Lyrics).', 'The cover stays still: no spinning and no pulsing to the beat.', 'Over 900 px, Now playing opens over the window with Lyrics, Up Next and Details tabs. The player sits on the left, with the cover, title and controls on one left edge. The × button or Esc closes it.'],
  albumhead: ['Show the cover, title, artist and year, then the number of songs and the length.', 'Play All is the primary button. Shuffle and More are icon buttons beside it.', 'Over 600 px the cover sits left of the text. Under 600 px everything stacks and centres.', 'Never put the title on the cover: its contrast changes with every cover.'],
  playing: ['The playing song shows three moving bars in place of its track number, or on the cover in rows that show covers, in every list it appears in.', 'When the song is paused, or Reduce Motion is on, the bars stand still. The song\u2019s Pause button stops them (WCAG 2.2.2).', 'Playing and selected look different. In lists, the ink fill only ever means selected.', 'Screen readers hear “Playing” before the title.'],
  queue: ['Three parts: Now playing, Next from you (songs the person added), then what plays after them, named by where it comes from.', 'Play Next puts a song at the top of Next from you. Add to Queue puts it at the end.', 'Each song in Next from you has a menu with Remove, and a handle for dragging. On phones a swipe is a shortcut for Remove. Removing a song shows a toast with Undo.', 'Clear empties Next from you only, and offers Undo.', 'On phones the queue is a screen opened with the Queue button. Over 900 px it is the Up Next tab of Now playing.'],
  reorder: ['The handle is at the right end of the row. Dragging lifts the row with a shadow, and a 2 px ink line shows where it will land.', 'Only lists the person made can be reordered: playlists, the queue, to-do lists.', 'With the keyboard, select a row and press Alt+Up or Alt+Down. Screen readers announce the new position.', 'Ctrl+Z undoes each move.'],
  lyrics: ['On phones, a lyrics sheet sits under the player and shows the current line and the next one. Swiping it up, or tapping it, opens the full lyrics. Swiping down closes them.', 'The Lyrics button in the player opens the same view, so swiping is never the only way in. Over 900 px, the playing bar shows the current line, and clicking it opens Now playing on the Lyrics tab.', 'All lines are the same size. The current line is ink; the others are secondary text, never faded below 4.5:1 contrast. Sung words never grow. Tapping a line jumps the song to it.', 'The view scrolls to keep the current line in the top third. With Reduce Motion on, it jumps instead of scrolling.', 'When a song has no lyrics, leave the sheet out. Lyrics without timing show as plain text, with no current line marked.'],
  toast: ['Use a toast to confirm a change, and offer Undo when it can be reversed.', 'One toast at a time. It closes after 5 seconds; the timer pauses while the pointer or keyboard focus is on it.', 'Never put important information only in a toast.'],
  banner: ['Use for a state that lasts and needs action, such as a missing folder.', 'Give one clear action button and a way to close the banner.'],
  badge: ['Use badges for counts that need attention. They are red so they stand out from the ink UI.', 'Hide the badge at zero. Show 99+ above 99.'],
  alert: ['Ask only when the loss is large or can\u2019t be undone.', 'Title: a short question. Body: one sentence on what happens. Buttons: Cancel, then the action.', 'Give Cancel the keyboard focus for destructive alerts.'],
  dialog: ['Use for a short task that needs focus, such as New Playlist.', 'Title centred at the top, close button at the top right, 24 px corners. Esc closes it.'],
  bottomsheet: ['Phones only: use for a short list of actions on one item.'],
  prefs: ['Group settings into a few sections in the sidebar. Use grouped lists of rows.', 'Settings apply at once. There is no Save button.'],
  about: ['Rows: Website, Report an Issue, Support Taara. Show the version as a pill.'],
  rows: ['Use grouped lists for settings and short lists of items.', 'A row has a title, an optional subtitle, and one control or a chevron at the right.'],
  table: ['Use tables for lists where people compare columns, such as songs.', 'Click a row to select it; double-click or Enter to open or play it.'],
  grid: ['Use grids for things people recognise by picture: albums, photos.', 'Photo grids (Yaad) may put text over the picture on a 70 % shade. Album grids use the Media tile, with the title and artist under the cover.'],
  card: ['Use cards for a self-contained summary, such as a statistic with an action.', 'Don\u2019t put a card inside a card.'],
  progress: ['Use when the length of the task is known. Otherwise, use a spinner.'],
  spinner: ['Show a spinner only after 0.5 seconds, so fast tasks don\u2019t flash.'],
  statuspage: ['Every empty page says what it is for and gives two or three first steps.', 'Empty states never blame the user.'],
  skeleton: ['Use while a list or grid loads, in the shape of the content.'],
  marquee: ['Long titles end with an ellipsis and scroll only when the pointer is over them.'],
  media: ['Keep Previous, Play/Pause and Next together; Play is the filled one.', 'The wave line is also the seek bar. It waves only while playing and is flat when paused or with Reduce Motion.'],
  avatar: ['Show initials when there is no photo.'],
  liveact: ['A live activity shows the playing song outside the app window. It follows the same corner tokens.', 'The pill takes a soft colour from the album cover. This is the one place in Taara where colour comes from the art, not from the tokens.'],
  menubar: ['No menu bar. Menus live in the header bar. On macOS, keep a small native menu bar: App, Edit, Window.'],
  swipe: ['On desktop, every row has a menu (right-click or \u22ef). Swipes are only a shortcut, never the only way.'],
  popconfirm: ['Do small actions at once and offer Undo in a toast.'],
  result: ['Success is a toast. Taara apps have no success pages.'],
  accent: ["Taara’s accent is ink: #241f31 in light mode, #deddda in dark. It marks the main button, selection and switches that are on.", "Apps don’t pick their own accent colour."],
  font: ["Use one typeface for the whole interface. The large sample is a display specimen, not a text style."],
  surface: ["The window colour sits behind views; views and cards are a step lighter. Dark mode uses true black for the window."],
  type: ["Four sizes: 32 px titles, 16 px headings, 14 px body and labels, 12 px captions.", "Labels are 14 px at weight 600."],
  icons: ["Icons are 16 px in rows and buttons, 20 px in header bars and 48 px on empty pages, drawn with a 1.8 px line."],
  shadow: ["Three levels. Level 1 for cards, level 2 for popovers, menus and Inkline pills, level 3 for dialogs and sheets.", "In dark mode, raised surfaces also get a 1 px light edge, because a shadow alone doesn’t show on black."],
  focus: ["The focus ring is 2 px in the accent colour with a 2 px gap. It shows during keyboard use on every control.", "The Starlight ring around a control a tip points at has no gap, so the two stay different."],
  motion: ["Motion uses the Friction curve over 350 ms. Reduce Motion turns it off."],
  selcolor: ["Selected rows use the ink fill with on_accent text."],
  rating: ["Filled stars are gold; empty stars are outlines in field_edge, so the two differ by shape as well as colour.", "Screen readers hear the rating as “4 of 5 stars”."],
  transfer: ["Each row has a 34 px plus or minus button that moves it in or out of the chosen list. Use it only when people need to see both sides at once."],
  cascader: ["Each level opens as its own 24 px menu beside the item that opened it. Keep it to three levels."],
  autocomplete: ["Suggestions open in a 24 px popover under the search field. The first match is selected with the ink fill; Enter takes it.", "Rows are 36 px."],
  tokenfield: ["Each value is a chip inside the field, with a close button. Backspace removes the last chip."],
  otp: ["One box per digit. Typing moves to the next box, and pasting fills them all."],
  editlabel: ["The label looks like text. On hover it gets the hover token, and a click turns it into a field. Enter saves and Esc cancels."],
  upload: ["A drop zone always has a Choose File… button inside, so it works without dragging and with the keyboard alone."],
  date: ["Today has a dot under the number; the chosen date has the ink fill. Day cells are 34 px, and the month arrows are icon buttons."],
  time: ["Hours and minutes use tabular figures. Typing a time works as well as scrolling."],
  color: ["Show swatches first, with their names for screen readers. The custom colour picker opens in a 24 px popover."],
  emoji: ["Search sits at the top. Recently used emoji come first."],
  wheel: ["Use wheels only on phones. The chosen row sits in a band in the middle; the rows above and below are quieter."],
  tabs: ["Document tabs are for open files in one window. The current tab shows its close button, and Ctrl+W closes it."],
  taboverview: ["A grid of open tabs, shown as cards. Click a card to go to that tab."],
  breadcrumb: ["The current place is bold text with no chip. Earlier levels are chips that go back to that level."],
  pageind: ["The current page is a longer dot, so it shows by shape as well as colour."],
  pagination: ["Page numbers are round. Previous and Next are icon buttons at the ends."],
  steps: ["Done and current steps use the ink fill; steps to come are grey numbers. Keep it to five steps or fewer."],
  actionbar: ["The action bar appears at the bottom while items are selected. Each button has a label or a tooltip, and Delete sits at the end in red."],
  alphaidx: ["A strip of letters along the right edge of long lists. Dragging over it shows the letter in an Inkline bubble."],
  anchor: ["Jump links list the sections of a long page. The section you are in has a light fill and bold text."],
  selbar: ["A light pill that floats over selected text, with Copy, Edit, Look Up and More. It is not Inkline."],
  window: ["Windows have 12 px corners, drawn by the system. The header bar is part of the window."],
  sidesheet: ["A side panel docks to the right edge and pushes the content over. On phones it becomes a bottom sheet."],
  shortcuts: ["Group shortcuts by task. Key caps use the same 4 px corners as the Keyboard key."],
  expander: ["A row with a chevron that shows more rows under it. The chevron turns when it opens."],
  tree: ["Indent each level by 16 px. Desktop tree rows are the 36 px dense row."],
  columns: ["Each column shows one level. The selected item in a parent column keeps the tint, and the current one has the ink fill."],
  descriptions: ["A details list pairs a label with a value: the label and its icon on the left, the value in bold on the right. Rows are not selectable."],
  timeline: ["Events in date order. Each has an icon in a dot, one line of text and the time under it."],
  split: ["A sidebar and content side by side over 900 px. Under 600 px the sidebar becomes its own page."],
  carousel: ["Slides have 16 px corners. Swiping or the arrow keys move between them, and the page indicator shows where you are. Nothing moves on its own."],
  separator: ["A 1 px line in the separator colour. Use space before reaching for a line."],
  scrollbar: ["Overlay scrollbars stay thin until the pointer is near. The thumb is ink at 45 %, visible in both modes."],
  lockup: ["Media tiles put the title and artist under the cover, never on it."],
  masonry: ["Photos keep their own shapes in columns of equal width. Use it for Yaad, not for lists."],
  levelbar: ["A gauge shows a level, such as password strength, in a few segments. Use words as well as colour: Weak, Fair, Strong."],
  statistic: ["Big numbers, each with a label under it. Keep it to three or four numbers."],
  inlineload: ["The spinner sits inside the control that is busy, such as the search field. Show it only after 0.5 seconds."],
  image: ["Covers and photos have 16 px corners; thumbnails in rows have 8 px."],
  shortcutlabel: ["Key caps have 4 px corners. Write keys the way the keyboard shows them: Ctrl, Shift, Esc."],
  chart: ["Charts use ink and its tints. Label every axis, and give the chart a name for screen readers."],
  code: ["Code uses a monospace font in a dark block with 8 px corners, in light and dark mode."],
  qrcode: ["Show the QR code on a card with a title that says where it leads, and the link written under it so people can copy it instead."],
  ink: ["Drawing tools are icon buttons in a floating pill. The chosen tool uses the toggle-button on state."]
};
window.GUIDE = GUIDE; // read by the audit sheets

const GROUP_GUIDE = {
  found: ['Apps use these values only through tokens, never as typed numbers.'], act: ['Actions are pills. One filled action per view.'], sel: ['Selected and on = ink fill. Pick many = square; pick one = round.'],
  txt: ['Text fields are filled pills, 40 px tall.'], pick: ['Pickers open in a 24 px popover next to their field.'], nav: ['People should always know where they are and how to go back.'],
  menu: ['Floating things are 24 px surfaces or Inkline pills.', 'Inkline is the dark pill that tooltips, toasts and tips share. It looks the same in light and dark mode.'], dlg: ['Dialogs are 24 px, centred, and close with Esc.'], list: ['Lists select with the ink fill and open on double-click or Enter.'],
  lay: ['Containers follow the corner scale: 24 px cards, 16 px boxes.'], stat: ['Tell people what is happening, but never move for more than 5 seconds without a pause.'],
  cont: ['Pictures and covers have 16 px corners.'], sys: ['System surfaces follow the same tokens.']
};
const FIXDD = {
  button: ['Pill, 34 px, in the same height family as fields and dropdowns. Keep the 48 px size for one main action.', 'Big 48 px capsules everywhere. They don\u2019t line up with 34 to 40 px controls.'],
  password: ['A pill field, like every other text field.', 'A field with 8 px corners among pill fields.'],
  split: ['Solid sidebar and content colours.', 'A see-through sidebar. GTK and Slint can\u2019t blur behind a window, so it ends up a flat tint.'],
  marquee: ['Scroll only while the pointer is over the title.', 'Text that keeps moving. Motion over 5 seconds needs a pause (WCAG 2.2.2).'],
  badge: ['A red count that stands out.', 'An ink count that looks like any other control.'],
  check: ['Rounded-square check boxes for \u201cpick many\u201d.', 'Round check boxes. They look like radio buttons.'],
  toggle: ['The same segmented control as the view switcher.', 'A second segmented style for the same job.'],
  togglebtn: ['On = ink fill, like every selected thing.', 'A tinted \u201con\u201d state next to ink-filled chips and rows.'],
  sidebar: ['Ink fill for the selected place.', 'A tint in the sidebar while lists use the ink fill.'],
  icons: ['1.8 px lines that match the weight of the text.', 'Thin 1.25 px lines that fade at 16 px.'],
  focus: ['A solid ring with a gap, about 16:1.', 'A soft glow, about 2:1. Keyboard users lose their place.'],
  splitbtn: ['A pill split button, like the other buttons.', 'A split button with 8 px corners among pills.'],
  btngroup: ['A joined pill group.', 'Rounded-square buttons among pills.'],
  pagination: ['Round page numbers.', 'A \u201cPage 3 of 12\u201d box with 4 px corners among pill controls.'],
  backnav: ['A circle Back button, like the other icon buttons.', 'A different back-button style.'],
  carousel: ['The pill indicator, the same as the page indicator.', 'A second indicator style for the same job.'],
  toast: ['An Inkline pill, like tooltips and tips.', 'A toast with a different shape from tooltips.'],
  tour: ['An Inkline pill right next to the control, which gets the Starlight ring. The pill has a close button.', 'A tip with an arrow. Taara popovers have no arrows.'],
  textarea: ['A filled box, like the other text fields.', 'A raised white box next to filled fields.'],
  otp: ['Filled boxes, like the text fields.', 'Raised boxes that look like cards.'],
  tokenfield: ['A pill field, like the other text fields.', 'An outlined field with 8 px corners.']
};
// Don't examples for elements without a fix: [option index, reason]
const DONTS = {
  nowplaying: [2, 'A spinning cover. Constant motion is tiring, and it fails with Reduce Motion.'], albumhead: [2, 'Text on the cover. Its contrast changes with every cover and can drop below 4.5:1.'],
  playing: [3, 'A filled row for the playing song. The ink fill means selected (rule 4), so the song looks selected.'], queue: [1, 'One flat list. People can\u2019t tell which songs they added and which play after them.'],
  reorder: [2, 'Rows with no handle. Nothing shows that they can move, and dragging clashes with selecting.'],
  lyrics: [2, 'Words that grow as they are sung, or unsung words faded to 30 %. Lines reflow, and faded words drop below 4.5:1.'],
  accent: [12, 'A coloured accent. Taara\u2019s accent is ink; colour is only for meaning (rule 7).'], shadow: [8, 'Hard offset shadows. Elevation is soft Deep float.'], motion: [8, 'Bouncy motion. It distracts; use Friction (rule 9).'],
  selcolor: [0, 'A soft tint for selection. Tint means \u201cyou are here\u201d; selection is the ink fill (rule 4).'], iconbtn: [5, 'Rounded-square icon buttons. Icon buttons are circles (rule 1).'],
  fab: [1, 'A floating action button. Main actions go in the header bar.'], radio: [8, 'Square radio buttons. They look like check boxes (rule 6).'], switch: [7, 'A square switch. Controls are pills (rule 1).'],
  stepper: [7, 'A square stepper. Controls are pills (rule 1).'], dropdown: [8, 'A square dropdown. Controls are pills (rule 1).'], chips: [5, 'Square tags. Chips are pills (rule 1).'],
  entry: [8, 'A square text field next to pill buttons (rule 1).'], search: [7, 'A square search field (rule 1).'], headerbar: [4, 'An ink header bar. It is heavy; the header uses the window colour (rule 7).'],
  menubar: [1, 'A classic menu bar. Menus live in the header bar.'], menu: [3, 'A menu with 4 px corners. Floating surfaces are 24 px (rule 2).'], popover: [7, 'A square popover (rule 2).'],
  tooltip: [1, 'A light, square tooltip. Tooltips are Inkline pills, like toasts (rule 5).'], dialog: [8, 'A square dialog (rule 2).'], alert: [7, 'Square alerts with full-width buttons (rule 2).'],
  rows: [6, 'A square grouped list (rule 2).'], card: [10, 'A hard-shadow card. Elevation is soft Deep float.'], progress: [6, 'Moving stripes. They never stop (rule 9).'],
  banner: [3, 'A square banner (rule 2).'], statuspage: [9, 'A big emoji. Emoji look different on each system; use an icon.'], swipe: [0, 'Swipe-only actions. They are hidden on desktop.'],
  popconfirm: [0, 'A confirmation for a small action. Use Undo (rule 10).'], result: [7, 'A celebration page. Success is a toast.']
};

// ---------- principles ----------
const PRIN = [
  ['One shape family', 'Controls are pills: buttons, icon buttons, text fields, search, dropdowns, steppers, chips and toggles all have fully round ends.',
    t => `<div class="row">${btnHtml(opt('button'), t, 'pri', 'Save', 'check')}${fieldHtml(opt('entry'), t, `<span style="color:${t.ink2}">Playlist name</span>`)}</div>`, 'Buttons and fields share round ends.',
    t => `<div class="row">${btnHtml(Object.assign({}, opt('button'), { r: 4 }), t, 'pri', 'Save', 'check')}${fieldHtml(Object.assign({}, opt('entry'), { r: 0 }), t, `<span style="color:${t.ink2}">Playlist name</span>`)}</div>`, 'Mix square and round controls.'],
  ['One corner scale', 'Pill for controls, 24 px for floating surfaces and cards, 16 px for boxes, covers and photos, 12 px for windows and code, 8 px for small items.',
    t => menuHtml(Object.assign({}, opt('menu'), { r: 24 }), t, 200), 'A menu with pill items has 24 px corners: 18 px item radius plus 6 px padding.',
    t => menuHtml(Object.assign({}, opt('menu'), { r: 8 }), t, 200), 'Put pill items in a tight 8 px menu. The items look pinched.'],
  ['Outer corners are rounder than inner ones', 'A box\u2019s radius is at least its child\u2019s radius plus the padding between them.',
    t => `<div style="padding:12px;border-radius:24px;background:${t.view};box-shadow:${t.sh(1)}"><div style="height:70px;width:170px;border-radius:12px;background:${t.fill}"></div></div>`, '24 px outside, 12 px inside, 12 px padding.',
    t => `<div style="padding:12px;border-radius:8px;background:${t.view};box-shadow:${t.sh(1)}"><div style="height:70px;width:170px;border-radius:24px;background:${t.fill}"></div></div>`, 'A rounder box inside a tighter one.'],
  ['One selection style', 'Selected = ink fill with on_accent text. Segmented controls show the chosen segment with a raised thumb. Hover = the hover token (ink at 7 %, 10 % in dark). \u201cYou are here\u201d in secondary navigation = tint.',
    t => selDemo(t, true), 'The sidebar and the list select the same way.',
    t => selDemo(t, false), 'Tint in the sidebar and fill in the list.'],
  ['One control for each job', 'Each kind of control has one look in every app.',
    t => `<div class="col">${toggleHtml(opt('toggle'), t, ['Day', 'Week', 'Month'], 1)}${toggleHtml(opt('toggle'), t, ['Songs', 'Albums', 'Artists'], 0)}</div>`, 'The toggle group and the view switcher are the same segmented control.',
    t => `<div class="col">${toggleHtml(EL.toggle.opts[2], t, ['Day', 'Week', 'Month'], 1)}${toggleHtml(opt('toggle'), t, ['Songs', 'Albums', 'Artists'], 0)}</div>`, 'Two looks for the same kind of control.'],
  ['Shapes keep their meaning', 'Square = pick many. Round = pick one. Pill = action.',
    t => `<div class="col">${[1, 0].map(i => `<span class="row">${checkHtml(opt('check'), t, !!i)} Show lyrics</span>`).join('')}${[1, 0].map(i => `<span class="row">${radioHtml(opt('radio'), t, !!i)} By album</span>`).join('')}</div>`, 'Square check boxes, round radio buttons.',
    t => `<div class="col">${[1, 0].map(i => `<span class="row">${checkHtml(EL.check.opts[1], t, !!i)} Show lyrics</span>`).join('')}${[1, 0].map(i => `<span class="row">${radioHtml(opt('radio'), t, !!i)} By album</span>`).join('')}</div>`, 'Round check boxes. They look like radio buttons.'],
  ['Ink, not colour', 'The accent is ink. Colour is only for meaning: red for danger and badges, green for success, gold for stars.',
    t => render('badge', EL.badge.opts[1], t), 'A red badge stands out from the ink UI.',
    t => render('badge', EL.badge.opts[0], t), 'An ink badge. It looks like any other control.'],
  ['Readable first', 'Text and icons meet WCAG AA, focus rings reach 3:1, and icon lines are 1.8 px.',
    t => render('focus', EL.focus.opts[3], t), 'A solid ring with a gap: about 16:1.',
    t => render('focus', EL.focus.opts[1], t), 'A soft glow: about 2:1. Keyboard users lose their place.'],
  ['Motion stops', 'Nothing moves for more than 5 seconds without a pause. Motion is 350 ms Friction, and reduced motion turns it off.',
    t => render('marquee', EL.marquee.opts[3], t), 'Long titles scroll only when the pointer is over them.',
    t => render('marquee', EL.marquee.opts[8], t), 'A ticker that never stops.'],
  ['Undo, not \u201cAre you sure?\u201d', 'Do small actions at once and offer Undo. Ask first only when the loss is large or can\u2019t be undone.',
    t => toastHtml(opt('toast'), t, 'Removed from playlist', 'Undo'), 'Remove at once, then offer Undo.',
    t => `<div style="width:250px;padding:16px;border-radius:24px;background:${t.view};text-align:center;box-shadow:${t.sh(3)}"><b>Remove this song?</b><div style="color:${t.ink2};font-size:14px;margin:4px 0 12px">It will leave the playlist.</div><div class="row" style="justify-content:center">${btnHtml(opt('button'), t, 'sec', 'Cancel')}${btnHtml(opt('button'), t, 'dst', 'Remove')}</div></div>`, 'Ask before a small action that Undo can reverse.'],
  ['Private and local', 'No network calls, telemetry, accounts or web views. Apps never change the user\u2019s files without asking.',
    t => `<div style="width:270px;padding:12px 16px;border-radius:16px;background:${t.view};font-size:14px;box-shadow:${t.sh(1)}"><b>Library</b><div style="color:${t.ink2}">Reading tags from ~/Music. Your files are not changed.</div></div>`, 'Read local files and say so.',
    t => `<div style="width:270px;padding:12px 16px;border-radius:16px;background:${t.view};font-size:14px;box-shadow:${t.sh(1)}"><b>Sign in to sync your library</b><div style="color:${t.ink2};margin-bottom:8px">Back up your plays to the cloud.</div>${btnHtml(opt('button'), t, 'pri', 'Sign In')}</div>`, 'Ask for accounts or send data anywhere.'],
  ['No AI features', 'Taara apps have no AI features.',
    t => fieldHtml(opt('search'), t, `${t.i('search', 16, t.ink2)}<span style="color:${t.ink2}">Search songs</span>`), 'Plain, fast search.',
    t => `<div class="row">${fieldHtml(opt('search'), t, `${t.i('search', 16, t.ink2)}<span style="color:${t.ink2}">Ask anything\u2026</span>`)}${btnHtml(opt('button'), t, 'pri', '\u2728 Ask AI')}</div>`, 'Add AI assistants or generated content.']
];
const selDemo = (t, good) => { const item = (s, on, k) => `<div style="height:36px;display:flex;align-items:center;padding:0 12px;border-radius:8px;font-size:14px;${on ? (k === 'fill' ? `background:${t.acc};color:${t.onAcc};font-weight:600;` : `background:${t.tint};font-weight:600;`) : k === 'hover' ? `background:${t.hover};` : ''}">${s}${k === 'hover' ? `<span style="margin-left:auto;font-size:12px;color:${t.ink2}">hover</span>` : ''}</div>`;
  return `<div style="display:flex;border-radius:16px;overflow:hidden;box-shadow:0 0 0 1px ${t.sep};width:300px"><div style="width:110px;padding:8px;background:${t.win}">${item('Home', 0)}${item('Songs', 1, good ? 'fill' : 'tint')}${item('Albums', 0)}</div><div style="flex:1;padding:8px;background:${t.view}">${item('Rule Breakers', 0)}${item('Video Games', 1, 'fill')}${item('Kesariya', 0, good ? 'hover' : '')}</div></div>`; };

// ---------- foundations ----------
const COLORS = [['window', 'win', 'Window background, header bars, sidebars'], ['view', 'view', 'Content, cards, dialogs'], ['fill', 'fill', 'Filled controls and tracks'], ['text', 'ink', 'Main text and icons'], ['text_secondary', 'ink2', 'Subtitles, captions'], ['separator', 'sep', 'Lines between rows'], ['hover', 'hover', 'Hover on rows and menu items'], ['tint', 'tint', 'You are here, tinted drop zones'], ['accent', 'acc', 'Main buttons, selection, switches on'], ['on_accent', 'onAcc', 'Text on the accent'], ['danger', 'red', 'Destructive text'], ['danger_fill', 'redBg', 'Destructive buttons, badges'], ['success', 'green', 'Done states'], ['warning', 'yellow', 'Warnings']];
const FOUND = {
  colour: ['Colour', 'Taara is ink on a light blue-grey surface. Every colour has a token; apps never type a hex value.', () => {
    const tbl = m => { const t = tok(m); return `<table class="sw"><thead><tr><th colspan="3">${m === 'light' ? 'Light' : 'Dark'}</th></tr></thead><tbody>${COLORS.map(([n, k, u]) => { const c = t[k]; const r = ['ink', 'ink2', 'acc', 'red', 'green', 'yellow'].includes(k) ? C.ratio(c, t.view).toFixed(1) + ':1' : k === 'onAcc' ? C.ratio(c, t.acc).toFixed(1) + ':1' : '';
      return `<tr><td><span class="chip" style="background:${c};box-shadow:inset 0 0 0 1px rgba(127,127,127,.3)"></span></td><td><b>${n}</b><br><code>${c}</code>${r ? ` \u00b7 ${r}` : ''}</td><td>${u}</td></tr>`; }).join('')}</tbody></table>`; };
    return `<div class="pair">${tbl('light')}${tbl('dark')}</div><p>Ratios are against <code>view</code> (on_accent: against <code>accent</code>). Hover is ink at 7 % (light at 10 % in dark mode). Tint is ink at 14 % (light at 28 % in dark mode). Stars use gold <code>#f5c211</code>.</p>`; }],
  type: ['Typography', 'The typeface is Lexend: it has wide letters. Because it is wide, controls are at least 34 px tall. Buttons, menu items and titles use header capitalisation (Add to Queue); labels and descriptions use sentence case (Show lyrics).', () => both(t => `<div style="text-align:left;width:100%">${[['Headline', 32, 400, 'Good evening'], ['Body', 16, 400, 'Raag plays music from your folders.'], ['Label', 14, 600, 'Play All'], ['Caption', 12, 400, '693 songs \u00b7 41 hours']].map(([n, s, w, x]) => `<div style="display:flex;align-items:baseline;gap:12px;margin:8px 0"><span style="width:70px;font:400 12px ${t.font};color:${t.ink2}">${n}<br>${s} px / ${w}</span><span style="font:${w} ${s}px/1.2 ${t.font}">${x}</span></div>`).join('')}</div>`) + `<p>Numbers that change in place, such as times and counts, use tabular figures.</p>`],
  icons: ['Icons', 'Icons are Regular outline: 1.8 px lines with round ends. They are 16 px in rows and buttons, 20 px in bars, and 48 px or more in empty states.', () => both(t => `<div class="col">${[16, 20].map(s => `<div class="row">${['home', 'search', 'heart', 'music', 'folder', 'bell', 'gear', 'trash', 'play', 'shuffle'].map(n => t.i(n, s, t.ink)).join('')}</div>`).join('')}<div class="row">${t.i('music', 48, C.rgba(t.ink, 0.35))}${t.i('search', 48, C.rgba(t.ink, 0.35))}</div></div>`)
    + pair(DO(box(`<div class="row">${['home', 'search', 'heart', 'music'].map(n => ic(n, 18, T().ink, EL.icons.opts[1])).join('')}</div>`, T()), '1.8 px lines that match the weight of the text.'), DONT(box(`<div class="row">${['home', 'search', 'heart', 'music'].map(n => ic(n, 18, T().ink, EL.icons.opts[2])).join('')}</div>`, T()), 'Thin 1.25 px lines. They fade at small sizes.'))],
  appicons: ['App icons', 'Each Taara app has one icon from the Night set: one real object that comes from the app’s name, drawn in light tints of one hue on a deep tile of the same hue. A small Taara star sits in every icon, inlaid in the object.', () => {
    const A = [['taara-mark', 'Taara'], ['raag', 'Raag'], ['din', 'Din'], ['lekha', 'Lekha'], ['panna', 'Panna'], ['yaad', 'Yaad'], ['peti', 'Peti']];
    const grid = (sz, names) => `<div class="row" style="gap:18px">${names.map(([f, n]) => `<div style="text-align:center;font-size:12px"><img src="appicons/${f}.svg" width="${sz}" height="${sz}" alt="${n} app icon" style="display:block"><span style="display:block;margin-top:6px">${n}</span></div>`).join('')}</div>`;
    const T2 = ['calculator', 'qr-code-generator', 'merge-pdf', 'compress-image', 'world-clock', 'word-counter', 'json-formatter', 'metronome'];
    const ul = xs => `<ul>${xs.map(x => `<li>${x}</li>`).join('')}</ul>`;
    return both(() => grid(72, A))
    + `<h2>The family rules</h2>` + ul([
      '<b>Tile.</b> A squircle (superellipse, n = 5), 448 px on the 512 grid, with a small flat shadow under it.',
      '<b>One hue per app.</b> The tile is the hue with 60 % black. The cast shadow is 80 % black, dark parts 40 % black, and paper and faces are the hue with 25, 50 or 75 % white. Only the Taara mark has two hues: gold on ink.',
      '<b>Edge.</b> A 5 px line inside the tile in the 50 % tint at 22 % opacity, so the deep tile still shows on black.',
      '<b>One object</b> that comes from the app’s name. Nothing floats around it.',
      '<b>Angle.</b> Flat objects tilt −8°. Long objects run at about 40°.',
      '<b>Matte light</b> from the top left: a base tone and a darker side. No highlights, gradients, glass or glow.',
      '<b>Cast shadow.</b> A flat copy of the object, 22 px right and 24 px down, with no blur.',
      '<b>Distinct hues.</b> No two apps share a hue, so they stay apart in a dock at 32 px.'])
    + pair(DO(box(grid(88, [['raag', 'Raag']]), T()), 'Draw one real object with roots, big and cropped by the tile, with the star set into its own decoration.'), DONT(box(grid(88, [['old-raag', 'Old Raag']]), T()), 'Use a plain sign on a shared tile. It reads as any app, not as this one.'))
    + `<h2>Building a new icon</h2><p>Raag is the icon the set aims for. Draw a new icon with these rules on top of the family rules.</p>` + ul([
      '<b>A real object with roots.</b> Something a person in India knows by sight: an instrument, a craft tool, a household thing.',
      '<b>Big and cropped.</b> The object fills the tile, and at least one part runs off the edge.',
      '<b>One round mass and one long line</b> on the 40° diagonal, so the shape reads at 32 px.',
      '<b>Light on dark.</b> The big mass is in the light tints; the long line is in the dark tones.',
      '<b>One craft detail</b> the real object has, such as an inlay ring, stitching or rivets.',
      '<b>The star is an inlay</b> inside that detail, never stuck on top.',
      '<b>One set of fine lines</b> at most, 3 px on the 512 grid, like the tanpura’s strings.',
      '<b>Few parts.</b> If it needs many more shapes than Raag, take some away.'])
    + `<h2>Tool icons</h2><p>Peti’s tools use the same tile, tones, edge and cast shadow. Each takes the hue of its group and shows a simple sign in place of an object, because a page of a hundred objects would be too busy.</p>`
    + both(() => `<div class="row" style="gap:14px">${T2.map(n => `<img src="appicons/tools/${n}.svg" width="56" height="56" alt="">`).join('')}</div>`);
  }],
  corners: ['Corners', 'Five steps, used the same way in every app. Outer corners are always rounder than the corners inside them.', () => both(t => `<div class="row" style="align-items:flex-end;flex-wrap:wrap">${[['Pill', 999, 'Controls'], ['24', 24, 'Floating, cards'], ['16', 16, 'Boxes, covers'], ['12', 12, 'Windows, code'], ['8', 8, 'Small items']].map(([n, r, u]) => `<div style="text-align:center;font-size:12px"><div style="width:${r >= 999 ? 90 : 64}px;height:${r >= 999 ? 34 : 64}px;border-radius:${r}px;background:${t.view};box-shadow:0 0 0 1.5px ${t.acc}"></div><b style="display:block;margin-top:8px">${n}</b><span style="color:${t.ink2}">${u}</span></div>`).join('')}</div>`)],
  sizes: ['Sizes and spacing', 'Controls are 34 to 40 px tall on desktop. Touch targets are at least 44 px on phones. Spacing uses a 4 px grid.', () => both(t => `<div class="col" style="align-items:flex-start">${[['Button 34', btnHtml(opt('button'), t, 'pri', 'Play')], ['Icon button 34', iconBtn(opt('iconbtn'), t, 'heart')], ['Search 36', fieldHtml(opt('search'), t, `${t.i('search', 16, t.ink2)}<span style="color:${t.ink2}">Search</span>`)], ['Text field 40', fieldHtml(opt('entry'), t, `<span style="color:${t.ink2}">Name</span>`)], ['Switch 52 \u00d7 28', switchHtml(opt('switch'), t, true)]].map(([l, h]) => `<div class="row"><span style="width:110px;font-size:12px;color:${t.ink2}">${l}</span>${h}</div>`).join('')}<div class="row" style="align-items:flex-end">${[4, 8, 12, 16, 24, 32, 48].map(s => `<div style="text-align:center;font-size:12px;color:${t.ink2}"><div style="width:${s}px;height:${s}px;background:${C.rgba(t.acc, 0.25)};margin:0 auto 4px"></div>${s}</div>`).join('')}</div></div>`)],
  elevation: ['Elevation', 'Shadows use the Deep float values: soft and long. Only things that float get a strong shadow.', () => both(t => `<div class="row" style="gap:24px;padding:12px">${[[1, 'Cards'], [2, 'Menus, toasts'], [3, 'Dialogs']].map(([n, u]) => `<div style="width:96px;height:80px;border-radius:${n === 1 ? 24 : 24}px;background:${t.view};box-shadow:${t.sh(n)};display:flex;flex-direction:column;justify-content:center;align-items:center;gap:2px;font-size:12px;text-align:center"><b>Level ${n}</b><span style="color:${t.ink2}">${u}</span></div>`).join('')}</div>`)],
  focus: ['Focus', 'The focus ring is a 2 px accent ring with a 2 px gap. It appears only for keyboard focus. Press Tab here to try it.', () => both(t => `<div class="row">${['Play', 'Shuffle'].map((l, i) => `<button class="demo" style="--ring:${ringCss(t)}">${btnHtml(opt('button'), t, i ? 'sec' : 'pri', l)}</button>`).join('')}</div>`)],
  motion: ['Motion', 'Motion is Friction: 350 ms with cubic-bezier(.2,0,.2,1). It starts fast and settles gently. Reduced-motion settings turn it off.', () => `<div class="st" style="background:${T().win};color:${T().ink}"><div class="col" style="width:100%;align-items:flex-start"><div class="track"><div id="mball" style="background:${T().acc}"></div></div><button class="hbtn" id="mplay">Play the motion</button></div></div>`]
};

// ---------- patterns ----------
const mainMenu = t => { const o = opt('menu'); const it = (l, k, n, red) => `<div style="display:flex;align-items:center;gap:12px;height:34px;padding:0 12px;border-radius:999px;font-size:14px;${l === 'Preferences' ? `background:${t.hover};` : ''}${red ? `color:${t.red}` : ''}">${t.i(n, 16, t.ink2)}<span style="flex:1">${l}</span><span style="font-size:12px;color:${t.ink2}">${k}</span></div>`;
  return `<div style="width:264px;padding:8px;text-align:left;${surf(o, t)}">${it('Preferences', 'Ctrl+,', 'gear')}${it('Keyboard Shortcuts', 'Ctrl+?', 'kbd')}${it('What\u2019s New', '', 'star')}<div style="height:1px;background:${t.sep};margin:4px 8px"></div>${it('Donate to Taara', '', 'heart')}${it('About Raag', '', 'info')}</div>`; };
const frame = (t, w, h, inner) => `<div style="position:relative;width:${w}px;height:${h}px;border-radius:${w < 200 ? 22 : 12}px;background:${t.view};box-shadow:0 0 0 1px ${t.sep},${t.sh(1)};overflow:hidden">${inner}</div>`;
const PAT = {
  selection: ['Selection and hover', 'Selected = ink fill. Hover = the hover token (ink at 7 %). One click selects; a double-click or Enter opens. On phones, one tap opens.', () => both(t => selDemo(t, true)) + pair(DO(box(selDemo(T(), true), T()), 'Use the ink fill for every selected thing.'), DONT(box(selDemo(T(), false), T()), 'Use a second selection style anywhere.'))],
  feedback: ['Feedback and undo', 'After a small change, show a toast for 5 seconds with Undo. One toast at a time. Show success in a toast. Taara apps have no success pages.', () => both(t => `<div class="col">${toastHtml(opt('toast'), t, 'Added to Liked', 'Undo')}${toastHtml(opt('toast'), t, 'Playlist created', '')}</div>`) + `<ol><li>The person does the action. It happens at once.</li><li>A toast names what happened and offers Undo.</li><li>After 5 seconds, the toast closes. Undo is also in the Edit menu (Ctrl+Z) where the app has one.</li></ol>`],
  destructive: ['Destructive actions', 'Match the friction to the loss.', () => `<table><thead><tr><th>Loss</th><th>What the app does</th></tr></thead><tbody><tr><td>Small, easy to redo (remove a song from a playlist)</td><td>Do it at once, toast with Undo</td></tr><tr><td>Large but in the app (delete a playlist)</td><td>Alert first, then a toast with Undo</td></tr><tr><td>Can\u2019t be undone (empty the trash)</td><td>Alert with a red Delete; Cancel has focus</td></tr></tbody></table>` + both(t => render('alert', opt('alert'), t))],
  empty: ['Empty states', 'An empty page says what it is for and gives two or three first steps. An empty search shows one hint.', () => both(t => render('statuspage', opt('statuspage'), t)) + `<h2>Empty search</h2>` + both(t => `<div style="width:260px;text-align:left;font-size:14px">${fieldHtml(opt('search'), t, `${t.i('search', 16, t.ink2)}<span style="flex:1">kesriya</span>`, 1)}<div style="margin-top:12px"><b>No results for \u201ckesriya\u201d</b><div style="color:${t.ink2}">Check the spelling, or search for an artist.</div></div></div>`) + pair(DO(box(render('statuspage', opt('statuspage'), T()), T()), 'Give first steps.'), DONT(box(render('statuspage', EL.statuspage.opts[9], T()), T()), 'Use an emoji instead of an icon.'))],
  loading: ['Loading', 'Show nothing for waits under 0.5 s. Then use the indicator that matches the content.', () => `<table><thead><tr><th>Wait</th><th>Show</th></tr></thead><tbody><tr><td>A list or grid loads</td><td>Shimmer skeleton in its shape</td></tr><tr><td>A field searches</td><td>Spinner inside the field</td></tr><tr><td>A task in a row</td><td>Spinner at the row\u2019s end, then a toast</td></tr><tr><td>A long task of known size</td><td>Progress bar</td></tr></tbody></table>` + both(t => `<div class="col">${render('skeleton', opt('skeleton'), t)}${render('inlineload', opt('inlineload'), t)}${render('progress', opt('progress'), t)}<div style="display:flex;align-items:center;gap:12px;width:260px;min-height:46px;padding:0 12px;border-radius:16px;background:${t.view};box-shadow:0 0 0 1px ${t.sep};font-size:14px;text-align:left"><span style="flex:1">Importing 243 songs</span>${render('spinner', opt('spinner'), t)}</div></div>`)],
  navigation: ['Navigation', 'Header bar on top, sidebar on the left, content on the right. The main menu is the hamburger at the right of the header bar.', () => both(t => `<div class="col">${frame(t, 300, 150, `<div style="display:flex;align-items:center;gap:8px;height:34px;padding:0 8px;background:${t.win};box-shadow:inset 0 -1px 0 ${t.sep};font-size:12px">${iconBtn(Object.assign({}, opt('iconbtn'), { s: 24 }), t, 'side')}<span style="flex:1;text-align:center">${toggleHtml(Object.assign({}, opt('toggle'), { h: 22 }), t, ['Songs', 'Albums'], 0).replace(/font-size:\d+px/g, 'font-size:12px')}</span>${iconBtn(Object.assign({}, opt('iconbtn'), { s: 24 }), t, 'menu')}</div><div style="display:flex;height:116px"><div style="width:80px;background:${t.win};box-shadow:1px 0 0 ${t.sep};padding:8px">${['Home', 'Songs', 'Albums'].map((s, i) => `<div style="font-size:12px;padding:4px 8px;border-radius:8px;${i === 1 ? `background:${t.acc};color:${t.onAcc}` : ''}">${s}</div>`).join('')}</div><div style="flex:1;padding:8px">${H.art('c', 'height:40px;border-radius:8px')}</div></div>`)}${mainMenu(t)}</div>`)],
  dialogs: ['Dialogs', 'Title centred at the top, close button at the top right, 24 px corners. Esc closes the dialog, and the first field gets the focus.', () => both(t => `<div class="col">${render('dialog', opt('dialog'), t)}${render('prefs', opt('prefs'), t)}</div>`)],
  music: ['Music playback', 'How Raag goes from an album to the player, the lyrics and the queue. On phones each step is its own screen. On wide windows the playing bar shows the current lyric line, and Now playing opens over the window with Lyrics, Up Next and Details tabs.', () => { const t = T(), M = MUS;
    const step = (n, title, text, html) => `<figure style="margin:0;display:flex;flex-direction:column;align-items:center;gap:10px;width:170px">${html}<figcaption style="font-size:13px;line-height:1.4;width:100%;color:${t.ink}"><b>${n}. ${title}</b><br><span style="color:${t.ink2}">${text}</span></figcaption></figure>`;
    const mini = `<div style="position:absolute;left:8px;right:8px;bottom:8px;display:flex;align-items:center;gap:8px;padding:6px;border-radius:16px;background:${t.view};box-shadow:${t.sh(2)}">${H.art('d', 'width:28px;height:28px;border-radius:8px;flex:none')}<div style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"><b>${M.SONG.t}</b><div style="color:${t.ink2};font-size:11px">${M.SONG.a}</div></div>${t.i('pause', 16, t.ink)}</div>`;
    const album = M.phn(t, `<div style="padding:10px 12px"><div style="display:flex;justify-content:space-between;margin-bottom:6px">${M.circ(t, 'back', 26, t.fill)}${M.circ(t, 'more', 26)}</div>${H.art('d', 'width:80px;height:80px;border-radius:16px;margin:0 auto 8px')}<div style="text-align:center"><b style="font-size:14px">${M.SONG.al}</b><div style="color:${t.ink2};font-size:11px">${M.SONG.a} · 2025</div><div style="display:flex;justify-content:center;gap:8px;margin:8px 0 4px">${M.pill(t, 'Play All', 1, 'play')}${M.circ(t, 'shuffle', 30, t.fill)}</div></div>${M.TR.slice(0, 3).map(([s, d], i) => M.trow(t, i + 1, s, '', i === 1 ? M.bars(t, 1) : null, `<span style="color:${t.ink2};font-size:11px">${d}</span>`, 'min-height:30px')).join('')}</div>${mini}`);
    const lyr = render('lyrics', Object.assign({}, EL.lyrics.opts[1], { h: 350 }), t);
    const q = M.phn(t, `<div style="padding:10px 12px"><div style="margin-bottom:6px">${t.i('down', 16, t.ink)}</div>${queueHtml(t, opt('queue'), 146)}</div>${mini}`);
    const flow = `<div style="display:flex;flex-wrap:wrap;gap:20px;justify-content:center;padding:8px 0;font-family:${t.font}">${step(1, 'Album', 'Tap a song or Play All. The mini player appears at the bottom.', album)}${step(2, 'Now playing', 'Tap the mini player. The lyrics sheet shows the current line. The Lyrics button at the top opens the same view.', nowPlayingHtml(t, opt('nowplaying')))}${step(3, 'Lyrics', 'Swipe the sheet up, or tap it. Swipe down or tap the arrow to go back.', lyr)}${step(4, 'Queue', 'Tap the Queue button. Drag a handle to change the order. The arrow goes back.', q)}</div>`;
    // Wide windows are drawn at real size (900 px) and scaled to fit the page.
    const scaled = (w, h, inner) => { const k = 680 / w; return `<div style="width:680px;height:${Math.round(h * k)}px;margin:0 auto"><div style="width:${w}px;transform:scale(${k.toFixed(4)});transform-origin:0 0">${frame(t, w, h, inner)}</div></div>`; };
    const ib = opt('iconbtn'), flat = Object.assign({}, ib, { k: 'flat' });
    const words = LYR[2].split(' ');
    const lyrLine = `<span style="font-size:14px;font-weight:700">${words.map((w, i) => `<span style="color:${i < 4 ? t.ink : t.ink2}">${w}</span>`).join(' ')}</span>`;
    const appBg = `<div style="height:46px;display:flex;align-items:center;gap:6px;padding:0 6px;background:${t.win};box-shadow:inset 0 -1px 0 ${t.sep};font-size:14px">${iconBtn(flat, t, 'side')}<b style="flex:1;text-align:center">Home</b>${iconBtn(flat, t, 'search')}${iconBtn(flat, t, 'menu')}</div><div style="display:flex;gap:16px;padding:20px 24px">${[['a', 'Northbound'], ['b', 'Paper Moon'], ['c', 'Night Walks'], ['d', 'Low Tide'], ['e', 'Small Hours'], ['f', 'Open Road']].map(([k, n]) => `<div style="flex:none">${H.art(k, 'width:124px;height:124px;border-radius:16px')}<div style="font-size:14px;font-weight:600;margin-top:8px">${n}</div><div style="font-size:12px;color:${t.ink2}">${M.SONG.a}</div></div>`).join('')}</div>`;
    const play = s => `<span style="display:grid;place-items:center;width:${s}px;height:${s}px;border-radius:50%;background:${t.acc}">${ic('pause', Math.round(s * 0.45), t.onAcc, { sw: 1.8, cap: 'round', fill: 1 })}</span>`;
    const pbar = `<div style="position:absolute;left:0;right:0;bottom:0;height:80px;text-align:left;display:flex;align-items:center;gap:16px;padding:0 16px;background:${t.win};box-shadow:inset 0 1px 0 ${t.sep}">${H.art('d', 'width:52px;height:52px;border-radius:8px;flex:none')}<div style="width:150px;flex:none;font-size:14px;white-space:nowrap"><div style="display:flex;align-items:center;gap:8px"><b style="min-width:0;overflow:hidden;text-overflow:ellipsis">${M.SONG.t}</b>${M.bars(t, 1)}</div><div style="font-size:12px;color:${t.ink2}">${M.SONG.a}</div></div><div style="flex:1;min-width:0;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${lyrLine}</div><div style="width:240px;flex:none"><div style="display:flex;align-items:center;justify-content:center;gap:4px">${iconBtn(flat, t, 'prev')}${play(40)}${iconBtn(flat, t, 'next')}</div><div style="display:flex;align-items:center;gap:8px;font-size:12px;color:${t.ink2};margin-top:4px;font-variant-numeric:tabular-nums"><span>1:24</span>${M.wave(t, 170, 0.37)}<span>3:48</span></div></div>${iconBtn(flat, t, 'list')}${iconBtn(flat, t, 'vol')}</div>`;
    const deskBar = scaled(900, 320, appBg + pbar);
    const tabs = toggleHtml(opt('toggle'), t, ['Lyrics', 'Up Next', 'Details'], 0);
    const vol = `<div style="display:flex;align-items:center;gap:10px;margin-top:16px">${t.i('vol', 16, t.ink2)}${sliderHtml(opt('slider'), t, 0.45, 236)}</div>`;
    const tog = (n, on) => iconBtn(on ? Object.assign({}, ib, { k: 'tint' }) : flat, t, n);
    const left = `<div style="width:300px;flex:none">${H.art('d', 'width:180px;height:180px;border-radius:16px;margin-bottom:16px')}<div style="font-size:12px;color:${t.ink2}">From ${M.SONG.al}</div><div style="display:flex;align-items:center;gap:8px;margin-bottom:14px"><div style="flex:1"><b style="font-size:16px">${M.SONG.t}</b><div style="font-size:14px;color:${t.ink2}">${M.SONG.a}</div></div>${iconBtn(flat, t, 'heart')}</div>${M.wave(t, 300, 0.37)}<div style="display:flex;justify-content:space-between;font-size:12px;color:${t.ink2};margin:6px 0 12px;font-variant-numeric:tabular-nums"><span>1:24</span><span>−2:24</span></div><div style="display:flex;align-items:center;justify-content:space-between">${tog('shuffle', 1)}<span style="display:flex;align-items:center;gap:8px">${iconBtn(flat, t, 'prev')}${play(48)}${iconBtn(flat, t, 'next')}</span>${tog('repeat', 0)}</div>${vol}</div>`;
    const right = `<div style="flex:1;min-width:0;align-self:stretch;display:flex;flex-direction:column;padding-top:24px"><div style="flex:1;overflow:hidden">${LYR.map((x, i) => `<div style="font:700 16px/1.4 ${t.font};margin-bottom:14px;color:${i === 2 ? t.ink : t.ink2}">${x}</div>`).join('')}</div><div style="display:flex;align-items:center;gap:6px;font-size:12px;color:${t.ink2}">${t.i('folder', 16, t.ink2)}Synced lyrics · 02 Long Way Home.lrc</div></div>`;
    const deskFull = scaled(900, 600, `${appBg}<div style="position:absolute;left:0;right:0;top:40px;bottom:0;text-align:left;border-radius:24px 24px 0 0;background:${t.view};box-shadow:${t.sh(3)};padding:16px 32px 24px;display:flex;flex-direction:column"><div style="display:flex;align-items:center;justify-content:center;position:relative;margin-bottom:24px">${tabs}<span style="position:absolute;right:-16px">${iconBtn(ib, t, 'close')}</span></div><div style="flex:1;display:flex;gap:48px;align-items:center;min-height:0">${left}${right}</div></div>`);
    const kb = [[['Space'], 'Play or pause'], [['Ctrl', '→'], 'Next song'], [['Ctrl', '←'], 'Previous song, or back to the start of this one'], [['Alt', '↑'], 'Move the selected song up in the queue or playlist'], [['Alt', '↓'], 'Move it down'], [['Ctrl', 'Z'], 'Undo a removal or a move'], [['Esc'], 'Close Now playing']];
    const comps = ['albumhead', 'playing', 'nowplaying', 'lyrics', 'queue', 'reorder', 'media', 'toast'].map(id => link('components/' + id, esc(INV.find(x => x.id === id).n))).join(', ');
    return `<h2>On phones</h2>${box(flow, t)}<h2>On wide windows</h2><p>Over 900 px the playing bar sits at the bottom of the window. The pictures below are drawn at 900 px and scaled to fit. Its middle shows the current lyric line. Words already sung are ink and the rest are secondary text. Nothing grows or moves.</p>${box(`<div style="padding:8px 0">${deskBar}</div>`, t)}<p>Clicking the bar, its lyric line or the Queue button opens Now playing over the window. It has three tabs: Lyrics, Up Next (the queue) and Details (album, year, file and format). The player is on the left, and the open tab on the right. The × button or Esc closes it. The cover, title and controls share one left edge.</p>${box(`<div style="padding:8px 0">${deskFull}</div>`, t)}<h2>Rules</h2><ul><li>Music keeps playing on every screen. Only Pause stops it.</li><li>The mini player (phones) or the playing bar (wide windows) is always visible, except on Now playing itself.</li><li>The playing song shows the playing indicator in every list it appears in.</li><li>Removing a song from the queue or a playlist happens at once, with Undo in a toast.</li><li>Menu first. Swipes are shortcuts for items in the row\u2019s menu.</li><li>Lyrics stay one size. The current line is ink and the others are secondary text. Sung words never grow.</li><li>The timeline waves only while a song plays. It is flat when paused or with Reduce Motion, and its style is not a switch in the player.</li><li>All controls use ink, the Taara accent. Raag has no blue.</li><li>On phones, Shuffle and Repeat are checkable items in the player\u2019s More menu. The Lyrics button sits next to More.</li><li>The song\u2019s Pause button also stops the playing bars (WCAG 2.2.2).</li></ul><h2>Names</h2><p>Now playing is the full player. The mini player (phones) and the playing bar (wide windows) are its small forms. The Queue screen and the Up Next tab show the same list; inside it, Next from you holds the songs the person added.</p><h2>Keyboard</h2><table><thead><tr><th>Keys</th><th>Action</th></tr></thead><tbody>${kb.map(([k, a]) => `<tr><td>${keys(k)}</td><td>${a}</td></tr>`).join('')}</tbody></table><h2>Components</h2><p>${comps}.</p>`; }],
  keyboard: ['Keyboard', 'Every action works without a mouse. On macOS, Cmd replaces Ctrl.', () => `<table><thead><tr><th>Keys</th><th>Action</th></tr></thead><tbody>${[[['Space'], 'Play or pause (media apps)'], [['Ctrl', 'F'], 'Search'], [['Ctrl', ','], 'Preferences'], [['Ctrl', '?'], 'Keyboard shortcuts'], [['Esc'], 'Close the menu or dialog'], [['Enter'], 'Open or play the selected item'], [['\u2191', '\u2193'], 'Move through menus, lists and sliders'], [['\u2190', '\u2192'], 'Seek back or forward (media apps)'], [['Ctrl', 'W'], 'Close the current tab or window'], [['Ctrl', 'Z'], 'Undo'], [['Ctrl', 'Q'], 'Quit']].map(([k, a]) => `<tr><td>${keys(k)}</td><td>${a}</td></tr>`).join('')}</tbody></table>`],
  adaptive: ['Adaptive layout', 'One app, three widths. The layout changes at 900 px and 600 px.', () => both(t => `<div class="row" style="align-items:flex-end">${frame(t, 220, 140, `<div style="height:22px;background:${t.win};box-shadow:inset 0 -1px 0 ${t.sep}"></div><div style="display:flex;height:96px"><div style="width:56px;background:${t.win};box-shadow:1px 0 0 ${t.sep}"></div><div style="flex:1;padding:8px">${[0, 1, 2].map(() => `<div style="height:10px;margin:4px 0;border-radius:4px;background:${t.fill}"></div>`).join('')}</div></div><div style="height:22px;background:${t.win};box-shadow:inset 0 1px 0 ${t.sep}"></div>`)}${frame(t, 100, 180, `<div style="padding:16px 8px 0">${[0, 1, 2, 3].map(() => `<div style="display:flex;gap:4px;margin:4px 0">${H.art('a', 'width:14px;height:14px;border-radius:4px')}<div style="flex:1;height:8px;margin-top:4px;border-radius:4px;background:${t.fill}"></div></div>`).join('')}</div><div style="position:absolute;left:6px;right:6px;bottom:30px;height:18px;border-radius:16px;background:${t.view};box-shadow:${t.sh(2)}"></div><div style="position:absolute;left:6px;right:6px;bottom:6px;height:18px;border-radius:999px;background:${t.view};box-shadow:${t.sh(2)}"></div>`)}</div>`) + `<table><thead><tr><th>Width</th><th>Layout</th></tr></thead><tbody><tr><td>900 px and wider</td><td>Sidebar shown; full table</td></tr><tr><td>600 to 899 px</td><td>Sidebar as an overlay; the Album column hides</td></tr><tr><td>Under 600 px</td><td>Orbit bar, mini player, lists instead of tables, 44 px targets</td></tr></tbody></table>`]
};

// ---------- other pages ----------
const PLATFORMS = () => `<table><thead><tr><th>Topic</th><th>Linux</th><th>Windows</th><th>macOS</th></tr></thead><tbody>${[['Window buttons', 'Right, as the system sets', 'Right', 'Left (traffic lights)'], ['Menu bar', 'None; main menu in the header bar', 'None; main menu in the header bar', 'Small native menu bar: App, Edit, Window'], ['Shortcut key', 'Ctrl', 'Ctrl', 'Cmd'], ['Media keys', 'MPRIS', 'System Media Transport Controls', 'Now Playing'], ['Package', 'Flatpak', 'Installer', '.dmg, signed and notarised'], ['Files', 'Portals', 'Native file dialogs', 'Native file dialogs'], ['Dark mode', 'Follow the system', 'Follow the system', 'Follow the system']].map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<td><b>${c}</b></td>`).join('')}</tr>`).join('')}</tbody></table><p>The toolkit is not chosen yet. Slint is recommended, because it draws the Taara look the same on every system. GTK 4 with libadwaita is the other option.</p>`;
const A11Y = ['Text has at least 4.5:1 contrast, and large text 3:1, in light and dark mode.', 'Icons and control edges have at least 3:1 contrast.', 'The focus ring shows on every control during keyboard use, and Tab order follows the reading order.', 'Everything works with the keyboard alone.', 'Every icon-only button has a screen-reader name, and its tooltip says the same.', 'Colour is never the only signal.', 'Touch targets are at least 44 px on phones; controls are at least 34 px on desktop.', 'Nothing moves for more than 5 seconds without a pause, and reduced motion turns motion off.', 'Text can grow to 200 % without being cut off.', 'Dialogs trap focus, Esc closes them, and focus returns to the button that opened them.', 'Toasts are announced to screen readers, and Undo can be reached with the keyboard.'];

// ---------- navigation ----------
const NAV = [
  ['Start', [['', 'Introduction'], ['principles', 'Design principles']]],
  ['Foundations', Object.entries(FOUND).map(([k, v]) => ['foundations/' + k, v[0]])],
  ['Patterns', Object.entries(PAT).map(([k, v]) => ['patterns/' + k, v[0]])],
  ...GROUPS.filter(([g]) => ITEMS.some(x => x.g === g)).map(([g, gn]) => ['Components: ' + gn, ITEMS.filter(x => x.g === g).map(x => ['components/' + x.id, x.n])]),
  ['More', [['platforms', 'Platforms'], ['accessibility', 'Accessibility checklist'], ['resources', 'Resources']]]
];
const FLAT = NAV.flatMap(([, l]) => l);
// Accepts #components-button and the older #/components/button.
const route = () => { const h = decodeURIComponent(location.hash.replace(/^#\/?/, '')); if (!h || h === 'home') return ''; if (h.includes('/')) return h; const m = h.match(/^(components|foundations|patterns)-(.+)$/); return m ? m[1] + '/' + m[2] : h; };
let TXT = null;
const pageText = k => { if (!TXT) { TXT = { '': 'introduction taara', principles: PRIN.map(p => p[0] + ' ' + p[1]).join(' ') };
  Object.entries(FOUND).forEach(([f, v]) => { TXT['foundations/' + f] = v[1]; }); Object.entries(PAT).forEach(([f, v]) => { TXT['patterns/' + f] = v[1]; });
  INV.forEach(x => { TXT['components/' + x.id] = [x.also || '', ...(GUIDE[x.id] || [])].join(' '); }); Object.keys(TXT).forEach(f => { TXT[f] = TXT[f].toLowerCase(); }); }
  return TXT[k] || ''; };
const side = q => { q = (q || '').trim().toLowerCase(); const r = route();
  let compHead = false;
  $('nav').innerHTML = NAV.map(([h, l]) => { const ls = l.filter(([k, n]) => !q || n.toLowerCase().includes(q) || pageText(k).includes(q));
    const isC = h.startsWith('Components: '); const pre = isC && !compHead ? (compHead = true, `<h3 class="sec"><a href="#components" aria-current="${r === 'components' ? 'page' : 'false'}">Components</a></h3>`) : '';
    return ls.length ? `${pre}<h3>${esc(isC ? h.slice(12) : h)}</h3>${ls.map(([k, n]) => `<a href="${href(k)}" aria-current="${k === r ? 'page' : 'false'}">${esc(n)}</a>`).join('')}` : ''; }).join('') || '<p class="none">No pages match.</p>'; };

// ---------- pages ----------
const pager = () => { const r = route(); const i = FLAT.findIndex(([k]) => k === r); const p = FLAT[i - 1], n = FLAT[i + 1];
  return `<nav class="pager">${p ? `<a href="${href(p[0])}">\u2190 ${esc(p[1])}</a>` : '<span></span>'}${n ? `<a href="${href(n[0])}">${esc(n[1])} \u2192</a>` : ''}</nav>`; };
const head = (crumb, title, lead) => `<div class="crumb">${crumb}</div><h1>${title}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}`;
const pages = {
  '': () => { const t = T(); return `<div class="hero" style="background:${t.win}"><div><div class="crumb">Taara</div><h1>Human Interface Guidelines</h1><p class="lead">How to build screens for Taara apps. Raag, Din, Lekha, Panna, Yaad and Peti follow these guidelines, so the six apps use the same controls.</p><a class="hbtn pri lg" href="#principles">Start with the principles</a></div><div class="herodemo">${run(() => `<div class="col">${toggleHtml(opt('toggle'), t, ['Songs', 'Albums', 'Artists'], 0)}<div class="row">${btnHtml(opt('button'), t, 'pri', 'Play All', 'play')}${btnHtml(opt('button'), t, 'sec', 'Shuffle', 'shuffle')}</div>${toastHtml(opt('toast'), t, 'Added to Liked', 'Undo')}</div>`)}</div></div>
    <div class="cards">${[['principles', 'Design principles', '12 rules every screen follows.'], ['foundations/colour', 'Foundations', 'Colour, type, icons, corners, sizes, elevation, focus, motion.'], ['patterns/selection', 'Patterns', 'Selection, undo, empty states, loading, navigation, keyboard.'], ['components', 'Components', `All ${ITEMS.length} elements, with live examples.`], ['platforms', 'Platforms', 'Linux, Windows and macOS rules.'], ['accessibility', 'Accessibility', 'The release checklist.']].map(([r, h, s]) => `<a class="card" href="${href(r)}"><b>${h}</b><span>${s}</span></a>`).join('')}</div>
    <h2>The principles at a glance</h2><ol class="plist">${PRIN.map(p => `<li><b>${p[0]}.</b> ${p[1]}</li>`).join('')}</ol>
    <h2>How to read these guidelines</h2><p>Every example on these pages is a live Taara UI component, drawn in the page. Use the Light and Dark buttons at the top to switch the whole site, examples included. <b>Do</b> and <b>Don\u2019t</b> pairs show the right way and a common mistake; many of the mistakes are real conflicts that were fixed on 17 December 2026.</p>`; },
  principles: () => head('Start', 'Design principles', 'Taara follows 12 rules. They come from the GNOME HIG, Apple\u2019s habit of one rule for each job, and the conflicts found in the picks. If a screen breaks a rule, change the screen.') + PRIN.map((p, i) => `<section class="rule" id="rule-${i + 1}"><h2><span class="num">${i + 1}</span>${p[0]}</h2><p>${p[1]}</p>${pair(DO(box(p[2](T()), T()), p[3]), DONT(box(p[4](T()), T()), p[5]))}</section>`).join(''),
  components: () => head('Start', 'Components', `All ${ITEMS.length} elements, in ${GROUPS.filter(([g]) => ITEMS.some(x => x.g === g)).length} groups. Each page shows the Taara pick in light and dark, with guidelines and specs.`) + GROUPS.filter(([g]) => ITEMS.some(x => x.g === g)).map(([g, gn]) => `<h2>${esc(gn)}</h2><p class="rel">${ITEMS.filter(x => x.g === g).map(x => link('components/' + x.id, esc(x.n))).join('')}</p>`).join(''),
  platforms: () => head('More', 'Platforms', 'Taara apps run on Linux, Windows and macOS. The look is the same everywhere; window chrome, menus, shortcuts and packaging follow each system.') + PLATFORMS(),
  accessibility: () => head('More', 'Accessibility checklist', 'Every screen passes this checklist before a release.') + `<ul class="check">${A11Y.map(s => `<li><label><input type="checkbox"> ${s}</label></li>`).join('')}</ul><p class="cap">The ticks are for your own review and are not saved.</p>`,
  resources: () => head('More', 'Resources', 'Files for building with Taara UI.') + `<table><tbody><tr><td><a href="files/tokens.json">tokens.json</a></td><td>Every colour, size, corner and motion value, light and dark.</td></tr><tr><td><a href="files/taara-gtk.css">taara-gtk.css</a></td><td>The tokens as GTK 4 and libadwaita CSS.</td></tr><tr><td><a href="files/Taara.slint">Taara.slint</a></td><td>The tokens as a Slint global, for the Windows and macOS builds.</td></tr><tr><td><a href="files/contrast.py">contrast.py</a></td><td>Checks the WCAG contrast ratio of two colours.</td></tr><tr><td><a href="https://github.com/taara-apps/taara-apps.github.io/tree/main/taara-brand">Brand kit</a></td><td>The Taara mark, lockups, app icons and the icon drawing rules.</td></tr><tr><td><a href="https://github.com/taara-apps">Source code</a></td><td>Every Taara app and this site, on GitHub.</td></tr></tbody></table>`
};
const foundPage = k => { const f = FOUND[k]; return head('Foundations', f[0], f[1]) + f[2](); };
const patPage = k => { const p = PAT[k]; return head('Patterns', p[0], p[1]) + p[2](); };
// PX: extra demo rows on some component pages.
const PX = { button: () => `<h2>Sizes and roles</h2>` + both(tt => `<div style="background:${tt.win};border-radius:12px;padding:16px;display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:center;width:100%">${btnHtml(EL.button.opts[2], tt, 'pri', 'Play All', 'play')}${btnHtml(opt('button'), tt, 'sec', 'Shuffle')}${btnHtml(opt('button'), tt, 'dst', 'Delete')}</div>`) + `<p>The 48 px size is for the one main action of a page, such as Play All on an album. Delete uses the red role.</p>` };
const compPage = id => { const x = INV.find(v => v.id === id); const e = EL[id]; const o = opt(id); const t = T();
  const fixedFrom = KIT_FIX[id] != null && KIT_FIX[id] !== ORIG[id] ? e.opts[ORIG[id] != null ? ORIG[id] : 0] : null;
  const r = o.r == null ? '' : o.r >= 999 ? 'Pill' : o.r + ' px'; const specs = [r ? ['Corners', r] : null, (o.h || o.s) && x.g !== 'found' ? ['Height', (o.h || o.s) + ' px'] : null, ['Also called', x.also]].filter(Boolean);
  const guide = GUIDE[id] || GROUP_GUIDE[x.g] || [];
  let dd = '';
  // DDX: extra options so the Do shows what the guideline asks for and the Don't shows only the change.
  const DDX = { password: [{ meter: 1 }, { meter: 0 }] }, dx = DDX[id] || [{}, {}];
  if (fixedFrom) { const c = FIXDD[id] || [o.n + '.', fixedFrom.n + '.']; dd = pair(DO(box(render(id, Object.assign({}, o, dx[0]), t), t, stageBg(e, t)), esc(c[0])), DONT(box(render(id, Object.assign({}, fixedFrom, dx[1]), t), t, stageBg(e, t)), esc(c[1]))); }
  else if (DONTS[id] && e.opts[DONTS[id][0]] && DONTS[id][0] !== (S.picks[id] ?? 0)) dd = pair(DO(box(render(id, o, t), t, stageBg(e, t)), esc((GUIDE[id] || [o.d || 'The Taara look.'])[0])), DONT(box(render(id, e.opts[DONTS[id][0]], t), t, stageBg(e, t)), esc(DONTS[id][1])));
  const rel = ITEMS.filter(v => v.g === x.g && v.id !== id);
  return head(link('components', 'Components') + ' \u203a ' + esc(GN[x.g]), esc(x.n), esc(o.d || '') ) +
    both(tt => `<div style="background:${stageBg(e, tt)};border-radius:12px;padding:16px;display:grid;place-items:center;width:100%">${render(id, o, tt)}</div>`) +
    (Object.hasOwn(PX, id) ? PX[id]() : '') +
    `<h2>Guidelines</h2><ul>${guide.map(g => `<li>${esc(g)}</li>`).join('')}</ul>` + (dd ? `<h2>Do and don\u2019t</h2>${dd}` : '') +
    `<h2>Specs</h2><table class="spec"><tbody>${specs.map(([a, b]) => `<tr><th>${a}</th><td>${esc(String(b))}</td></tr>`).join('')}</tbody></table>` +
    (rel.length ? `<h2>Related</h2><p class="rel">${rel.map(v => link('components/' + v.id, esc(v.n))).join('')}</p>` : ''); };

const show = () => { const r = route(); let html;
  try { html = run(() => { if (pages[r] !== undefined) return pages[r](); const [a, b] = r.split('/'); if (a === 'foundations' && FOUND[b]) return foundPage(b); if (a === 'patterns' && PAT[b]) return patPage(b); if (a === 'components' && EL[b]) return compPage(b); return head('', 'Page not found', 'Pick a page from the list.'); }); }
  catch (e) { console.error(e); html = head('', 'This page didn\u2019t load', esc(String(e.message || e))); }
  $('page').innerHTML = html + pager(); side($('q').value);
  const cur = document.querySelector('#nav a[aria-current="page"]'); if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: 'nearest' });
  const ft = FLAT.find(([k]) => k === r); document.title = r === '' ? 'Taara HIG' : ft ? ft[1] + ' \u2013 Taara HIG' : html.includes('Page not found') ? 'Page not found \u2013 Taara HIG' : 'Taara HIG';
  $('m-light').setAttribute('aria-pressed', MODE === 'light'); $('m-dark').setAttribute('aria-pressed', MODE === 'dark'); document.documentElement.dataset.mode = MODE; };
addEventListener('hashchange', () => { show(); scrollTo(0, 0); $('page').focus({ preventScroll: true }); document.body.classList.remove('navopen'); $('menu').setAttribute('aria-expanded', 'false'); });
addEventListener('keydown', ev => { if (ev.key === 'Escape' && document.body.classList.contains('navopen')) { document.body.classList.remove('navopen'); $('menu').setAttribute('aria-expanded', 'false'); $('menu').focus(); } });
document.addEventListener('input', ev => { if (ev.target.id === 'q') side(ev.target.value); });
document.addEventListener('click', ev => {
  if (ev.target.closest('#m-light') || ev.target.closest('#m-dark')) { MODE = ev.target.closest('#m-dark') ? 'dark' : 'light'; SAVED = true; try { localStorage.setItem('taara-hig-mode', MODE); } catch (e) {} const y = scrollY; show(); scrollTo(0, y); return; }
  if (ev.target.closest('#menu')) { const o = document.body.classList.toggle('navopen'); $('menu').setAttribute('aria-expanded', o); return; }
  if (ev.target.closest('.skip')) { ev.preventDefault(); $('page').focus(); return; }
  if (ev.target.closest('#mplay')) { const b = $('mball'); if (!b) return; const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; b.style.transition = reduce ? 'none' : 'transform 350ms cubic-bezier(.2,0,.2,1)'; b.classList.toggle('go'); }
});
show();
}
