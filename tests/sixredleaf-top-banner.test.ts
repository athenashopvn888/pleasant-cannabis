import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

const banner = fs.readFileSync("app/components/SixRedLeafTopBanner.tsx", "utf8");
const bannerCss = fs.readFileSync("app/components/SixRedLeafTopBanner.module.css", "utf8");
const navbar = fs.readFileSync("app/components/Navbar.tsx", "utf8");
const layout = fs.readFileSync("app/layout.tsx", "utf8");
const tvPage = fs.readFileSync("app/tv/page.tsx", "utf8");
const tv2Page = fs.readFileSync("app/tv2/page.tsx", "utf8");
const sitemap = fs.readFileSync("app/sitemap.ts", "utf8");

test("SixRedLeaf banner is a client component that hides on TV boards", () => {
  assert.match(banner, /^"use client";/);
  assert.match(banner, /usePathname/);
  assert.match(banner, /pathname === "\/tv"/);
  assert.match(banner, /pathname === "\/tv2"/);
  assert.match(banner, /pathname\.startsWith\("\/tv\/"\)/);
  assert.match(banner, /pathname\.startsWith\("\/tv2\/"\)/);
  assert.match(banner, /return null/);
});

test("SixRedLeaf banner sits after the store navbar, not in the root layout chrome", () => {
  assert.match(navbar, /<SixRedLeafTopBanner \/>/);
  assert.ok(navbar.indexOf('id="main-nav"') < navbar.indexOf("<SixRedLeafTopBanner />"));
  assert.doesNotMatch(layout, /SixRedLeafTopBanner/);
  assert.doesNotMatch(tvPage, /SixRedLeafTopBanner/);
  assert.doesNotMatch(tv2Page, /SixRedLeafTopBanner/);
});

test("SixRedLeaf banner keeps sponsored link, alt text, and intrinsic size", () => {
  assert.match(banner, /href="https:\/\/sixredleaf.com\/delivery"/);
  assert.match(banner, /target="_blank"/);
  assert.match(banner, /rel="sponsored noopener noreferrer"/);
  assert.match(banner, /aria-label="SixRedLeaf Smoke Shop - Native Smoke Delivery \(Sponsored\)"/);
  assert.match(banner, /alt="Native cigarette carton delivery Toronto - Six Red Leaf \(Sponsored\)"/);
  assert.match(banner, /width=\{1440\}/);
  assert.match(banner, /height=\{480\}/);
  assert.match(banner, /width=\{800\}/);
  assert.match(banner, /height=\{800\}/);
  assert.match(bannerCss, /max-width:\s*1200px/);
  assert.match(bannerCss, /border-radius:\s*12px/);
  assert.match(bannerCss, /overflow:\s*hidden/);
  assert.match(bannerCss, /@media \(min-width:\s*768px\)/);
  assert.match(bannerCss, /\.frame \.desktop\s*\{\s*display:\s*none/);
  assert.match(bannerCss, /\.frame \.mobile\s*\{\s*display:\s*block/);
});

test("existing sitemap routes stay additive", () => {
  assert.match(sitemap, /weed-resources/);
  assert.doesNotMatch(sitemap, /sixredleaf/i);
});
