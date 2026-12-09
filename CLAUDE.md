# jhonmurcia.com — sitio personal de Jhon Murcia

## Qué es
Sitio y blog personal de Jhon Murcia: especialista en pauta digital en Meta Ads, fundador de Uconex (https://uconex.co) y creador del canal de YouTube @soyjhonmurcia. Aquí va la marca personal: opinión, IA aplicada desde su experiencia, entrevistas e historias. Los temas comerciales de pauta van a uconex.co, no aquí (un tema, una URL).

## Stack y despliegue
- Astro 4 + Tailwind, plantilla EV0.
- Cloudflare Pages, proyecto `blog2`, conectado a `jhon1025/blog2`. Cada cambio en `main` se publica solo en https://www.jhonmurcia.com; cada rama tiene su vista previa en `*.blog2-5hn.pages.dev`.
- DNS del dominio en Cloudflare; el dominio está registrado en Namecheap.

## Comandos
- `npm ci` — instalar dependencias
- `npm run dev` — servidor local
- `npm run build` — compilar (correrlo antes de cada pull request)

## Blog
- Artículos en `src/content/blog/<slug>.md`. Campos: `title`, `description` (140–160 caracteres), `pubDate`, `updatedDate` (opcional), `heroImage` (ruta en `public/`), `categories`, `tags`.
- El schema BlogPosting y BreadcrumbList se genera solo en `src/layouts/BlogPost.astro`.
- Al publicar un artículo, agrégalo a `public/llms.txt`.

## Reglas
- `site` en `astro.config.mjs` debe ser `https://www.jhonmurcia.com`: de ahí salen el sitemap y el robots.txt.
- No borres el schema Person de `src/layouts/Base.astro`, el canonical, las etiquetas Open Graph, `public/llms.txt` ni las metas de verificación.
- Las páginas de tags y categorías llevan `noindex` y están fuera del sitemap.
- `/landig/` es una copia de `/about/`: lleva `noindex`.
- Nada se une a `main` sin la aprobación de Jhon: siempre rama + pull request + vista previa.
- Textos en español. Cifras y estudios citados llevan enlace a su fuente.
