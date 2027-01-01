import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import CONTACT from '../../src/config/contact.js';

// The practice does not exist. A made-up number, mailbox or profile can belong to a stranger, and a real clinic or
// doctor beside sample reviews misleads. So the pages name only the sample doctor and link only to the places below.
const allowedHosts = new Set([
  'dental.zahidul-islam.com', 'clinic.example', 'maps.google.com',
  'app.leg.wa.gov', 'eur-lex.europa.eu', 'oag.ca.gov', 'www.ftc.gov', 'www.hhs.gov', 'www.w3.org', // sources on /trust
  'hl7.org', 'terminology.hl7.org', 'loinc.org', 'snomed.info', 'unitsofmeasure.org', // medical code lists
  'challenges.cloudflare.com', 'dash.cloudflare.com',
]);
const sampleDoctor = /^(?:Arman|Rafi|আরমান(?:ের)?|রফি(?:ই|র|কে)?)$/;
const phoneNumbers = [
  /(?<!\d)(?:\+?880[\s–—-]?|0)1[3-9](?:[\s–—-]?\d){8}(?!\d)/, // a mobile number in Bangladesh, however it is grouped
  /(?<![\d.])0\d(?:[\s–—-]?\d){7,9}(?![\d.])/, // a landline
  /\+\d(?:[\s().–—-]?\d){7,}/, // any number with a country code
];
const contactLink = /['"`](?:tel|sms|mailto|viber|whatsapp|skype|tg):/;
const mapSearch = /maps\.google\.com(?!\/\?q=\d+\.\d+,\d+\.\d+['"`])/; // a street point is fine, a search lists real clinics
const webAddress = /(?:https?:|['"`])\/\/([\w-]+(?:\.[\w-]+)*)/g;
const mailAddress = /[\w.+-]+@((?:[\w-]+\.)+(?!(?:png|jpe?g|webp|svg|gif)\b)[a-z]{2,})/gi;
const reservedDomain = /(?:^|\.)(?:example\.(?:com|org|net)|example|invalid|test)$/;
const doctorName = /(?:\bDr\.?|ডা\.|ডাঃ|ড\.)\s*([A-Z\u0980-\u09ff][\w\u0980-\u09ff]*)/g;

// Results of a practice that does not exist: "500+ patients", "15+ years", a counter "500+", "#1", "98% success".
const inventedResult = /\d[\d,]*\+\s*(?:[a-z]+\s+)?(?:patients|people|smiles|clients|surgeries|schools|interns|residents|cases|units|reviews|checkups|hours|years)\b|years of experience|\d[\d,]*\+\s*(?:রোগী|মানুষ|সার্জারি|স্কুল|ইন্টার্ন|বাসিন্দা|কেস|ইউনিট|সফল|ঘণ্টা|বছর)|বছরের অভিজ্ঞতা|#1 (?:in|dent)|most trusted|4\.9\s*\/\s*5|performed (?:hundreds|thousands)|(?:hundreds|thousands) of patients|['"`>]\s*\d[\d,]*\+\s*['"`<]|\d%\+? success|success rate of|\d%\+?\s*সাফল্যের হার|সাফল্যের হার[^।<'"]{0,20}\d/i;
// Titles and courses that only a real person can hold.
const realTitle = /\b(?:UCLA|OSSTEM|FCPS|MFDS|BCPS|AOCMF|AALZ|Ivoclar|Six Sigma|D-Prostho|BDS|MDS|DDS|DMD|MBBS|MSc|PhD|MPH|MRCS|FRCS|(?:Bachelor|Master) of)\b|সিক্স সিগমা|বিডিএস|এমডিএস|এমবিবিএস|এফসিপিএস|পিএইচডি|(?:ব্যাচেলর|মাস্টার) অব/i;

const files = [
  'index.html',
  ...['src', 'public'].flatMap((dir) => readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.(jsx?|json|css|html|txt)$/.test(entry.name))
    .map((entry) => `${entry.parentPath}/${entry.name}`)),
];
const latinDigits = (text) => text.replace(/[০-৯]/g, (digit) => String.fromCharCode(digit.charCodeAt(0) - 0x09e6 + 48));
const withoutDrawings = (text) => text.replace(/\bd="[^"]*"/g, ''); // the lines of an icon are full of digits
const refuse = (pattern, text, file) => { const hit = text.match(pattern)?.[0]; assert.ok(!hit, `${file}: ${hit}`); };
const holdsNumber = (text) => phoneNumbers.some((pattern) => pattern.test(latinDigits(text)));

test('the search finds a phone number in every usual form, and nothing else', () => {
  for (const text of ['+880 1712-345678', '8801712345678', '0171-2345678', '01712 345 678', '01712–345678', '+৮৮০ ১৭১২-৩৪৫৬৭৮', '02-55012345', '+1 514 555 0142']) assert.ok(holdsNumber(text), text);
  for (const text of [CONTACT.phone.en, CONTACT.phone.bn, '01XXX-XXXXXX', '2026-01-08', '0 20px 60px -15px', '৳6,000-৳10,000']) assert.ok(!holdsNumber(text), text);
});
test('the search knows results and titles in both languages, and leaves plain texts alone', () => {
  for (const text of ['500+ happy patients', '15+ years', '১৫+ বছর', '১২ বছরের অভিজ্ঞতা', '#1 in Dhaka', '98% success']) assert.match(latinDigits(text), inventedResult);
  for (const text of ['BDS, MDS', 'PhD', 'FCPS', 'বিডিএস', 'এফসিপিএস']) assert.match(text, realTitle);
  for (const text of ['Treatment takes 6 months to 2 years', 'for many years', '৬ মাস থেকে ২ বছর', '3-6 months']) assert.doesNotMatch(latinDigits(text), inventedResult);
});
test('no page claims results of a practice that does not exist', () => {
  for (const file of files) {
    const text = latinDigits(readFileSync(file, 'utf8'));
    refuse(inventedResult, text, file);
    refuse(realTitle, text, file);
  }
});
test('no page names, links to or gives a contact of a real person or business', () => {
  assert.ok(files.length > 60, `only ${files.length} files read`);
  for (const file of files) {
    const text = withoutDrawings(readFileSync(file, 'utf8'));
    assert.ok(!holdsNumber(text), `${file}: a phone number`);
    refuse(contactLink, text, file);
    refuse(mapSearch, text, file);
    for (const [address, host] of text.matchAll(webAddress)) assert.ok(allowedHosts.has(host), `${file}: ${address}`);
    for (const [address, domain] of text.matchAll(mailAddress)) assert.match(domain, reservedDomain, `${file}: ${address}`);
    for (const [name, doctor] of text.matchAll(doctorName)) assert.match(doctor, sampleDoctor, `${file}: ${name}`);
  }
});
