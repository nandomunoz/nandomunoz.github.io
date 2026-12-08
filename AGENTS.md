# AGENTS.md

Guía para cualquier agente (o persona) que trabaje en este repositorio. Las reglas de la sección «Reglas» son obligatorias; el resto es el mapa para no perder tiempo.

## Qué es esto

Dos sitios conviven en el repo, del mismo dueño (Nando Muñoz):

| Sitio | Dónde | Cómo se genera | Estado |
|---|---|---|---|
| **El portafolio actual** (Cassette, Disquetes, VHS y Digital) | raíz: `index.html`, `es/`, `en/`, `projects/`, `proyectos/`, `eastereggs/`, `assets/` | `node build.mjs` desde `data/*.json` y `src/` | Publicado en GitHub Pages (`main`) |
| **El sitio nuevo** nandomunoz.com | `astro/` | Astro 7 + LUZ, estático, en es, en y ar | En la rama `feature/astro` |

El plan del sitio nuevo y su historia están en `.claude/plan/plan-soynando-astro.md` (solo en la máquina del dueño: `.claude/` no está en el repo). La maqueta (`maqueta/`) que le sirvió de prototipo ya no existe en esta rama; sigue en la rama `proto/home`.

## Mapa

```
build.mjs  src/  data/  tools/   el Cassette: el build, la voz (src/speech.mjs), los datos y las herramientas
assets/                          estilos, audio de la cinta (assets/audio/<idioma>/), tarjetas sociales (assets/og/)
.githooks/pre-commit             falla si páginas o audios no están al día (git config core.hooksPath .githooks)
astro/src/content/               datos del sitio nuevo: site.json, projects.json, categories.json, tags.json, posts/<slug>/{index,en,ar}.md
astro/src/{pages,components,layouts,i18n,lib,scripts,styles}/
astro/tools/                     comprobadores, auditoría, redirecciones, tarjetas, capturas de proyectos
astro/tools/eastereggs.mjs         copia eastereggs/ y assets/ a dist/ (con robots noindex/noai y el logo de cada versión apuntando a la home de Astro, `/` o `/en/`) tras el build: el código de barras del footer de Astro lleva a esas versiones
astro/DESIGN.md                  el sistema de diseño (tokens, puntos, modos de color)
astro/tools/kanji-cells.py       el generador de los kanjis en puntos (escribe astro/src/scripts/kanji-cells.js)
.claude/agents/                  (solo en local) agentes de revisión: accesibilidad, SEO, legal, rendimiento, tono, etc.
.claude/plan/                    (solo en local) planes e informes de auditoría
```

Las versiones alternativas del Cassette (`eastereggs/`: cassette, disquetes, vhs, digital) se publican **con el sitio nuevo**, tal cual, desde `astro/tools/eastereggs.mjs`; son juegos, no contenido: `noindex, nofollow, noai` en la copia, `Disallow: /eastereggs/` en el `robots.txt` y fuera del sitemap (`npm run seo` lo comprueba). El footer de Astro tiene un código de barras (Code 128, `astro/src/lib/barcode.js`) que entra en la cadena disquetes → VHS → digital → cassette, cada una con su propio código de barras al siguiente; el del cassette, el último, devuelve a la portada de Astro (`/` o `/en/`), cosa que `build.mjs` hace solo en la copia de `eastereggs/cassette/` (la portada de la raíz sigue yendo a disquetes). Los workflows de Astro también se disparan si cambian `eastereggs/` o `assets/`.

Hay datos que existen dos veces, uno por sitio (por ejemplo los enlaces sociales en `data/site.json` y en `astro/src/content/site.json`, o los proyectos en `data/projects.json` y `astro/src/content/projects.json`). Si cambias uno, cambia el otro.

## Comandos

**Astro** (desde `astro/`, Node 22.23.4 o más (lo exige Astro 7.4.13)):

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor en `http://127.0.0.1:4321/`; queda en segundo plano (`astro dev stop` lo para) |
| `npm run build` | `astro check`, build a `dist/` y Content-Security-Policy por página |
| `npm test` | Pruebas `node:test` |
| `npm run check:links` | Enlaces, imágenes y anclas internas de `dist/` |
| `npm run budgets` | Peso por página frente al presupuesto |
| `npm run audit` | Chromium sobre `dist/`: axe (WCAG 2.2 AA), reflow, sin JS, cookies, foco, colores forzados, CLS (`CHROMIUM=/ruta/al/navegador`; `-- --quick` es una pasada corta) |
| `npm run seo`, `npm run redirects`, `npm run check:placeholders` | SEO, redirecciones y datos pendientes |

