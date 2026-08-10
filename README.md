# ☕ Starmugs

Álbum de figuritas — pero de **tazas de colección de Starbucks** del mundo.

PWA instalable con:

- 🗺️ **Mapa mundial** interactivo (pan / zoom / pinch) con un punto por cada ciudad que tiene taza de colección. Dorado = la tenés, contorno = te falta.
- 📖 **Vista álbum** agrupada por continente → país, con barras de progreso y switch "la tengo / no la tengo".
- 🔐 Login con email y contraseña (Supabase Auth). El campo usuario acepta un alias sin `@` (p. ej. `Vero`) y lo resuelve a `<alias>@starmugs.app`.
- ☁️ Colección sincronizada en **Supabase** (tabla `user_mugs`, protegida con RLS).
- 📲 Instalable como app (manifest + service worker, funciona offline una vez cargada).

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

Variables opcionales (si no, usa las constantes embebidas en `src/lib/supabase.ts`):

```
VITE_SUPABASE_URL=...
VITE_SUPABASE_KEY=...   # clave publishable (segura en el cliente)
```

## Base de datos

- `public.mugs`: catálogo de 170 tazas (id, ciudad, país, continente, lat/lng). Lectura pública.
- `public.user_mugs`: qué taza tiene cada usuario. RLS: cada usuario solo ve y edita lo suyo.
