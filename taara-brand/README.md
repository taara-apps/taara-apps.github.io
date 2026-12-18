# Taara

Small, focused apps for the GNOME desktop.

Taara (तारा) is Hindi for "star". Each app in the family is one star: small on its own, part of something bigger when you see them together. The brand is quiet on purpose. Inside the apps, Taara UI does the talking; Taara shows up in the app icons, the developer name, the website and the README banners.

## Principles

**Taara UI first.** Every app follows Taara UI. The brand never overrides the user's accent colour, fonts or dark style preference.

**One job per app.** An app does one thing completely. If a feature needs a paragraph to explain, it probably belongs in another app.

**Yours, on your machine.** Data stays local by default. Any smart features run on-device, and the app says so plainly.

**Warm, not loud.** Night and gold, generous space, round shapes. No glass, glows or shiny highlights.

## Logo

The mark is called **Born**. A gold star rises from the corner of a night tile, and a small white star is leaving its edge. Each app is born from Taara, and the mark has room for any number of them. It is drawn in the same Night style as the app icons: matte light from the top left, a flat shadow, no gradients or glow.

| Asset | Use |
| --- | --- |
| `taara-lockup.svg` | Default. Website header, README banners, social cards. |
| `taara-lockup-on-dark.svg` | The lockup on night or sky grounds. |
| `taara-mark.svg` | Favicon, avatar for the GitHub organisation, square spaces. |
| `taara-wordmark.svg` | Where the mark already appears nearby. Night ink on light grounds. |
| `taara-wordmark-on-dark.svg` | White wordmark for night or sky grounds. |
| `taara-mark-mono.svg` | One-colour printing, stickers, embossing. The two stars are cut out of a night tile. |

Keep clear space around the lockup equal to the diameter of the white star in the mark. Minimum sizes: mark 16px, lockup 96px wide.

Don't recolour the stars, rotate the mark, add a glow or gradient, put the full-colour mark on a busy photo, or set the word "taara" in a font. The wordmark is drawn from strokes and circles that echo the mark; always use the file.

## Colour

The identity is three colours: **night** `#241f31`, **star** `#f5c211` and **ember** (`#c64600` on light, `#ffa348` on dark).

Star is a fill colour, not a text colour. It only goes on night or sky. Text on star is always night.

Surfaces (`surface-100` to `surface-300`), `ink` and `ink-muted` match the apps' light and dark styles so the website looks like the apps. `dusk` is the website's interactive colour.

### Inside a libadwaita app

Don't hardcode these hex values in an app. Use libadwaita's named colours and CSS variables (`var(--accent-bg-color)`, `var(--window-bg-color)` and friends) so the app follows the user's accent and dark style. The only brand colours that reach the app are in its AppStream metadata, which GNOME Software and Flathub use for the app's banner:

```xml
<branding>
  <color type="primary" scheme_preference="light">#fcf3cf</color>
  <color type="primary" scheme_preference="dark">#241f31</color>
</branding>
```

## Type

The typeface is **Lexend**, with its wide letters. Because it is wide, controls are at least 34 px tall. Code uses **JetBrains Mono**. Both are bundled as web fonts under `assets/fonts/`.

The text styles match Taara UI (`.title-1` to `.title-4`, `.heading`, `.body`, `.caption`). In apps, apply the style, not a size. `display` is for the website hero and banners only.

## Spacing and shape

Spacing uses a 4px grid. Corners come in five steps: pill for controls, 24px for floating surfaces and cards, 16px for boxes and covers, 12px for windows and code, 8px for small items. An outer corner is always rounder than the corners inside it.

## App icons

Every app icon follows the Night rules in `icons/RULES.md`. Each icon shows one real object that comes from the app's name, drawn in light tints of one hue on a deep tile of the same hue, with a flat cast shadow. A small Taara star sits inlaid in every object. Start a new icon from `app-icon-template.svg` and the rules for building a new icon.

Symbolic icons are 16px, a 1.5px line with round ends, in one colour that GTK recolours.

Peti's tool icons use the same tile, tones, edge and cast shadow, in the colour of each tool's group, with a simple sign in place of an object.

## Naming and IDs

Give each app a short, distinctive name of its own, one or two syllables and easy to say, plus a plain summary that says what it does ("Raag: Play your music"). Plain nouns like "Music" or "Notes" clash with GNOME's own apps, and "Taara Notes" style names repeat the brand on every app. Hindi and Sanskrit words that are easy to say in English fit the family. The family name lives in the developer field:

```xml
<developer id="io.github.taara_apps">
  <name>Taara</name>
</developer>
```

App IDs use reverse DNS. Without a domain, use a GitHub organisation: `io.github.taara_apps.Raag`. Flathub turns a hyphen in the organisation name (`taara-apps`) into an underscore in the ID.

## Apps

| App | Summary | Icon | Status |
| --- | --- | --- | --- |
| Raag | Play your music | A tanpura | Out now |
| Din | Plan your days | A desk calendar | Out now |
| Peti | Small tools, right in your browser | A tin trunk | Out now |
| Yaad | Keep your photos close | A pinned instant photo | Planned |
| Panna | Write, sketch and plan in one place | A page and a reed kalam | Planned |
| Lekha | Keep track of your money | A cloth-bound ledger | Planned |

The icon files are `icons/raag-icon.svg` and `../assets/icons/<app>.svg`.

## Voice

Write like a calm, helpful neighbour: short sentences, plain words, no exclamation marks, no jargon a non-developer wouldn't know.

Follow this capitalisation: header capitalisation for window titles, buttons and menu items ("Open File"); sentence case for labels, descriptions and toasts ("Note moved to trash"). End a button or menu label with an ellipsis only when it opens a dialog that needs more input ("Export…").

Good: "Your notes stay on this computer." Avoid: "Supercharge your productivity with AI-powered notes!"
