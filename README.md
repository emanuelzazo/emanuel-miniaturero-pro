# Emanuel Villa — Portafolio de miniaturas para YouTube

Sitio personal enfocado en diseño de miniaturas (thumbnails) para YouTube, portadas verticales
para Shorts, identidad de canal y animación de logos.

Es una copia independiente del portafolio original (`emanuel-villa`), con el mismo stack
—React 19 + Vite + Tailwind v4 + Motion— y contenido propio.

## Secciones

| Sección | Qué hace |
| --- | --- |
| Hero | Nombre, claim y abanico con tres miniaturas reales |
| Marquee | Dos filas de miniaturas en movimiento con el scroll |
| Sobre mí | Texto con animación por carácter y miniaturas flotantes |
| Comparativa | Slider arrastrable *miniatura mala vs. miniatura pro* + simulación del feed de YouTube |
| Servicios | Seis servicios, del diseño de portada a la cartelería |
| Galería | Rejilla filtrable (Virales, Documental, Tech & IA, Verticales, Branding) con lightbox |
| Animaciones | Logos animados que se reproducen al pasar el cursor |
| Proceso | Cuatro pasos de trabajo + herramientas |
| Contacto | CTA a WhatsApp y enlaces a las carpetas de Drive |

## Ejecutar en local

**Requisitos:** Node.js

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/
npm run lint     # typecheck con tsc
```

## Editar el contenido

Todo el contenido vive en [`src/data/work.ts`](src/data/work.ts):

- `piezas` — cada imagen de la galería, con título, nicho, categoría y métrica.
- `comparativas` — los cuatro casos antes/después, sus cifras y los argumentos de diseño.
- `animaciones` — los vídeos de logo animado.
- `WHATSAPP`, `DRIVE_DISENO`, `DRIVE_ANIMACIONES` — enlaces de contacto y archivo.

> **Las métricas (CTR y vistas) son de ejemplo.** Sustitúyelas por los datos reales de cada
> canal antes de publicar el sitio.

Para añadir una miniatura: copia el `.webp` en `src/assets/images/thumbs/`, impórtalo arriba
en `work.ts` y añade una entrada al array `piezas`.

## Origen de los materiales

- Miniaturas: carpeta local `miniaturas`.
- Diseño y branding: [carpeta de Drive](https://drive.google.com/drive/folders/1R1WAlxKwqij_inNV5L0bmCc6HJxkmvR4).
- Animaciones de logo: [carpeta de Drive](https://drive.google.com/drive/folders/1n2su33wrpuGQl4uYsU7MC80Ys-6g_jPt).

Las imágenes se convirtieron a `.webp` y los vídeos se recomprimieron a H.264 sin audio para
que el sitio pese poco (~10 MB de assets en total). Las versiones "antes" de la comparativa se
generaron degradando la imagen original (recorte sin criterio, menos contraste, ruido y
compresión) para ilustrar el contraste; el rótulo amateur se dibuja con CSS encima.
