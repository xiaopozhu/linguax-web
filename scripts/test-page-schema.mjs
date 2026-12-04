import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';
import {serializeJsonLd, buildPageSchema} from '../src/utils/pageSchema.mjs';
const facts = JSON.parse(await readFile(new URL('../data/public-product-facts.json', import.meta.url)));

test('JSON-LD cannot terminate its HTML script and preserves original text', () => {
  const value = {name: '</script><script>alert(1)</script><!-- & \u2028\u2029'};
  const serialized = serializeJsonLd(value);
  assert.equal(serialized.includes('<'), false);
  assert.deepEqual(JSON.parse(serialized), value);
});

test('tool pages have localized identities and connected breadcrumbs', () => {
  for (const locale of Object.values(facts.locales)) {
    const home = new URL(locale.path ? `/${locale.path}/` : '/', facts.urls.home).href;
    const url = new URL('tools/mouse-scroll-test', home).href;
    const schema = buildPageSchema({facts, url, home, language: locale.language, name: 'Scroll test', description: 'Compare browser wheel events', homeName: 'Home'});
    const graph = schema['@graph'];
    const page = graph.find(node => node['@type'] === 'WebPage');
    assert.equal(page.url, url);
    assert.equal(page.inLanguage, locale.language);
    assert.equal(page.description, 'Compare browser wheel events');
    assert.equal(page.dateModified, undefined, 'facts verification is not a page modification date');
    const crumbs = graph.find(node => node['@id'] === page.breadcrumb['@id']);
    assert.deepEqual(crumbs.itemListElement.map(item => item.item), [home, url]);
    const website = graph.find(node => node['@id'] === page.isPartOf['@id']);
    assert.equal(website.url, facts.urls.home);
    assert.equal(graph.find(node => node['@id'] === website.publisher['@id']).name, facts.publisher.name);
    assert.equal(graph.some(node => node['@type'] === 'SoftwareApplication'), false);
  }
});
