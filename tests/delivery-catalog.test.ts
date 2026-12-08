import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  getDeliveryCatalog,
  resetDeliveryCatalogCache,
  resolveDeliveryCatalog,
  toDeliveryMenu,
  type DeliveryMenu,
} from "../app/lib/deliveryCatalog.ts";

const STORE = "PC";
const IMPORTED_AT = "2026-11-25T00:00:13.239Z";

function product(id: string, extra: Record<string, unknown> = {}) {
  return {
    publicProductId: id,
    name: `Strain ${id}`,
    tier: "Exotics",
    category: "Indica",
    strain: "Indica",
    thc: "20%",
    effects: [] as string[],
    description: null,
    images: [] as string[],
    priceOptions: [{ key: "weight_28g", label: "28g", price: 100 }],
    ...extra,
  };
}

function catalog(count: number, extra: Record<string, unknown> = {}) {
  return {
    ok: true,
    storeId: STORE,
    versionId: "fl-20261125000032-203af103",
    importedAt: IMPORTED_AT,
    products: Array.from({ length: count }, (_, index) => product(`p${index + 1}`)),
    ...extra,
  };
}

function snapshot(): DeliveryMenu {
  return toDeliveryMenu({
    importedAt: "2026-07-28T06:16:25.622Z",
    products: [product("shipped-only", { name: "SHIPPED STRAIN" })],
  });
}

function mockFetch(body: unknown, status = 200) {
  return async () => new Response(typeof body === "string" ? body : JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

test("a 49-product same-store catalog is the live menu", () => {
  const shipped = snapshot();
  const decided = resolveDeliveryCatalog({ status: 200, data: catalog(49), saved: null, snapshot: shipped });
  assert.equal(decided.live, true);
  assert.equal(decided.menu.products.length, 49);
  assert.equal(decided.menu.importedAt, IMPORTED_AT);
  assert.equal(decided.menu.products[0]?.publicProductId, "p1");
  assert.equal(decided.menu.products.some((item) => item.publicProductId === "shipped-only"), false);
});

test("a failed fetch keeps the last good menu, and a cold failure serves the shipped snapshot", async () => {
  resetDeliveryCatalogCache();
  const shipped = snapshot();
  const original = globalThis.fetch;
  try {
    globalThis.fetch = mockFetch(catalog(49)) as typeof fetch;
    const live = await getDeliveryCatalog(shipped);
    assert.equal(live.products.length, 49);
    assert.equal(live.products[0]?.publicProductId, "p1");

    globalThis.fetch = (async () => { throw new Error("network"); }) as typeof fetch;
    const kept = await getDeliveryCatalog(shipped);
    assert.equal(kept.products.length, 49);
    assert.equal(kept.products[0]?.publicProductId, "p1");
    assert.equal(kept.importedAt, IMPORTED_AT);

    resetDeliveryCatalogCache();
    const cold = await getDeliveryCatalog(shipped);
    assert.equal(cold.products.length, 1);
    assert.equal(cold.products[0]?.publicProductId, "shipped-only");
    assert.equal(cold.importedAt, shipped.importedAt);
  } finally {
    globalThis.fetch = original;
    resetDeliveryCatalogCache();
  }
});

test("an unusable payload does not replace the last good menu", async () => {
  resetDeliveryCatalogCache();
  const shipped = snapshot();
  const original = globalThis.fetch;
  try {
    globalThis.fetch = mockFetch(catalog(49)) as typeof fetch;
    await getDeliveryCatalog(shipped);

    globalThis.fetch = mockFetch(catalog(4, { storeId: "OTHER" })) as typeof fetch;
    const wrongStore = await getDeliveryCatalog(shipped);
    assert.equal(wrongStore.products.length, 49);
    assert.equal(wrongStore.products.some((item) => item.publicProductId === "p1"), true);

    globalThis.fetch = mockFetch("{not json", 200) as typeof fetch;
    const broken = await getDeliveryCatalog(shipped);
    assert.equal(broken.products.length, 49);

    globalThis.fetch = mockFetch(catalog(0), 200) as typeof fetch;
    const empty = await getDeliveryCatalog(shipped);
    assert.equal(empty.products.length, 49);

    globalThis.fetch = mockFetch({ ok: false, storeId: STORE, products: [product("nope")] }, 200) as typeof fetch;
    const rejected = await getDeliveryCatalog(shipped);
    assert.equal(rejected.products.length, 49);
  } finally {
    globalThis.fetch = original;
    resetDeliveryCatalogCache();
  }
});

test("rows without a price are dropped, and the shipped snapshot stays the cold fallback", () => {
  const priced = validCount([product("ok"), { publicProductId: "x", name: "No price", tier: "Budget" }]);
  assert.deepEqual(priced, ["ok"]);
  const shippedFile = JSON.parse(readFileSync(new URL("../app/delivery/delivery-menu.json", import.meta.url), "utf8"));
  const shipped = toDeliveryMenu(shippedFile);
  assert.equal(shippedFile.storeId, STORE);
  assert.equal(shipped.products.length, shippedFile.products.length);
  assert.equal(shipped.products.length, 63);
  const source = readFileSync(new URL("../app/delivery/DeliveryContent.tsx", import.meta.url), "utf8");
  const loader = readFileSync(new URL("../app/lib/deliveryCatalog.ts", import.meta.url), "utf8");
  assert.doesNotMatch(source, /length >= 50/);
  assert.doesNotMatch(loader, /MIN_PRODUCTS|length >= 50/);
  assert.match(loader, /__pcDeliveryLastGood/);
  assert.match(loader, /store=PC/);
  assert.match(readFileSync(new URL("../app/delivery/page.tsx", import.meta.url), "utf8"), /numberOfItems: menu\.products\.length/);
});

function validCount(raw: unknown[]) {
  const menu = toDeliveryMenu({ products: raw });
  return menu.products.map((item) => item.publicProductId);
}
