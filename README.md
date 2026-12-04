# Propuesta de sitio web · DC.Lab

Tres maquetas del sitio de DC.Lab (una página) en **español, inglés y francés**, cada una con modo **claro, oscuro y alto contraste**.

| Tema | Qué es |
|---|---|
| **1 · Original** | Fiel al documento de requerimientos (`Página web.pdf`): mismas secciones, textos, colores y jerarquía. |
| **2 · Laboratorio** | Expansión técnica: cifras, diagrama de automatización, servicios con detalle, filtro de industrias, entregables, casos, FAQ y formulario. |
| **3 · Estudio** | Expansión editorial y comercial: planes web para clientes, contenido con IA (videos, presentadores, foto, redes, asistente, app, pauta) y cotizador. |

Rutas: `/` (portada de la propuesta) y `/{original|laboratorio|estudio}/{es|en|fr}/`.

## Stack

- **Astro 7** con salida estática: HTML prerenderado, casi sin JavaScript (≈4 KB, sin frameworks de interfaz).
- **CSS propio en capas**, sin Tailwind:
  `src/estilos/marca.css` (único archivo con hexadecimales) → `semantico.css` (variables `--color-*` por modo, derivadas con `color-mix`) → `base.css` → estilos acotados de cada tema.
- **Sora** alojada en el mismo dominio (`@fontsource-variable/sora`) con fuente de respaldo ajustada para evitar saltos de diseño.
- Node **22.23.5** fijado en `.tool-versions` (asdf). Astro 7 requiere ≥ 22.23.4.

## Comandos

```bash
npm install
npm run dev       # http://localhost:4321/propuesta-dclab/
npm run build     # genera dist/
npm run check     # tipos de Astro y TypeScript
```

## Fuente única de contenido

| Archivo | Contiene |
|---|---|
| `src/i18n/datos.ts` | Correo, teléfono, ciudad, regiones, agenda, LinkedIn, dominio, cifras, moneda y **precios**. `null` = pendiente. |
| `src/i18n/contenido.ts` | Pilares, servicios, industrias, pasos, flujo, casos, FAQ, planes, extras y muestras de video (ES/EN/FR). |
| `src/i18n/ui.ts` | Textos cortos de interfaz y SEO por idioma. |
| `src/i18n/jsonld.ts` | Datos estructurados (schema.org) generados de las fuentes anteriores. |

Un dato pendiente se ve con recuadro punteado, se cuenta en la banda superior de la propuesta y **se omite del JSON-LD**. Lista completa en [PLACEHOLDERS.md](PLACEHOLDERS.md).

## SEO y accesibilidad incluidos

- Una URL por idioma con `hreflang` + `x-default`, `canonical`, `lang` correcto y título/descripción traducidos.
- JSON-LD: `ProfessionalService` con catálogo de servicios, `WebSite`, `WebPage`, `FAQPage` (Laboratorio) y `OfferCatalog` de planes (Estudio).
- Open Graph y Twitter Cards por idioma (`public/og/*.png`), sitemap, `robots.txt`, favicon SVG adaptable, manifest.
- WCAG 2.2 AA: contraste verificado en los 3 modos (abrir cualquier página con `?verificar=1`), foco visible, navegación con teclado, enlace para saltar al contenido, áreas táctiles de 44 px, formulario con errores ligados a cada campo, `prefers-reduced-motion`, `prefers-contrast` y pausa en la cinta animada.
- Animaciones de aparición con CSS puro (`animation-timeline: view()`): si el navegador no las soporta, el contenido se ve igual.

## Propuesta vs. sitio final

La propuesta se publica con `noindex` y `robots.txt` cerrado. Para el sitio final:

1. Dejar un solo tema y mover la ruta a `src/pages/[idioma]/index.astro` (quitar `BandaPropuesta`).
2. Llenar `src/i18n/datos.ts`.
3. Compilar con el dominio real e indexación activada:

```bash
SITIO=https://dominio-final.com BASE=/ INDEXAR=1 npm run build
```

4. Dar de alta el dominio en Google Search Console y enviar `sitemap-index.xml`.

`?modo=claro|oscuro|contraste` abre cualquier página en un modo concreto (útil para compartir).
