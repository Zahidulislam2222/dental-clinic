import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

// The address of a treatment or an article is written by hand in several places. A wrong one shows "not found" inside the site.
const read = (file) => readFileSync(file, 'utf8');
const all = (text, pattern) => [...text.matchAll(pattern)].map((match) => match[1]);
const routes = all(read('src/App.jsx'), /path="([^"]+)"/g);
const treatments = all(read('src/pages/ServiceDetailPage.jsx'), /\bslug: '([^']+)'/g);
const articles = all(read('src/pages/BlogPostPage.jsx'), /\bslug: '([^']+)'/g);
const known = (link) => routes.some((route) => (route.endsWith('/*') ? link.startsWith(route.slice(0, -2)) : route === link))
  || treatments.some((slug) => link === `/services/${slug}`) || articles.some((slug) => link === `/blog/${slug}`);

const files = readdirSync('src', { recursive: true, withFileTypes: true }).filter((entry) => /\.(jsx?|json)$/.test(entry.name))
  .map((entry) => [entry.name, read(`${entry.parentPath}/${entry.name}`)]);

test('every link inside the site leads to a page that exists', () => {
  const links = files.flatMap(([file, text]) => all(text, /\b(?:to|href|link|path)"?\s*[=:]\s*\{?['"`](\/[^'"`#?$]*)['"`#?]/g).map((link) => [link, file]));
  assert.ok(links.length > 60, `only ${links.length} links found`);
  for (const [link, file] of links) assert.ok(known(link), `${file}: ${link}`);
});
test('every link that a list builds from its entries leads to a page that exists', () => {
  const lists = files.filter(([, text]) => /`\/[\w-]+\/\$\{/.test(text));
  assert.ok(lists.length >= 2, `only ${lists.length} lists found`);
  for (const [file, text] of lists) {
    const slugs = all(text, /\bslug: '([^']+)'/g);
    assert.ok(slugs.length, `${file}: builds links, but its entries stand elsewhere`);
    for (const start of all(text, /`(\/[\w-]+\/)\$\{/g)) for (const slug of slugs) assert.ok(known(start + slug), `${file}: ${start}${slug}`);
  }
});
