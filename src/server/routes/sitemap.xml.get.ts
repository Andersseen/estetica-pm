import { defineEventHandler, setResponseHeader } from 'h3';
import { absoluteUrl, PAGE_SEO } from '../../app/data/seo';

/** Prerendered into a static file at build time (see `vite.config.ts`). */
export default defineEventHandler((event) => {
  setResponseHeader(event, 'content-type', 'application/xml; charset=utf-8');
  const urls = Object.keys(PAGE_SEO).map((path) => `  <url><loc>${absoluteUrl(path)}</loc></url>`);
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
});
