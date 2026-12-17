import fs from "fs";
import path from "path";
import matter from "gray-matter";

const contentDirectory = path.join(process.cwd(), "content");

export interface PostMetadata {
  slug: string;
  title: string;
  date: string;
  author?: string;
  excerpt?: string;
  readingTime?: string;
  /** Etiqueta en El Archivo; si falta, se muestra "Artículo". */
  format?: string;
}

/**
 * Interpreta una fecha en formato DD-MM-AAAA (formato oficial del sitio).
 * También acepta AAAA-MM-DD por compatibilidad.
 */
function parseDate(dateString: string): { day: number; month: number; year: number } | null {
  if (!dateString) return null;
  const parts = dateString.trim().split(/[-/]/).map((p) => parseInt(p, 10));
  if (parts.length !== 3 || parts.some(isNaN)) return null;
  const [a, b, c] = parts;
  return a > 31
    ? { year: a, month: b, day: c }  // AAAA-MM-DD
    : { day: a, month: b, year: c }; // DD-MM-AAAA
}

/** Fecha legible en español, p. ej. "20 de ago de 2026". */
export function formatDate(dateString: string) {
  const d = parseDate(dateString);
  if (!d) return dateString || '';
  const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  return `${String(d.day).padStart(2, '0')} de ${months[d.month - 1]} de ${d.year}`;
}

/** Fecha en formato ISO (AAAA-MM-DD), necesaria para metadatos como OpenGraph. */
export function toISODate(dateString: string) {
  const d = parseDate(dateString);
  if (!d) return undefined;
  return `${d.year}-${String(d.month).padStart(2, '0')}-${String(d.day).padStart(2, '0')}`;
}

function dateValue(dateString: string) {
  const d = parseDate(dateString);
  return d ? Date.UTC(d.year, d.month - 1, d.day) : 0;
}

export function getPostBySlug(slug: string, folder: string) {
  const realSlug = slug.replace(/\.mdx$/, "");
  const fullPath = path.join(contentDirectory, folder, `${realSlug}.mdx`);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return { 
    slug: realSlug, 
    meta: data as Omit<PostMetadata, "slug">, 
    content 
  };
}

export function getAllPosts(folder: string): PostMetadata[] {
  const folderPath = path.join(contentDirectory, folder);
  if (!fs.existsSync(folderPath)) {
    return [];
  }
  
  const files = fs.readdirSync(folderPath);
  const posts = files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const fullPath = path.join(folderPath, file);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data } = matter(fileContents);
      return {
        slug: file.replace(/\.mdx$/, ""),
        title: data.title,
        date: data.date,
        author: data.author,
        excerpt: data.excerpt,
        readingTime: data.readingTime,
        format: data.format,
      };
    })
    .sort((a, b) => dateValue(b.date) - dateValue(a.date));

  return posts;
}
