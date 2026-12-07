import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { SEO_LANDING_PAGES, getSeoLandingPage } from './seoLandingPages';

describe('SEO landing pages', () => {
  it('has 12 pages with unique slugs, titles and descriptions', () => {
    expect(SEO_LANDING_PAGES).toHaveLength(12);
    for (const key of ['slug', 'title', 'description'] as const) {
      expect(new Set(SEO_LANDING_PAGES.map((p) => p[key])).size).toBe(12);
    }
  });
  it('every page has FAQs, keywords and valid internal links', () => {
    for (const p of SEO_LANDING_PAGES) {
      expect(p.faqs.length).toBeGreaterThan(0);
      expect(p.keywords.length).toBeGreaterThan(0);
      for (const r of p.related) expect(getSeoLandingPage(r)).toBeDefined();
    }
  });
  it('never states prices or delivery times', () => {
    const text = JSON.stringify(SEO_LANDING_PAGES);
    expect(text).not.toMatch(/[£$€]\s?\d|\d+\s?(days?|weeks?|hours?)\b/i);
  });
  it('every page is in the sitemap', () => {
    const sitemap = readFileSync('public/sitemap.xml', 'utf8');
    for (const p of SEO_LANDING_PAGES) expect(sitemap).toContain(`/services/${p.slug}<`);
  });
});