**Cassette** (desde la raíz): `node build.mjs` (páginas y audios que falten), `node build.mjs --check` (no cambia nada; falla si algo no está al día), `node build.mjs --no-audio --say` (muestra lo que dirá la voz).

Antes de dar por buena una tarea sobre el sitio nuevo: `npm run build`, `npm test` y, si tocaste maquetación o scripts, `npm run audit -- --quick`. Para un cambio visual, mira la página en un navegador (hay Chromium y `playwright-core` en `astro/node_modules`): que compile no demuestra que se vea bien.

## Reglas

### La voz del Cassette: revisa los audios al cambiar textos

Cuando cambies la descripción de un proyecto (`data/projects.json`), la bio u otros textos que lee la cinta (`data/site.json`: `bio`, `kicker`, `deck`, `socials`) o las etiquetas de la carátula (`data/archivo.json` → `cassette`):

1. Ejecuta `node build.mjs`. Solo regenera los audios cuyo texto cambió (cada clip se llama por el hash de lo que dice) y borra los que ya no usa nada. No regeneres audios a mano ni subas `VERSION` en `src/speech.mjs` salvo que cambie cómo suena la voz.
2. Comprueba con `node build.mjs --check`.
3. Si el texto trae palabras que la voz puede leer mal (inglés en `es`, nombres españoles en `en`, siglas), revisa lo que dirá con `node build.mjs --no-audio --say` y añade la pronunciación en `data/pronounce.json` antes de generar.
4. Commitea juntos los textos, las páginas y los cambios en `assets/audio/` (altas y bajas).

Si dice que la voz no está instalada: `tools/voice-setup.sh`.

### Imágenes: siempre `<picture>`

Toda imagen de contenido va dentro de un `<picture>`, aunque hoy solo haya un formato; el `<img>` de dentro es el respaldo y lleva `alt`, `width`, `height` y `loading`. Vale para el HTML a mano, para `build.mjs` y para Astro. ```html
<picture>
  <source srcset="foto.avif" type="image/avif">
  <source srcset="foto.webp" type="image/webp">
  <img src="foto.jpg" alt="…" width="1200" height="630" loading="lazy">
</picture>
```

Quedan fuera favicons, `og:image` y los `<img>` que solo sirven para leer píxeles en un canvas.

### Proyectos y kanjis

Al añadir un proyecto o cambiar un repo, revisa `data/kanjis-repos.json` (un kanji por repo, con su `url`) y mantén `count` al día.

## Cómo trabajar

- **Commits:** solo cuando te lo pidan; la excepción es `feature/astro`, donde se commitea por hito. Nunca hagas push sin que te lo pidan. Mensajes en inglés, claros sobre qué cambia y por qué.
- **Posts en cola:** un post con `date` futura se mergea a `main` sin salir: el build lo deja fuera de páginas, listas, feed, sitemap y búsqueda hasta ese día (`astro/src/lib/publish.js`; `astro dev` sí lo muestra). `astro-deploy.yml` corre cada día a las 05:00 UTC y reconstruye solo si algún post tiene la fecha de hoy. Para probarlo: `PUBLISH_DATE=2026-12-21 npm run build`. Cada post en cola va 15 días después del anterior, salvo que el dueño diga otra cosa.
- **Todo lo que está en `.claude/` se queda en local: nunca se commitea, ni se sube con push, ni se copia a un servicio externo.** Vale para agentes, planes, informes y ajustes; las herramientas que el sitio necesita van en `astro/tools/` o `tools/`, nunca ahí. Lo que un agente deje por escrito (un informe, un plan) va a `.claude/plan/` y no se añade a git. Si una tarea parece pedir lo contrario, pregunta antes.
- **Revisa antes de borrar o sobrescribir.** Y no commitees cambios que no hayas revisado (por ejemplo, el trabajo de otro agente a medias).
- **No inventes contenido.** Los textos de proyectos salen de los README de repos reales de `github.com/nandomunoz`; los hechos, fechas y enlaces se comprueban.
- **Voz del sitio:** primera persona, llana, cálida y directa, con tuteo. En español, comillas «» y ortografía RAE; en inglés, británico.
- **Tres idiomas** en el sitio nuevo (es, en, ar con escritura de derecha a izquierda): cualquier cambio de interfaz debe funcionar en los tres, con propiedades lógicas de CSS.
- **Accesibilidad:** WCAG 2.2 AA es el listón (`npm run audit` lo comprueba); nada que dependa solo del color, del ratón o de JavaScript para lo esencial.
- **Temporales** (capturas, scripts de prueba): fuera del repo.
