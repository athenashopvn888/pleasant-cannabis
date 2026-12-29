import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import {
  HIDDEN_SRL_BANNER_CONFIG,
  resolveSixRedLeafBannerConfig,
  SRL_STORE_IDS,
} from "../app/components/useSixRedLeafBannerConfig.ts";

const banner = fs.readFileSync("app/components/SixRedLeafTopBanner.tsx", "utf8");
const bannerCss = fs.readFileSync("app/components/SixRedLeafTopBanner.module.css", "utf8");
const bannerConfig = fs.readFileSync("app/components/useSixRedLeafBannerConfig.ts", "utf8");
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

test("SixRedLeaf banner stays hidden until the central switch explicitly enables it", () => {
  assert.match(banner, /if \(isTvBoardPath\(pathname\) \|\| !srl\.visible\) return null;/);
  assert.match(bannerConfig, /visible: false/);
  assert.match(bannerConfig, /record\.enabled !== true/);
  assert.equal(HIDDEN_SRL_BANNER_CONFIG.visible, false);
  assert.equal(resolveSixRedLeafBannerConfig(null).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ enabled: false }]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ enabled: "true" }]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ href: "https://sixredleaf.com/delivery" }]).visible, false);
  assert.equal(
    resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: "PC" }]).visible,
    false,
  );
  assert.equal(
    resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: ["PC"] }], SRL_STORE_IDS).visible,
    false,
  );
});

test("SixRedLeaf banner shows only after a successful explicit enable and keeps overrides", () => {
  const shown = resolveSixRedLeafBannerConfig(
    [
      {
        enabled: true,
        disabled_stores: [],
        href: "https://sixredleaf.com/custom",
        desktop_image: "https://cdn.example/desktop.webp",
        mobile_image: "https://cdn.example/mobile.webp",
      },
    ],
    SRL_STORE_IDS,
  );
  assert.equal(shown.visible, true);
  assert.equal(shown.href, "https://sixredleaf.com/custom");
  assert.equal(shown.desktopImage, "https://cdn.example/desktop.webp");
  assert.equal(shown.mobileImage, "https://cdn.example/mobile.webp");

  const fallback = resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: [] }]);
  assert.equal(fallback.visible, true);
  assert.equal(fallback.href, "https://sixredleaf.com/delivery");
  assert.equal(fallback.desktopImage, null);
  assert.equal(fallback.mobileImage, null);
});

test("SixRedLeaf banner keeps sponsored link, alt text, and intrinsic size", () => {
  assert.match(banner, /href=\{srl\.href\}/);
  assert.match(bannerConfig, /https:\/\/sixredleaf.com\/delivery/);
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
