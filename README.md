# ☕ Starmugs

Álbum de figuritas — pero de **tazas de colección de Starbucks** del mundo.

PWA instalable con:

- 🗺️ **Mapa mundial** interactivo (pan / zoom / pinch) con un punto por lugar.
  Dorado = lo tenés completo, semidorado = a medias, contorno = te falta.
- 📖 **Vista álbum** por continente → país → lugar → tazas, con barras de progreso.
- 🎯 **Filtro por colección** (21 colecciones) que afecta al mapa y al álbum a la vez.
- 🔐 Login con email y contraseña (Supabase Auth). El campo usuario acepta un
  alias sin `@` (p. ej. `Vero`) y lo resuelve a `<alias>@starmugs.app`.
- ☁️ Colección sincronizada en **Supabase** (`user_pieces`, protegida con RLS).
- 📲 Instalable como app; el catálogo va en el bundle, así que funciona offline.

## El catálogo

**2.026 tazas en 21 colecciones, repartidas en 663 lugares de 70 países.**

Cada taza es una pieza `(colección, lugar)`. Esto es lo que hace que los datos
sean fieles: el tamaño **no** es un atributo del lugar, sino de la colección, y
cada colección cubre un conjunto distinto de lugares. Por eso existe la taza
grande de Hamburgo pero no una mini de Hamburgo — la mini de esa zona es la
taza de país (Alemania) de otra colección.

| Colección | Tamaño | Época | Piezas |
|---|---|---|---|
| Been There | 14 oz | 2018→ | 421 |
| Been There Ornament | 2 oz | 2018→ | 52 |
| You Are Here | 14 oz | 2013-2018 | 109 |
| You Are Here Mini | 3 oz | 2013-2018 | 9 |
| YAH Ornament | 2 oz | 2014-2018 | 41 |
| Icon | 16 oz | 2008-2013 | 423 |
| Icon Mini | 3 oz | 2008-2013 | 176 |
| Relief | 16 oz | 2010→ | 149 |
| Japan Country | 12 oz | regional | 57 |
| City Parks | 16 oz | 2007 | 12 |
| Architecture (+Mini) | 16 / 3 oz | 2006-2008 | 64 + 9 |
| City Scenes (+Mini) | 16 / 3 oz | 2003-2006 | 26 + 7 |
| Skyline (+Mini, +Giant) | 16 / 3 / 20 oz | 2002-2004 | 55 + 7 + 34 |
| Serie 99 | 16 oz | 1999 | 31 |
| States of Bean | 16 oz | 1997 | 16 |
| Collector Series (+Mini) | 16 / 3 oz | 1994-2002 | 303 + 25 |

Fuentes y método: ver [`research/README.md`](research/README.md). El catálogo se
genera a partir de dos scrapes públicos (FredOrange 1994-2018 y
starbucks-mugs.com 2018-2026), se normaliza y se geocodifica offline con
`geonamescache`. Cada colección cuadra exactamente con el total de su fuente.

## Stack

- Vite + React + TypeScript
- `d3-geo` + `world-atlas` (mapa 100 % SVG, sin tiles externos)
- `@supabase/supabase-js` (auth + datos)
- `vite-plugin-pwa` (Workbox)
- Deploy en Vercel

## Desarrollo

```bash
npm install
npm run dev
```

Variables opcionales (si no, usa las constantes de `src/lib/supabase.ts`):

```
VITE_SUPABASE_URL=...
VITE_SUPABASE_KEY=...   # clave publishable (segura en el cliente)
```

## Base de datos

- `public.user_pieces`: qué piezas tiene cada usuario (`user_id`, `piece_id`).
  RLS: cada usuario solo ve y edita lo suyo. El catálogo vive en el bundle.
