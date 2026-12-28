import Link from "next/link";
import SafeImage from "./SafeImage";
import { getItemPriceDisplay } from "../lib/itemPricing";
import type { ItemProduct } from "../lib/products";
import { STORE_NAP } from "../lib/storeNap";
import styles from "./AuthorityLanding.module.css";

export default function NativeCigaretteLiveShelf({ items }: { items: ItemProduct[] }) {
  return (
    <>
      <section className={styles.packsNote} aria-labelledby="packs-cartons-heading">
        <h2 id="packs-cartons-heading">Packs &amp; Cartons Only</h2>
        <p>
          Pleasant Cannabis sells cigarette packs and cartons only. Adults 19+ need valid photo ID.
          Live stock and pricing update from the store menu for the Mount Pleasant Rd &amp; Eglinton Ave E counter.
        </p>
      </section>
      <section className={styles.liveShelf} aria-labelledby="live-cigarette-grid-heading">
        <h2 id="live-cigarette-grid-heading">Live cigarette packs and cartons</h2>
        <p>
          These cards come from the current Pleasant Cannabis cigarette menu at {STORE_NAP.streetAddress}.
          Open a card for the listed name and price, or browse the full category if the live feed is empty.
        </p>
        {items.length > 0 ? (
          <div className={styles.liveGrid}>
            {items.map((item) => {
              const itemPrice = getItemPriceDisplay(item.price, item.sku);
              return (
                <Link key={item.sku || item.slug} href={`/item/${item.slug}`} className={styles.liveCard}>
                  <span className={styles.liveCardMedia}>
                    {item.image ? (
                      <SafeImage src={item.image} alt={item.name} loading="lazy" />
                    ) : (
                      <span aria-hidden="true">{item.name.slice(0, 1)}</span>
                    )}
                  </span>
                  <span>
                    <strong>{item.name}</strong>
                    {itemPrice.display ? <small>{itemPrice.display}</small> : null}
                  </span>
                </Link>
              );
            })}
          </div>
        ) : (
          <p>
            The live cigarette menu is empty right now.{" "}
            <Link href="/items/cigarettes" className={styles.liveFallback}>
              Check the cigarette category
            </Link>
          </p>
        )}
      </section>
      <section className={styles.visitNote} aria-labelledby="visit-delivery-heading">
        <h2 id="visit-delivery-heading">Walk in or check delivery details</h2>
        <p>
          <strong>{STORE_NAP.name}</strong>
          <br />
          758 Mt Pleasant Rd, Toronto, ON M4S 2N6
          <br />
          Open 24 hours daily
          <br />
          <a href={`tel:${STORE_NAP.phoneIntl}`}>{STORE_NAP.phoneDisplay}</a>
        </p>
        <p>
          Walk in anytime at the Mount Pleasant Rd &amp; Eglinton Ave E counter. The 74 Mount Pleasant bus
          runs along Mt Pleasant Rd, and Eglinton station is west along Eglinton Avenue East. Street parking
          is available on Mount Pleasant Road; check the posted signs. Adults 19+ need valid photo ID.
        </p>
        <p>
          For delivery, open the existing{" "}
          <Link href="/weed-delivery-toronto">Pleasant Cannabis delivery guide</Link>
          {" "}or the{" "}
          <Link href="/delivery">delivery menu</Link>
          {" "}and confirm the current order details before you check out.
        </p>
      </section>
    </>
  );
}
