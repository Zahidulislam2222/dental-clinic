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

test('every link inside the site leads to a page that exists', () => {
  const links = readdirSync('src', { recursive: true, withFileTypes: true }).filter((entry) => /\.(jsx?|json)$/.test(entry.name))
    .flatMap((entry) => all(read(`${entry.parentPath}/${entry.name}`), /\b(?:to|href|link|path)"?\s*[=:]\s*\{?['"`](\/[^'"`#?$]*)['"`#?]/g).map((link) => [link, entry.name]));
  assert.ok(links.length > 60, `only ${links.length} links found`);
  for (const [link, file] of links) assert.ok(known(link), `${file}: ${link}`);
});
