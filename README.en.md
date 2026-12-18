# Portafolio

> 🇬🇧 English · 🇪🇸 [Español](README.md)

> ⚠️ **Read-only automatic mirror**: this repo syncs every 30 minutes from [JorgeMantinan/portafolio](https://github.com/JorgeMantinan/portafolio), where the code lives. Do not open PRs here.

Personal portfolio website of **Jorge Mantiñán**, published on GitHub Pages
at <https://jorgemantinan.github.io/portafolio/>. A single static page
(HTML + CSS GRID + Sass + jQuery) that works as my presentation site —
who I am, projects, courses and contact.

> The project started in 2021 as an exercise to learn CSS GRID (hence the
> local folder and the git history keeping the name `css-grid`) and over
> time it became my portfolio. The repository is now called `portafolio`
> (formerly `css-grid`).

## Sections

- **Header** with a responsive menu (hamburger on mobile), social links and
  a back-to-top button.
- **About me**: popup with a short personal introduction.
- **Projects**: cards with technologies and their own background; clicking
  one opens a slider with the project views (images, arrows, "Ver web" link
  and collapsible description). Clicking outside the popup also closes it.
  Linked projects: personal web, company projects, MantiRenfe,
  MantiGestor, MantiTwitch and a bidding bot.
- **Courses**: themed blocks; each pill opens a popup with its details
  (includes training, languages and extra experience).
- **Contact** and **cookie notice** (`cookies.html`).

## Stack

- HTML5 + CSS GRID (main layout, no grid frameworks).
- Sass (sources in `sass/`, compiled into `css/`).
- Bootstrap 5.0.2 (utilities only, downloaded into `libs/`).
- JavaScript + jQuery (menu, popups, slider).
- Google Fonts (Montserrat) and FontAwesome (CDN).

## Structure

```
index.html              Página única
cookies.html            Aviso de cookies
css/                    CSS compilado (styles.css = Bootstrap, global.css = estilos propios)
sass/                   Fuentes Sass (global.scss importa header, main-content, footer,
                        aboutme, slider-project, cookies y popup-courses)
js/                     navbar.js, aboutme.js, slider-project.js, courses.js, go-top.js
img/                    Imágenes y capturas de los proyectos
libs/bootstrap-5.0.2/   Bootstrap descargado localmente
```

`index.html` only loads `css/styles.css` and `css/global.css`; everything
custom lives in `global.css` (never edited by hand: recompiled from Sass).

## Local development

Static site: open `index.html` in the browser (or serve the folder with
`npx serve .`).

After modifying any `.scss`:

```bash
npx sass sass/global.scss css/global.css
npx sass sass/styles.scss css/styles.css
```

## Publishing

- `master` = production (what is published). `develop` = working workshop.
- GitHub Pages deploys `master` → <https://jorgemantinan.github.io/portafolio/>.
- The mirror repo `jorgemantinan.github.io` publishes the site at the **root**
  → <https://jorgemantinan.github.io/> and syncs itself every 30 minutes
  from `master` (workflow `sync.yml`).

## Maintenance

Commits up to `f359da7` (August 2021) were made by hand; since then the
project is fixed and improved with AI help, and every change is documented
in its commit. The project memory for agents is in `AGENTS.md`.

## Original sources

- Youtube Channel - FalconMasters => https://www.youtube.com/playlist?list=PLhSj3UTs2_yWsFd43wpLog5HUFzDgIbWj
- Developer Mozilla => https://developer.mozilla.org/es/docs/Web/CSS/CSS_Grid_Layout
- Css Tricks => https://css-tricks.com/snippets/css/complete-guide-grid/
- Download Boostrap 5.0 => https://www.youtube.com/watch?v=rIEoF6B_GNY (part 3 for modify boostrap variables
- Responsive Menu => https://www.youtube.com/watch?v=vFgtwsZVybY&t=1627s

## Frequently asked questions (FAQ)

**Why can't I open a PR in this repo?**
Because it is a **read-only automatic mirror**: it syncs every 30 minutes
from `JorgeMantinan/portafolio` and any change made here would be
overwritten. Open the PR in the `portafolio` repo.

**Where is the code?**
In [JorgeMantinan/portafolio](https://github.com/JorgeMantinan/portafolio),
which is the canonical repository. This repo (`jorgemantinan.github.io`)
only publishes the site at the root of GitHub Pages.
