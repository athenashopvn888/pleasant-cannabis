/**
 * Pleasant Cannabis delivery catalog (store id PC, the id this page already requests).
 * A non-empty, well-formed, same-store priced payload is the menu. Version ids and
 * import timestamps are not store signals. A 50-product floor rejected the live menu.
 * A failed fetch or an unusable payload keeps the last good menu in this process,
 * then the shipped snapshot the caller passes in.
 */

export const DELIVERY_CATALOG_STORE_ID = "PC";
export const DELIVERY_CATALOG_URL = "https://milestone-1-demo.vercel.app/api/catalog?store=PC";

export type DeliveryPriceOption = { key: string; label: string; price: number };
export type DeliveryOffer = {
  kind: "prime_time" | "multi_ounce";
  quantity?: number;
  price?: number;
  bonus?: string;
  perUnitPrice?: number;
  totalPrice?: number;
};
export type DeliveryMenuProduct = {
  publicProductId: string;
  name: string;
  tier: string;
  category: string;
  strain: string;
  thc: string;
  effects: string[];
  description: string | null;
  images: string[];
  priceOptions: DeliveryPriceOption[];
  offers?: DeliveryOffer[];
};
export type DeliveryMenu = { products: DeliveryMenuProduct[]; importedAt: string };

const memory = globalThis as typeof globalThis & { __pcDeliveryLastGood?: DeliveryMenu };

export function resetDeliveryCatalogCache(): void {
  memory.__pcDeliveryLastGood = undefined;
}

export function readDeliveryCatalogCache(): DeliveryMenu | null {
  const saved = memory.__pcDeliveryLastGood;
  return saved && saved.products.length > 0 ? saved : null;
}

export function rememberDeliveryCatalog(menu: DeliveryMenu): void {
  if (menu.products.length > 0) memory.__pcDeliveryLastGood = menu;
}

export function validDeliveryProducts(raw: unknown): DeliveryMenuProduct[] {
  if (!Array.isArray(raw)) return [];
  const products: DeliveryMenuProduct[] = [];
  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const product = entry as DeliveryMenuProduct;
    if (typeof product.publicProductId !== "string" || product.publicProductId.length === 0) continue;
    if (typeof product.name !== "string" || product.name.trim().length === 0) continue;
    if (typeof product.tier !== "string" || product.tier.length === 0) continue;
    if (!Array.isArray(product.priceOptions) || product.priceOptions.length === 0) continue;
    const priceOptions = product.priceOptions.filter((option) => option && typeof option.price === "number" && Number.isFinite(option.price));
    if (priceOptions.length === 0) continue;
    products.push({
      ...product,
      name: product.name.trim(),
      category: typeof product.category === "string" ? product.category : "",
      strain: typeof product.strain === "string" ? product.strain : "",
      thc: typeof product.thc === "string" ? product.thc : "",
      effects: Array.isArray(product.effects) ? product.effects.filter((effect) => typeof effect === "string") : [],
      description: typeof product.description === "string" ? product.description : null,
      images: Array.isArray(product.images) ? product.images.filter((src) => typeof src === "string") : [],
      priceOptions,
    });
  }
  return products;
}

export function toDeliveryMenu(snapshot: { importedAt?: unknown; products?: unknown }): DeliveryMenu {
  return {
    products: validDeliveryProducts(snapshot.products),
    importedAt: typeof snapshot.importedAt === "string" ? snapshot.importedAt : "",
  };
}

export function resolveDeliveryCatalog(input: {
  status: number;
  data: Record<string, unknown> | null;
  saved: DeliveryMenu | null;
  snapshot: DeliveryMenu;
}): { menu: DeliveryMenu; live: boolean } {
  const saved = input.saved && input.saved.products.length > 0 ? input.saved : null;
  const fallback = () => ({ menu: saved ?? input.snapshot, live: false });
  const data = input.data;
  if (!data || typeof data !== "object" || Array.isArray(data)) return fallback();
  if (data.code === "STORE_NOT_FOUND" || input.status < 200 || input.status >= 300 || data.ok === false) return fallback();
  if (data.storeId !== DELIVERY_CATALOG_STORE_ID) return fallback();
  const products = validDeliveryProducts(data.products);
  if (products.length === 0) return fallback();
  return { menu: { products, importedAt: String(data.importedAt || "") }, live: true };
}

/** Server and client. Never throws. `previous` is the menu already on screen. */
export async function getDeliveryCatalog(
  snapshot: DeliveryMenu,
  fetchImpl: typeof fetch = fetch,
  previous: DeliveryMenu | null = null,
): Promise<DeliveryMenu> {
  const saved = readDeliveryCatalogCache() ?? (previous && previous.products.length > 0 ? previous : null);
  try {
    const response = await fetchImpl(DELIVERY_CATALOG_URL, { signal: AbortSignal.timeout(15000) });
    const text = await response.text();
    let data: Record<string, unknown> | null = null;
    try { data = JSON.parse(text) as Record<string, unknown>; } catch { data = null; }
    const decided = resolveDeliveryCatalog({ status: response.status, data, saved, snapshot });
    if (decided.live) rememberDeliveryCatalog(decided.menu);
    else console.warn(saved ? "[delivery] catalog payload was not used; serving the last good menu" : "[delivery] catalog payload was not used; serving the shipped menu");
    return decided.menu;
  } catch {
    console.warn(saved ? "[delivery] catalog fetch failed; serving the last good menu" : "[delivery] catalog fetch failed; serving the shipped menu");
    return saved ?? snapshot;
  }
}

/** Next.js fetch cache for server pages. The client calls `fetch` directly. */
export function deliveryCatalogRequest(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  return fetch(input, { ...init, next: { revalidate: 300 } } as RequestInit);
}
