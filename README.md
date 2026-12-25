# Taara website

The website for Taara, a family of small open source apps, made for Linux first and then for Windows, macOS, phones and the web. It is a plain static site with no build step: one page (`index.html`) holds the whole site, with its pages as routes such as `#/raag`, `#/apps` and `#/guidelines`.

The site follows the Taara design system: ink colours (near-black in light style, light grey in dark), the Lexend font at 16 px, pill controls, one corner scale with G2 (superellipse) corners where the browser supports them, "deep float" shadows, 1.8 px outline icons and 350 ms motion that stops. Fonts are served from `assets/fonts/`, so the site makes no calls to other servers.

Every colour comes from the Taara palette, defined as CSS variables at the top of `index.html`: ink for the accent, and colour only for meaning (red for danger, green for success, gold for the star). The only other colours are in the app icons and the logo, the calendar colours in Din's quick-add demo, where they stand for the person's calendars, and the grainy banners on the Raag page, which take theirs from the album covers.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | The whole site: home, apps, each app's page, the guidelines (foundations, patterns, platforms and 142 components), download, contribute and privacy. Styles and scripts are inside the file |
| `guide/p/` | The live previews shown on each component page, one HTML file per component |
| `app-icons/` | App icons used across the site |
| `din/` | Din's own site, copied from `docs/` in Din's repository. The new site links to its guide and download pages. It describes the version people can download, so update it with a release |
| `raag/`, `apps/peti/`, `design/*.html` | Old addresses. Each now redirects to its section of the new site, so existing links keep working |
| `assets/din/` | Pictures on the Din page: screenshots of the app and phone-sized windows, with made-up events |
| `raag/images/` | Pictures on the Raag page: screenshots of the app, phone-sized windows, album covers (public-domain paintings) and the banner grain |
| `assets/video/`, `assets/audio/` | The Din film (1080p, and a sharper copy, `din-film-hq.mp4`, for wide screens), the Raag film (1080p, and a sharper copy, `raag-film-hq.mp4`, for wide screens) and the 1909 record that you can play on the Raag page. The recording and the art are in the public domain, and the laptop in the Raag film is a CC BY 4.0 model from Framework; the page lists every source |
| `design/files/` | Token files to download (`tokens.json`, GTK CSS, Slint) |
| `assets/fonts/` | Lexend and JetBrains Mono (SIL Open Font License). The site loads its fonts from here and makes no calls to other servers |
| `taara-brand/` | The brand kit: logos, icon rules and tokens |
| `404.html` | Sends unknown addresses to the site's own not-found page |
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

## Updating Raag's downloads

Change `RVER` and the file sizes in `RSYS` in `index.html`, then the version labels (search for the old number). The download list and the install commands take their file names from `RVER`. Publish the release first, because the links go straight to its files.

## Adding an app

Add the app to the `APPS` list in `index.html` (name, tagline, description, platforms and version), and put its icon in `app-icons/`. Planned apps show Linux · Planned, because Taara is Linux first.
