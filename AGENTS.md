# Portafolio — memoria del proyecto

> Nota: la carpeta local sigue llamándose `css-grid` (el nombre original del
> proyecto de 2021 para aprender CSS GRID) y así aparece en las rutas y en el
> historial de git, pero el proyecto **es el portafolio personal** de Jorge
> Mantiñán. En GitHub el repositorio se renombró a `portafolio`.

Web portafolio personal de Jorge Mantiñán. Estática (HTML + CSS GRID + Sass + jQuery),
un solo `index.html`. Proyecto original de 2021 hecho a mano; desde el commit `d376721`
(05/10/2026) se mantiene y mejora con ayuda de IA.

## Cómo compilar (obligatorio tras tocar cualquier .scss)

```bash
npx sass sass/global.scss css/global.css
npx sass sass/styles.scss css/styles.css      # solo si cambia Bootstrap o .link-primary
```

- **Nunca** editar `css/*.css` a mano (excepto el parche puntual documentado en el commit).
- `css/styles.css` = Bootstrap 5.0.2 + `.link-primary`. `css/global.css` = TODOS los estilos propios.
- `index.html` solo carga esos dos CSS, en ese orden (`global.css` debe ir después).

## Paleta y aspecto (NO cambiar)

| Variable | Hex | Uso |
|---|---|---|
| `$background-color` / `$primary-color` | `#000000` | fondo body, popups, slider |
| `$secondary-color` | `#DB0700` (rojo acento) | bordes de botones/popups, hover, scrollbar |
| `$third-color` | `#968D8D` | enlaces redes y cookies |
| `$fourth-color` | `#C2B6B6` | borde píldoras `.course` |
| `$fifth-color` | `#FFF0F0` | borde hover `.but-info` |
| `$text` | `#FFF0F0` | texto |

Tipografía: Montserrat (Google Fonts, pesos 100;300;400;500;800). Radio de tarjetas
`1.5rem`, píldoras `2.5rem`, botones `0.25rem`. Botón estándar: clase `.but-info`
(`sass/global.scss`) — siempre `<button type="button" class="but-info">`, nunca `<a>`.
Transiciones lentas: `.7s` botones, `.5s` enlaces, `1.5s` cursos.

La paleta está **duplicada en los 7 archivos SCSS** (no hay `_variables.scss`): si cambias
un color, cámbialo en `global`, `header`, `main-content`, `footer`, `aboutme`,
`slider-project` y `styles`.

## Estructura HTML

- `.main-grid` → `header.header-container` (grid-area header, 100vh) → `.main-content`
  (grid-area main-content) → `footer` (grid-area footer). Los `<section>` van dentro de
  `.main-content`: `.projects`, `.courses` (+ `#contacto`).
- Nombres de clase planos, sin BEM: guiones `.project-content` salvo `.menu_links` y
  `.btn_menu` (guion bajo). IDs reservados a hooks de JS (`#img-slider`, `#aboutme`…).
- Patrón de popup (Sobre mí, slider, popup de cursos): overlay + `.active` toggling con
  jQuery en `js/*.js`; cierre con botón `.close`/`.close-project` estilo `.but-info`.
- El fondo de la tarjeta **Web Personal** rota solo cada 5 s: `js/project-bg.js` alterna las
  clases `.bg-0`…`.bg-4` (fotos de `img/webpersonal/`; en móvil, ≤1024 px, sólo las 4 de
  `img/webpersonal/mobile/`) y la clase `.wp-dim` atenúa el fondo a negro en el cambio.
  Las fotos se declaran en `sass/main-content.scss`, no en el JS.
- Al abrir el slider de **Web Personal** giran las mismas fotos: `js/slider-project.js`
  (`webPersonalImgs()`) rellena `project[0].img` al abrir el popup (5 fotos, o 4 en móvil) y
  `empezarRotacionSlider()` avanza una cada 5 s hasta que se cierra (flechas manuales
  reinician la cuenta). Aquí sí van las URLs en el JS.

## Arquitectura SCSS

`sass/global.scss` importa los parciales **antes** de declarar variables (por eso cada
parcial redeclara la paleta):

