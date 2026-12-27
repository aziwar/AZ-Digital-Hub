import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';

const appDir = new URL('../.next/server/app/', import.meta.url);
const contactDetails = readFileSync(new URL('../src/components/contactDetails.ts', import.meta.url), 'utf8');
const number = contactDetails.match(/WHATSAPP_NUMBER = ['"](\d+)['"]/)?.[1];
assert.ok(number, 'expected the shared WhatsApp number');

function whatsappHref(message) {
  return 'https://wa.me/' + number + '?text=' + encodeURIComponent(message);
}

test('no ordinary call or email links in built pages or site sources', () => {
  const targets = [
    [appDir, /\.html$/],
    [new URL('../src/', import.meta.url), /\.(?:[jt]sx?|html?)$/],
    [new URL('../lib/', import.meta.url), /\.[jt]sx?$/],
    [new URL('../messages/', import.meta.url), /\.json$/],
    [new URL('../public/', import.meta.url), /\.(?:html?|txt|xml|json|webmanifest)$/],
  ];
  const offenders = [];
  for (const [dir, extension] of targets) {
    for (const name of readdirSync(dir, { recursive: true }).filter((name) => extension.test(name))) {
      const file = new URL(name, dir);
      const scheme = readFileSync(file, 'utf8').match(/\b(?:tel|mailto):/i)?.[0];
      if (scheme) offenders.push(file.pathname + ': ' + scheme);
    }
  }
  assert.deepEqual(offenders, [], 'ordinary call or email contact links found');
});

// Run after `npm run build`: inspect the pages visitors receive in both locales.
test('all localized pages have prepared WhatsApp links and 44 px contact tap targets', () => {
  for (const locale of ['en', 'ar']) {
    const messages = JSON.parse(readFileSync(new URL(`../messages/${locale}.json`, import.meta.url), 'utf8'));
    const contactHref = whatsappHref(messages.Contact.whatsapp.linkText);
    const heroHref = whatsappHref(messages.Hero.cta.whatsapp.linkText);
    const articleDir = new URL(`${locale}/articles/`, appDir);
    const articles = readdirSync(articleDir).filter((name) => name.endsWith('.html'));
    assert.ok(articles.length > 0, `${locale}: expected prerendered articles`);

    for (const [page, path, expected, whatsappCount] of [
      ['home', new URL(`${locale}.html`, appDir), 9, 7],
      ['article index', new URL(`${locale}/articles.html`, appDir), 3, 2],
      ...articles.map((article) => [article, new URL(article, articleDir), 4, 3]),
    ]) {
      const html = readFileSync(path, 'utf8');
      const anchors = [...html.matchAll(/<a\b[^>]*>/g)]
        .map(([tag]) => tag)
        .filter((tag) => /wa\.me|linkedin\.com\/in/.test(tag));

      assert.equal(anchors.length, expected, `${locale} ${page}: contact anchor count changed`);
      for (const anchor of anchors) {
        assert.match(anchor, /\bclass="[^"]*\bmin-h-(?:11|\[44px\])(?=\s|")/, `${locale} ${page}: short contact tap target`);
      }

      const whatsappLinks = anchors
        .filter((tag) => tag.includes('wa.me/'))
        .map((tag) => tag.match(/\bhref="([^"]+)"/)?.[1]);
      assert.equal(whatsappLinks.length, whatsappCount, `${locale} ${page}: missing WhatsApp link`);
      assert.equal(whatsappLinks.filter((href) => href === contactHref).length,
        whatsappCount - (page === 'home' ? 1 : 0), `${locale} ${page}: wrong contact message`);
      if (page === 'home') {
        assert.equal(whatsappLinks.filter((href) => href === heroHref).length, 1, `${locale}: wrong hero message`);
      }

      const formatDetection = html.match(/<meta name="format-detection" content="([^"]+)"/)?.[1];
      assert.ok(formatDetection?.split(/,\s*/).includes('telephone=no'), `${locale} ${page}: phone auto-detection enabled`);

      const structuredData = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
        .map(([, data]) => JSON.parse(data));
      const contactField = JSON.stringify(structuredData).match(/"(?:email|telephone)"\s*:/i)?.[0];
      assert.equal(contactField, undefined, `${locale} ${page}: structured call or email contact`);

      const graph = structuredData.find((data) => Array.isArray(data['@graph']))?.['@graph'];
      assert.ok(graph, `${locale} ${page}: missing structured data graph`);
      for (const type of ['Person', 'ProfessionalService']) {
        const entity = graph.find((entry) => entry['@type'] === type);
        assert.ok(entity, `${locale} ${page}: missing ${type}`);
        assert.deepEqual(entity.contactPoint, { '@type': 'ContactPoint', url: contactHref },
          `${locale} ${page}: wrong structured WhatsApp contact`);
      }
    }
  }
});

test('crawler contact files each have one prepared WhatsApp link', () => {
  const messages = JSON.parse(readFileSync(new URL('../messages/en.json', import.meta.url), 'utf8'));
  const contactHref = whatsappHref(messages.Contact.whatsapp.linkText);

  for (const name of ['llms.txt', 'llms-full.txt']) {
    const contents = readFileSync(new URL(`../public/${name}`, import.meta.url), 'utf8');
    const links = contents.match(/https:\/\/wa\.me\/[^\s)]+/g);
    assert.deepEqual(links, [contactHref], `${name}: expected one prepared WhatsApp contact`);
  }
});
