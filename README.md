# Λόγος Think Tank

Laboratorio de ideas digital: un espacio de meditación, análisis riguroso y pensamiento profundo. Combina el rigor intelectual con la soltura de una conversación abierta.

Sitio: [logos-thinktank.vercel.app](https://logos-thinktank.vercel.app)

## Secciones

| Sección | Ruta | Contenido |
|---|---|---|
| El Laboratorio | `/laboratorio` | Análisis formales y ensayos estructurados (tipografía serif). |
| La Bitácora | `/bitacora` | Meditaciones y notas personales (tipografía monoespaciada). |
| El Ágora | `/agora` | Diálogos, debates y charlas en video. |
| El Archivo | `/archivo` | Tabla con todos los documentos publicados. |
| Nuestra Red | `/voces` | Directorio de autores y colaboradores. |

## Tecnología

- [Next.js](https://nextjs.org) 16 (App Router), React 19 y TypeScript
- Tailwind CSS 4 con `@tailwindcss/typography`
- MDX con `next-mdx-remote` y `gray-matter`
- Comentarios con [Giscus](https://giscus.app) (GitHub Discussions)
- Despliegue en [Vercel](https://vercel.com)

## Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Otros comandos:

```bash
npm run build   # compilación de producción
npm run start   # servir la compilación
npm run lint    # revisión con ESLint
```

## Publicar un artículo

Los artículos son archivos `.mdx` en `content/`:

- `content/laboratorio/` para El Laboratorio
- `content/bitacora/` para La Bitácora

El nombre del archivo define la URL (`neofeudalismo.mdx` → `/bitacora/neofeudalismo`). Cada archivo empieza con este encabezado:

```mdx
---
title: "Título del artículo"
date: "11-09-2026"
author: "Nombre del autor"
excerpt: "Resumen breve que aparece en los listados y al compartir."
readingTime: "5 min"
---

Texto del artículo en Markdown...
```

La fecha va en formato `DD-MM-AAAA` (por ejemplo, `11-09-2026`). El sitio la muestra como "11 de sep de 2026" y ordena los artículos del más reciente al más antiguo.

## Estructura

```
app/          Páginas y rutas (layout, secciones, manifest)
components/   Header, Footer, comentarios y botones de compartir
content/      Artículos en MDX
lib/mdx.ts    Lectura y procesamiento de los artículos
public/       Logo e íconos
```
