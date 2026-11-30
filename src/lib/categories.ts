/**
 * Insights article categories, in the order they're listed (filter row on
 * /insights/ and the sort order of the article list). Labels live in
 * src/i18n/news.ts → categories. To add one: add its key here and a label in
 * both languages there. A category only gets a filter button and a page
 * (/insights/category/<key>/) once it has at least one published article.
 *
 * Kept free of imports so src/content/config.ts can use it.
 */
export const CATEGORIES = ['us-tax-basics', 'life-insurance', 'health-insurance', 'annuities'] as const;

export type Category = (typeof CATEGORIES)[number];
