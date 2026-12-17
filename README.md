# Taara website

The website for Taara, a family of small open source apps for GNOME and the web. It is a plain static site: HTML, one stylesheet and one small script. There is no build step.

The site follows Taara UI 1.0: ink colours (near-black in light style, light grey in dark), the Lexend font at 16 px, pill controls, the kit's corner scale and "deep float" shadows, 1.8 px outline icons and 350 ms motion that stops. Fonts are served from `assets/fonts/`, so the site makes no calls to other servers.

Every colour comes from the Taara UI palette (`taara-brand/tokens.css`, from the kit's `tokens.json`): ink for the accent, and colour only for meaning (red for danger, green for success, gold for the star). Hover colours are mixed from the tokens. The only other colours are in the app icons and the logo, and the calendar colours in Din's quick-add demo, where they stand for the person's calendars.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | Home page: hero, apps, principles, try Raag, contribute |
| `raag/` | Raag's site: home and download pages, with the same styles as Din's site (its own copy) |
| `din/` | Din's site, copied from `docs/` in Din's repository (it has its own styles) |
| `apps/peti/` | Peti's overview page, using the shared Taara styles |
| `design/` | The Taara UI 1.0 guide: overview and the 12 rules, foundations, components, patterns, platforms, accessibility and tokens (with the token files to download in `design/files/`). Its styles are in `assets/css/guide.css` |
| `assets/css/site.css` | Page layout and website-only tokens |
| `assets/js/theme.js` | Light and dark style toggle (follows the system until the visitor picks one) |
| `assets/icons/` | App icons used on the home page |
| `assets/fonts/` | Lexend and JetBrains Mono (SIL Open Font License), shared by every page |
| `taara-brand/` | The brand kit. Colours, corners, shadows, motion and fonts come from `tokens.css` (Taara UI 1.0); `raag/taara.css` and `din/taara.css` are copies of it, logos and the Raag icon are used straight from here |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

All links are relative, so the site works at `https://taara-apps.github.io/` or under a project path such as `https://taara-apps.github.io/website/`.

## Preview locally

    python3 -m http.server 8000

Then open http://localhost:8000.

## Publish on GitHub Pages

1. Push this folder to a repository in the `taara-apps` organisation. Name it `taara-apps.github.io` to serve it at the organisation's root address; any other name serves it at `https://taara-apps.github.io/<repo>/`.
2. In the repository, open **Settings › Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then the `main` branch and the `/ (root)` folder.
4. Save. The site is live a minute or two later.

## Adding an app

Copy an `<article class="app-card">` block in `index.html`, and for an app's site copy `raag/` to a new folder and change the text, icon and links.
