# Pendientes por reemplazar · Propuesta DC.Lab

Todo dato provisional vive en `src/i18n/datos.ts` con valor `null`. En la página se ve con
**recuadro punteado**, la banda superior de cada maqueta los cuenta y los lista, y nunca se
publican en los datos estructurados para Google. Al llenarlo, cambia en los 3 temas y los 3 idiomas.

## Datos de la empresa (`src/i18n/datos.ts → DATOS`)

| Pendiente | Marcador en la página | Clave |
|---|---|---|
| Correo de contacto | `[TU CORREO]` / `[YOUR EMAIL]` / `[VOTRE E-MAIL]` | `correo` |
| Teléfono con lada internacional | `[TELÉFONO]` / `[PHONE]` | `telefono` |
| Ciudad y país | `[CIUDAD, PAÍS]` / `[CITY, COUNTRY]` | `ciudad` |
| Regiones donde trabajan | `[REGIONES]` / `[REGIONS]` | `regiones` |
| Enlace para agendar llamada | `[ENLACE DE AGENDA]` (sin él, los botones llevan a #contacto) | `agenda` |
| LinkedIn de la empresa | `[LINKEDIN]` | `linkedin` |
| Dominio final | (canonical, sitemap, JSON-LD) | `dominio` |
| Proyectos entregados | `[N]` (tema Laboratorio) | `proyectos` |
| Países con clientes | `[N]` (tema Laboratorio) | `paises` |
| Moneda de precios | `[MONEDA]` | `moneda` |

Servicios (8) e industrias (20) **no se capturan**: se cuentan de `contenido.ts`.

## Precios (`src/i18n/datos.ts → PRECIOS`)

Planes `presencia`, `crecimiento`, `plataforma` y extras `videos`, `avatares`, `redes`, `foto`,
`app`, `chatbot`, `pauta`: cada uno con `inicial` y `mensual`. Mientras falte alguno, el cotizador
muestra «por cotizar»; cuando están todos y hay moneda, suma solo.

## Contenido

| Pendiente | Dónde |
|---|---|
| Logotipo oficial en SVG (hoy se reconstruye con texto) | `src/componentes/Logo.astro` |
| Imagen Open Graph definitiva (hoy generada con la marca) | `public/og/{es,en,fr}.png` |
| 3 casos de éxito: cliente, reto, resultado y métrica | Laboratorio · `contenido.ts → CASOS` |
| Testimonio con nombre, cargo y empresa | Laboratorio |
| 3 videos de muestra hechos con IA (con subtítulos) | Estudio · `contenido.ts → MUESTRAS_VIDEO` |
| Revisión nativa del francés | `contenido.ts`, `ui.ts` |
| Destino del formulario (correo, CRM o Salesforce) | Laboratorio · formulario de contacto |
