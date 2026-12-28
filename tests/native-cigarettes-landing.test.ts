import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path: string) => readFileSync(path, "utf8");

test("native cigarettes landing keeps URL, title, h1 source, and canonical", () => {
  const page = read("app/native-cigarettes-mount-pleasant/page.tsx");
  const authority = read("app/lib/authorityPages.ts");
  assert.match(page, /canonical: "https:\/\/www\.pleasantcannabis\.ca\/native-cigarettes-mount-pleasant"/);
  assert.match(page, /title: \{ absolute: "Native Cigarettes Mount Pleasant & Eglinton \| Pleasant Cannabis" \}/);
  assert.match(authority, /title: "Native Cigarettes Near Mount Pleasant & Eglinton"/);
  assert.match(page, /getResolvedItems/);
  assert.match(page, /NativeCigaretteLiveShelf/);
});

test("native cigarettes landing adds live shelf, packs copy, FAQs, and schema", () => {
  const shelf = read("app/components/NativeCigaretteLiveShelf.tsx");
  const landing = read("app/components/AuthorityLanding.tsx");
  const authority = read("app/lib/authorityPages.ts");
  assert.match(shelf, /Packs &amp; Cartons Only/);
  assert.match(shelf, /\/items\/cigarettes/);
  assert.match(shelf, /\/item\/\$\{item\.slug\}/);
  assert.match(shelf, /758 Mt Pleasant Rd, Toronto, ON M4S 2N6/);
  assert.match(shelf, /tel:\$\{STORE_NAP\.phoneIntl\}/);
  assert.doesNotMatch(shelf, /loose|single cigarette|Midtown|Yonge-Eglinton/i);
  assert.match(landing, /BreadcrumbList/);
  assert.match(landing, /Native Cigarettes Mount Pleasant/);
  assert.match(authority, /packs and cartons only/);
  assert.match(authority, /open 24 hours daily/);
});

test("sitemap, homepage, and footer keep additive cigarette landing links", () => {
  const sitemap = read("app/sitemap.ts");
  const home = read("app/HomePage.tsx");
  const footer = read("app/components/Footer.tsx");
  assert.match(sitemap, /\/native-cigarettes-mount-pleasant/);
  assert.match(sitemap, /priority: 0\.9/);
  assert.match(home, /\/native-cigarettes-mount-pleasant/);
  assert.match(footer, /href="\/native-cigarettes-mount-pleasant"/);
  assert.match(footer, /href="\/info\/native-cigarettes-mount-pleasant"/);
});

test("item pages resolve live menu slugs used by the cigarette landing cards", () => {
  const itemPage = read("app/item/[slug]/page.tsx");
  assert.match(itemPage, /getResolvedItems/);
  assert.match(itemPage, /findLiveItem/);
});

