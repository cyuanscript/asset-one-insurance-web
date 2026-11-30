import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n/content';
import { CATEGORIES, type Category } from './categories';

export type Article = CollectionEntry<'news'> & { urlSlug: string };

/**
 * Published articles in one language: grouped by category (in CATEGORIES
 * order), then in reading order within each (`order` 1 first).
 */
export async function getArticles(locale: Locale): Promise<Article[]> {
  const entries = await getCollection('news', (e) => e.slug.startsWith(`${locale}/`) && !e.data.draft);
  return entries
    .map((e) => ({ ...e, urlSlug: e.slug.slice(locale.length + 1) }))
    .sort(
      (a, b) =>
        CATEGORIES.indexOf(a.data.category) - CATEGORIES.indexOf(b.data.category) || a.data.order - b.data.order,
    );
}

/** Categories that have at least one published article, in CATEGORIES order. */
export function usedCategories(articles: Article[]): Category[] {
  return CATEGORIES.filter((c) => articles.some((a) => a.data.category === c));
}

/** One article by its URL slug, or undefined if it's missing or a draft. */
export async function getArticle(locale: Locale, urlSlug: string): Promise<Article | undefined> {
  return (await getArticles(locale)).find((a) => a.urlSlug === urlSlug);
}
