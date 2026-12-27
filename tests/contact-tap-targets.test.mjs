import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';

// Run after `npm run build`: inspect the pages visitors receive in both locales.
test('contact links on home and article pages have 44 px tap targets', () => {
  for (const locale of ['en', 'ar']) {
    const articleDir = new URL(`../.next/server/app/${locale}/articles/`, import.meta.url);
    const article = readdirSync(articleDir).find((name) => name.endsWith('.html'));
    assert.ok(article, `${locale}: expected a prerendered article`);

    for (const [page, path, expected] of [
      ['home', new URL(`../.next/server/app/${locale}.html`, import.meta.url), 11],
      ['article', new URL(article, articleDir), 5],
    ]) {
      const html = readFileSync(path, 'utf8');
      const anchors = [...html.matchAll(/<a\b[^>]*>/g)]
        .map(([tag]) => tag)
        .filter((tag) => /mailto:|wa\.me|linkedin\.com\/in/.test(tag));

      assert.equal(anchors.length, expected, `${locale} ${page}: contact anchor count changed`);
      for (const anchor of anchors) {
        assert.match(anchor, /\bclass="[^"]*\bmin-h-(?:11|\[44px\])(?=\s|\")/, `${locale} ${page}: short contact tap target`);
      }
    }
  }
});
