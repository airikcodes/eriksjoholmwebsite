import 'server-only';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import remarkHtml from 'remark-html';

const NOTES_DIR = path.join(process.cwd(), 'content/notes');

export interface Note {
  slug:        string;
  title:       string;
  date:        string;    // ISO date string YYYY-MM-DD
  excerpt?:    string;
  coverImage?: string;
  /** Rendered HTML — only populated by getNote(), not getNotes() */
  contentHtml?: string;
}

const LOCALE_SUFFIX = /\.(de|es|sv|fi|it|fr|pt)\.md$/;

/** English originals are NAME.md; translations are NAME.<locale>.md */
function isBase(filename: string): boolean {
  return filename.endsWith('.md') && !LOCALE_SUFFIX.test(filename);
}

function slugFromFilename(filename: string): string {
  return filename.replace(LOCALE_SUFFIX, '').replace(/\.md$/, '');
}

/** Pick the translated file for a locale if one exists, else the English original */
function resolveFile(baseFilename: string, locale: string): string {
  if (locale && locale !== 'en') {
    const translated = baseFilename.replace(/\.md$/, `.${locale}.md`);
    if (fs.existsSync(path.join(NOTES_DIR, translated))) return translated;
  }
  return baseFilename;
}

function parseDate(raw: unknown): string {
  if (typeof raw === 'string') return raw;
  if (raw instanceof Date) return raw.toISOString().slice(0, 10);
  return '';
}

/** Read all notes and return sorted newest-first (no body content) */
export async function getNotes(locale: string = 'en'): Promise<Note[]> {
  if (!fs.existsSync(NOTES_DIR)) return [];

  const filenames = fs
    .readdirSync(NOTES_DIR)
    .filter(isBase)
    .sort()
    .reverse(); // reverse so newest slug (date-prefixed) comes first

  return filenames.map((baseFilename) => {
    const raw = fs.readFileSync(path.join(NOTES_DIR, resolveFile(baseFilename, locale)), 'utf-8');
    const { data } = matter(raw);
    const baseData = matter(fs.readFileSync(path.join(NOTES_DIR, baseFilename), 'utf-8')).data;
    return {
      slug:        baseData.slug ?? slugFromFilename(baseFilename),
      title:       data.title ?? 'Untitled',
      date:        parseDate(data.date),
      excerpt:     data.excerpt ?? undefined,
      coverImage:  data.coverImage ?? undefined,
    };
  });
}

/** Return all note slugs (for static param generation) */
export async function getNoteSlugs(): Promise<string[]> {
  const notes = await getNotes();
  return notes.map((n) => n.slug);
}

/** Read a single note with rendered HTML body */
export async function getNote(slug: string, locale: string = 'en'): Promise<Note | null> {
  if (!fs.existsSync(NOTES_DIR)) return null;

  const filenames = fs.readdirSync(NOTES_DIR).filter(isBase);

  // Match by frontmatter slug OR filename (always on the English original)
  for (const baseFilename of filenames) {
    const baseData = matter(fs.readFileSync(path.join(NOTES_DIR, baseFilename), 'utf-8')).data;
    const noteSlug = baseData.slug ?? slugFromFilename(baseFilename);

    if (noteSlug !== slug) continue;

    const raw = fs.readFileSync(path.join(NOTES_DIR, resolveFile(baseFilename, locale)), 'utf-8');
    const { data, content } = matter(raw);

    const processed = await remark().use(remarkHtml).process(content);
    return {
      slug,
      title:       data.title ?? 'Untitled',
      date:        parseDate(data.date),
      excerpt:     data.excerpt ?? undefined,
      coverImage:  data.coverImage ?? undefined,
      contentHtml: processed.toString(),
    };
  }

  return null;
}

export function formatNoteDate(iso: string, locale: string): string {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString(locale, {
    year:  'numeric',
    month: 'long',
    day:   'numeric',
  });
}
