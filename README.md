# Taara website

The website for Taara, a family of small open source apps for GNOME and the web. It is a plain static site: HTML, one stylesheet and one small script. There is no build step.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | Home page: hero, apps, principles, try Raag, contribute |
| `raag/` | Raag's site: home and download pages, with the same styles as Din's site (its own copy) |
| `din/` | Din's site, copied from `docs/` in Din's repository (it has its own styles) |
| `apps/peti/` | Peti's overview page, using the shared Taara styles |
| `assets/css/site.css` | Page layout and website-only tokens |
| `assets/js/theme.js` | Light and dark style toggle (follows the system until the visitor picks one) |
| `assets/icons/` | App icons used on the home page |
| `taara-brand/` | The brand kit. Colours come from `tokens.css`, logos and the Raag icon are used straight from here |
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
