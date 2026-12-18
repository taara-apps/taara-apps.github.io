# Taara app icon rules

Version 3, 18 December 2026. This replaces version 2 (one shared ink tile and an abstract mark). The icons are now the Night set.

One icon for each Taara app, plus the Taara mark. The set is called **Night**. Each icon shows one object that comes from the app's name. The object is drawn in bright tints of one hue on a deep tile of the same hue, and a small Taara star in every icon marks it as a Taara app.

## The apps

| App | Name means | Object | Where the star sits | Hue | Tile |
| --- | --- | --- | --- | --- | --- |
| Taara | star | **Born**: a small white star leaving the edge of the gold star rising from the corner. Each app is born from Taara. | It is the star | Gold `#f5c211` | `#17131f` |
| Raag | melodic mode | A tanpura | Inlaid in the gourd | Vermilion `#e4472c` | `#5b1c12` |
| Din | day | A desk calendar with binder rings and a grid of days | Marks today | Amber `#f0a51a` | `#60370a` |
| Lekha | accounts | A cloth-bound ledger tied with a cord, ₹ on the cover | Corner of the cover label | Green `#1f8a57` | `#0c3723` |
| Panna | page | A handwritten page and a reed kalam (the Indian writing pen) resting at the end of the last line, running off the tile | Heading mark on the page | Blue `#2a5fd0` | `#112653` |
| Yaad | memory | An instant photo of the moon over the sea, pinned up | In the photo's sky | Rose `#dc5c7c` | `#582532` |
| Peti | box | A tin trunk with two straps and a latch plate. Peti is small tools that run in the browser. | On the latch plate | Brown `#a8653a` | `#432817` |

## Family rules

A new app's icon follows the same rules.

1. **Tile.** A squircle (superellipse, n = 5), 448 px on the 512 grid, with a small flat shadow under it.
2. **One hue per app.** Every colour in the icon comes from that hue:

   | Tone | Mix | Used for |
   | --- | --- | --- |
   | Tile | hue + 60 % black | The ground |
   | Cast shadow | hue + 80 % black | Flat shadow under the object |
   | Dark | hue + 40 % black | Dark parts of the object |
   | Hue | the hue itself | Covers, headers, ink, the star |
   | Light 1–3 | hue + 25, 50, 75 % white | Paper, faces, details |

   Din's tile is mixed from a warmer amber (`#f08a1a`), so it doesn't turn olive. The Taara mark is the only icon with two hues: gold on ink.
3. **Edge.** A 5 px line inside the tile in the hue's 50 % tint at 22 % opacity, so the deep tile still shows on black.
4. **One object.** It comes from the app's name. Nothing floats around it except the Taara star.
5. **Angle.** Flat and boxy objects (page, calendar, ledger, photo, trunk) tilt −8°. Long objects (tanpura, kalam) run at 40° or close to it.
6. **Matte light.** Light comes from the top left. Each object has a base tone and a darker side on the right and bottom. No highlights, white edges, gradients, glass or glow.
7. **Cast shadow.** A flat copy of the object, 22 px right and 24 px down, in the cast-shadow tone. No blur.
8. **Crop.** A long object may run off the tile, such as the tanpura neck. Flat objects stay inside.
9. **The Taara star.** One small four-point star in every icon, placed where it means something.
10. **Distinct hues.** No two apps share a hue, so they stay apart in a dock at 32 px.

## Building a new icon: the Raag rules

Raag is the icon the whole set should aim for. These rules come from what makes it work. Follow them on top of the family rules when drawing a new app's icon.

1. **A real object with roots.** Draw a thing a person in India would know by sight and that carries the name's meaning: an instrument, a craft tool, a household object. A tanpura says "raag" in a way a music note never can. Avoid generic office and screen objects.
2. **Big and cropped.** The object fills the tile. Its main mass covers more than half of it, and at least one part runs off the edge, like the gourd at the bottom left and the neck at the top right. A cropped object feels close; a small one floating in the middle feels like clip art.
3. **One round mass and one long line.** The shape is a circle (or soft round body) joined to a long, straight line, set on the 40° diagonal. Fill the tile from corner to corner. A shape like this reads at 32 px even as a silhouette.
4. **Light on dark.** The large mass is in the pale tones (Light 1–3) and sits on the deep tile. The long line is in the dark tones. This contrast is what makes the icon glow without any glow.
5. **One craft detail, built in.** Add one pattern that the real object has, drawn in the hue's own tone: the dotted inlay ring on the gourd, stitching on a cover, rivets on a trunk. Draw it on the object, never around it.
6. **The star is an inlay.** The Taara star sits inside that craft detail, as if the maker set it there: the star in the tanpura's rosette. It is never stuck on top or floating beside the object.
7. **One rhythm of fine lines.** One set of thin parallel lines gives the icon life up close: the tanpura's strings. Use one set at most, at 3 px on the 512 grid. They may fade at small sizes, and that is fine.
8. **Few parts.** Count the shapes. Raag has a gourd, its shadow side, a ring, a star, a bridge, a neck, pegs and strings. If a new icon needs many more than that, take parts away.

### Check before you finish

- Squint at it, or look at it at 32 px. Do you still see one bold shape?
- Is the object cropped by the tile on at least one side?
- Is the star part of the object's own decoration?
- Could you put it next to Raag without it looking smaller, flatter or busier?

## Symbolic icons

- 16 × 16, a 1.5 px line with round ends, in `#2e3436`. GTK recolours that value to match the theme.
- They show the plain shape: note, calendar, ledger, page, photo, trunk and star.

## Tool icons

Peti's tools use the same tile, edge and cast shadow as the app icons. Each tool takes the hue of its group in Peti (`window.CATEGORIES` in `assets/js/registry.js`) and uses the same tones: the tile is the hue with 60 % black, the sign is in the 75 % tint, its details are in the 40 % shade, and its accent is in the 25 % tint. A tool shows a simple sign in place of an object, because a page of a hundred objects would be too busy.