```scss
@import "../sass/header.scss";      // header, menú, hero
@import "../sass/main-content.scss"; // proyectos, cursos, contacto
@import "../sass/footer.scss";
@import "../sass/aboutme.scss";      // popup "Sobre mí"
@import "../sass/slider-project.scss";// slider de proyectos
@import "../sass/cookies.scss";      // aviso de cookies (cookies.html)
@import "../sass/popup-courses.scss";// popup de cursos
```

Breakpoints (siempre `max-width`): 1200 / 1024 / 768 (menú hamburguesa) / 600.

## Internacionalización ES/EN

La web tiene dos idiomas (solo ES y EN) con un botón `#lang-toggle` (clase `.but-info`)
dentro de `.menu_links` —en `cookies.html` va en `.cookies-head`— que enseña el idioma
al que se cambia («EN» estando en ES). Todo el mecanismo está en **`js/i18n.js`**
(vanilla, sin jQuery; también se carga en `cookies.html`):

- La elección se guarda en `localStorage` (`manti-lang`); sin nada guardado se respeta
  el idioma del navegador (`en-*` → EN, resto → ES). Expone `window.MantiI18n`
  (`current()`, `t()`, `setLang()`).
- Diccionario `DICT` con claves `{ es, en }`. En el HTML se etiqueta el texto:
  `data-i18n` (textContent), `data-i18n-html` (innerHTML, textos con `<br>` o
  `<strong>`), `data-i18n-aria` / `data-i18n-alt` (atributos) y `<html data-i18n-doc>`
  para el `<title>`.
- El contenido que genera JS lleva sus dos versiones en sus propios ficheros:
  `slider-project.js` (`titleEn` / `descriptionEn`) y `courses.js` (`coursesDataEn`).
  Ambos escuchan el evento nativo **`langchange`** y redibujan si su popup está abierto.
- El botón y el menú móvil llevan `z-index: 110` (los popups son `100`) para poder
  cambiar de idioma con un popup abierto.
- **Al añadir texto nuevo**: mete la clave en `DICT` y la etiqueta en el HTML, o añade
  el campo `…En` en los arrays de JS. Si se olvida, el texto se queda en español.

## Peligros conocidos (leer antes de tocar)

1. **`.projects`**: los fondos de las tarjetas van por clase (`.project-personal`,
   `.project-empresas`, …) y los datos del slider por `data-project` que apunta al
   array de `js/slider-project.js`. El `:nth-child` SOLO se usa para alternar la
   posición (impar = izquierda, par = derecha); no atar fondos ni datos a la
   posición DOM. El orden de los hijos importa para el zig-zag proyecto/círculo:
   `P,T | T,P | P,T | T,P …` (los círculos `.technologies` vuelven a acompañar a
   cada tarjeta; se ocultan con CSS en ≤1024 porque no hay hover y ahí se muestra
   la lista `ul.project-tech` de la propia tarjeta).
2. `.popup-about-me-overlay` (scss) ≠ `.popup-aboutme-overlay` (HTML): regla muerta,
   no "arreglar" renombrando sin revisar `.active`.
3. **Popups**: hay tres y todos usan el mismo patrón (clase `.active` con jQuery):
   "Sobre mí" (`js/aboutme.js`), slider de proyectos (`js/slider-project.js`) y
   **cursos** (`js/courses.js`: cada píldora `.course` tiene `data-course` que
   apunta a la clave de `coursesData` — añadir un curso nuevo = añadir entrada
   ahí + la píldora en `index.html`). El hover de 3 puntos de `.course` usa un
   `<h3>...</h3>` invisible (`color: rgba(255,255,255,0)` → `1` en `:hover`).
4. `libs/bootstrap-5.0.2/` es vendor copiado; no editar.
5. **Scroll horizontal a ~1200-1400px de ancho**: las tarjetas `.project` miden
   `60vw` con `margin-right: 50px` y desbordan ~8px el documento (también en la web
   publicada; es previo a los cambios de i18n). Si aparece en una verificación,
   comprobar antes si es esto y no un cambio nuevo.

## Verificación antes de cada commit

1. Recompilar Sass (comando de arriba) y comprobar que no hay errores.
2. Abrir `index.html` (o captura con Playwright) y revisar: colores, sin scroll
   horizontal, popups y slider funcionando.
3. `git status` limpio salvo lo intencional.

## Convenciones de commits

Mensajes en español, formato `tipo: descripción breve` (fix/chore/docs/feat), cuerpo
detallando qué y por qué. Cada fase de mejora = 1 commit.
