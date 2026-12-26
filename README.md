<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="taara-brand/logos/taara-lockup-on-dark.svg">
    <img src="taara-brand/logos/taara-lockup.svg" height="72" alt="Taara">
  </picture>
</p>

# Taara website

The website of Taara, a family of small, open source apps that each do one job well. Linux comes first.

**[taara-apps.github.io](https://taara-apps.github.io/)**

## The apps

| | App | What it does | Get it |
| --- | --- | --- | --- |
| <img src="app-icons/raag.png" width="40" alt=""> | [Raag](https://taara-apps.github.io/#/raag) | Play your music | [Download](https://github.com/taara-apps/raag/releases/latest) · [Code](https://github.com/taara-apps/raag) |
| <img src="app-icons/din.png" width="40" alt=""> | [Din](https://taara-apps.github.io/#/din) | Plan your days | [Download](https://github.com/taara-apps/din/releases/latest) · [Code](https://github.com/taara-apps/din) |
| <img src="app-icons/peti.png" width="40" alt=""> | [Peti](https://taara-apps.github.io/#/peti) | Small tools in your browser | [Open](https://taara-apps.github.io/peti/) · [Code](https://github.com/taara-apps/peti) |

[Yaad](https://github.com/taara-apps/yaad) (photos) is in alpha. Panna (notes and sketches) and Lekha (money) are planned.

Something wrong in an app? Please open an issue in that app's repository. Issues here are for the website.

## See it on your computer

The site is plain HTML, CSS and JavaScript, with nothing to build:

```sh
git clone --depth 1 https://github.com/taara-apps/taara-apps.github.io.git
cd taara-apps.github.io
python3 -m http.server 8000
```

Then open http://localhost:8000. The films and pictures make it a download of a few hundred MB.

A push to `main` goes live by itself, a minute or two later, through GitHub Pages.

## What's where

| Path | What it is |
| --- | --- |
| `index.html` | The whole site in one file, with its styles and scripts: home, apps, a page for each app, guidelines, download, contribute and privacy. Pages have addresses like `#/raag` |
| `din/` | Din's download page and user guide |
| `guide/p/` | The live example on each component's page in the guidelines, one file per component |
| `assets/` | Fonts, films, screenshots, and the 1909 record that plays on Raag's page |
| `raag/images/` | Pictures on Raag's page |
| `app-icons/` | The apps' icons |
| `design/files/` | Design tokens to download: JSON, GTK CSS and Slint |
| `taara-brand/` | Logos, icon rules and tokens |
| `raag/*.html`, `apps/peti/`, `design/*.html` | Old addresses, which lead to the new ones |
| `404.html` | Sends unknown addresses to the site's not-found page |

## When an app has a new version

Publish the release first: the site links straight to its files.

**Raag**, in `index.html`:

1. Change `RVER`, and the file sizes in `RSYS` below it.
2. Search for the old version number, and change it in the `APPS` list and the page's text.

**Din**, in `index.html` and `din/`:

1. Change `DVER` in `index.html`, and the file sizes below it.
2. Change the version in the `APPS` list and the page's text.
3. In `din/download.html`, change the file names, and add what's new to the release notes.
4. Update `din/guide.html` if the app works differently now. Din's own repository has these pages too, in `docs/`, with the same text in a different style, so change both.

**A new app** goes in the `APPS` list, with its icon in `app-icons/`.

## Keep to these

- **No calls to other servers.** Fonts, films and pictures come from this repository.
- **Relative links,** so the site also works under another address.
- **Colours from the Taara palette,** the CSS variables at the top of `index.html`. Colour has a meaning (red for danger, green for success, gold for the star); the rest is ink.
- **Works for everyone:** light and dark style, reduced motion, a keyboard, a screen reader and a phone.
- **Plain words,** and nothing about a version people can't download yet.

## Credits

The fonts are Lexend and JetBrains Mono (SIL Open Font License). The recording and the art on Raag's page are in the public domain, and the laptop in its film is a model by Framework (CC BY 4.0). Raag's page lists every source.

Taara is free, and [Ko-fi](https://ko-fi.com/taaraapps) helps to keep it going.
