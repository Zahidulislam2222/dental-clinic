# Defect log

Defects that reached a release or publication, the check that should have caught them, and the check added in response.

| Date | Defect | Missed check | Check added |
|---|---|---|---|
| 2026-09 | Original README claimed HIPAA compliance without verified clinical flows | Review of claims against the implementation | Research-based scope and a clinical release blocker list |
| 2026-09 | Clinical writers stored plaintext while migration 010 expected encrypted fields | Clean-install and upgrade database tests | Clinical endpoints disabled; database tests required before release |
| 2026-09 | Clinical helper functions did not check the caller or patient properly | Denial test matrix | Release guard on every endpoint, with a regression test |
| 2026-09 | Retired storage mock could have persisted personal input if reused | Data-flow and storage review | Storage regression checks; export routed to the disabled backend |
| 2026-09 | Dependencies had published security advisories | Lockfile audit on every release | Updated dependencies; `npm audit` required before release |
| 2026-09 | Smooth-scroll cleanup removed a different callback than it registered | Lifecycle review and repeated-navigation tests | Exact callback cleanup; browser navigation checks |
| 2026-09 | An nginx regex overrode the immutable cache policy for built assets | Public cache-header check | Regex removed; public checks assert immutable headers on real build assets |
| 2026-09 | Policy and BAA documents claimed backups, compliance and vendor agreements that did not exist | Whole-document consistency review | Policies rewritten as drafts; documentation review and link checks before publication |
| 2026-10-05 | `robots.txt` blocked LinkedIn link previews | Link-preview check before sharing the URL | LinkedInBot allowed; `tests/automated/robots.test.js` |
| 2026-10-05 | Page-level canonical tags pointed at a retired host; CORS fell back to it | Single-owner configuration audit and rendered-head check | `tests/automated/site-origin.test.js`; live canonical check on four routes |
| 2026-11-27 | Home page video cards requested YouTube thumbnails that the site's image policy blocks; six broken images on the live site since September | Browser route test only checked the first screen, so lazy-loaded images were never requested | Route test scrolls the full page before asserting no outside requests (`tests/browser/demo.spec.js`); live browser run after each release |
| 2026-12-31 | Public pages claimed rankings, patient numbers and ratings of a practice that does not exist | Read every page as a stranger before publishing | Claims removed; `tests/automated/contacts.test.js` refuses such results |
| 2027-01-01 | Sample contacts could reach somebody outside the project, and sample texts named outside people and institutions | Check of every name, number, link and title against an allow-list | Removed; `tests/automated/contacts.test.js` works with allow-lists, `scripts/security-check.mjs` with a private word list |
| 2027-01-01 | Letters of the headline were cut off, mostly in Bangla | Looking at both languages, not only English | Browser test compares the drawn letters with their frame in both languages |
| 2027-01-01 | Cards waiting to slide in made three pages wider than a phone | Measuring the width before scrolling, not after | Browser test at 390 px on 22 pages in both languages |
| 2027-01-01 | Five of the six treatment cards on the home page led to "Service Not Found" | Following every link inside the site | `tests/automated/links.test.js` compares all links with the existing pages |
| 2027-01-01 | New texts said that every treatment page shows steps, time and cost; only three of 14 do, and prices stand on another page | Comparing a sentence about the site with the pages it speaks of | Found by an independent review after publication; reworded in six places. No automatic check |
