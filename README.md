# duhruh.me

Personal site for **David Rivera** (`@duhruh`), hosted on GitHub Pages at [https://duhruh.me](https://duhruh.me).

No build step — just static HTML, CSS, and vanilla JavaScript.

## What's Inside

- **Interactive pixel horizon (`scene.js`)** with time-of-day themes (`day` / `sunset` / `night`), a toggleable `AI BOT` mode, and a few hidden easter eggs.
- **Hash-routed frosted sheet views** in `index.html`:
  - `#home` — bio and project links
  - `#blog` — Markdown posts loaded dynamically from `posts/`
  - `#resume` — print-friendly resume (`@media print`)
  - `#pgp` — OpenPGP key vault (`me.pub`)
  - `#support` / `#kofi` — theme-native Ko-fi tip jar linking to [ko-fi.com/duhruh](https://ko-fi.com/duhruh)
- **TV Scale (`tv.html`)** — standalone 3D & 2D wall-mount TV visualizer.

## Local Preview

Serve the directory over HTTP so `fetch('./posts/index.json')` and `./me.pub` load cleanly:

```sh
python -m http.server 8000
# or
npx serve
```

## Adding a Blog Post

1. Add `posts/<slug>.md` (optional YAML frontmatter is stripped automatically).
2. Add an entry to `posts/index.json` with `slug`, `title`, `date`, `readTime`, `tags`, and `summary` (plus optional `sourceUrl` or `file`).

## Note on Repo Name

This repository stays named `duhruh.github.io` so the custom domain (`duhruh.me`) configured in `CNAME` automatically serves other GitHub Pages project repositories under `duhruh.me/<repo>/`.
