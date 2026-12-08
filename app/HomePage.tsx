"use client";

import { cigaretteSafeContent, isCigaretteEntry } from './lib/siteConfig';
import { useCigaretteState } from './components/CigaretteStateProvider';

import { HOME_TITLE } from "./lib/homeDelivery";
import CohortDeliveryActions from "./components/CohortDeliveryActions";
import HomeDeliverySection from "./components/HomeDeliverySection";
import HomepageTopNotices from "./components/HomepageTopNotices";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import FleetAnnouncementBanner from "./components/FleetAnnouncementBanner";
import type { ResolvedBanner } from "./lib/fleet/types";
import Navbar from "./components/Navbar";
import HiringCallout from "./components/HiringCallout";
import Footer from "./components/Footer";
import FlowerCard from "./components/FlowerCard";
import { WeedDiscoveryModule } from "./components/WeedDiscoveryModule";
import { allFlowers } from "./lib/products";
import { HOME_FAQS, STORE_NAP } from "./lib/storeNap";
import { storeTierRange, tierRangeText } from "./lib/tierPriceRanges";

/* ── Bento Mosaic Config ── */
const BENTO_TIERS = [
  {
    name: "EXOTIC WEED",
    key: "EXOTIC",
    slug: "exotic-weed",
    price: "$10-$12/g",
    banner: "/banners/exotics_banner.webp",
    className: styles.bentoExotic,
  },
  {
    name: "PREMIUM WEED",
    key: "PREMIUM",
    slug: "premium-weed",
    price: "$7-$10/g",
    banner: "/banners/premium_banner.webp",
    className: styles.bentoPremium,
  },
  {
    name: "AAA+ WEED",
    key: "AAA+",
    slug: "aaa-weed",
    price: "$5-$6/g",
    banner: "/banners/aaa_plus_banner.webp",
    className: styles.bentoTile,
  },
  {
    name: "AA WEED",
    key: "AA",
    slug: "aa-weed",
    price: "$4/g",
    banner: "/banners/aa_banner.webp",
    className: styles.bentoTile,
  },
  {
    name: "BUDGET WEED",
    key: "BUDGET",
    slug: "budget-weed",
    price: "$3/g",
    banner: "/banners/budget_banner.webp",
    className: styles.bentoTile,
  },
  {
    name: "EDIBLES • PREROLLS • MORE",
    slug: "items/edibles",
    price: "Shop Tiers",
    banner: "/banners/edibles_prerolls_more_banner.webp",
    className: styles.bentoEdibles,
  },
];

/* ── Explore Categories Config (New Banners) ── */
const EXPLORE_CATEGORIES = cigaretteSafeContent([
  { name: "Nicotine Vapes", slug: "items/vapes", banner: "/banners/01_Vape_Pens.webp", icon: "💨" },
  { name: "THC Vapes", slug: "items/vape-disposables", banner: "/banners/02_Vape_Disposable.webp", icon: "💨" },
  { name: "Concentrates", slug: "items/concentrates", banner: "/banners/03_Concentrates.webp", icon: "💎" },
  { name: "Pre-Rolls", slug: "items/prerolls", banner: "/banners/04_Pre_Rolls.webp", icon: "🚬" },
  { name: "Accessories", slug: "items/add-ons", banner: "/banners/05_Accessories.webp", icon: "➕" },
  { name: "Cigarettes", slug: "items/cigarettes", banner: "/banners/native-cigarette-offer-20260822.webp", icon: "🏷️" },
  { name: "Magic Stuff", slug: "items/magic", banner: "/banners/09_Magic_Stuff.webp", icon: "🍄" },
]);

const LOCAL_AUTHORITY_LINKS = cigaretteSafeContent([
  { href: "/weed-dispensary-mount-pleasant", label: "Mount Pleasant Weed Dispensary", detail: "Local counter and neighbourhood guide" },
  { href: "/24-hour-mount-pleasant-dispensary", label: "Open 24 Hours", detail: "Late-night and early-morning visit details" },
  { href: "/weed-delivery-toronto", label: "Weed Delivery", detail: "Review the existing Toronto delivery guide" },
  { href: "/native-cigarettes-mount-pleasant", label: "Native Cigarettes", detail: "Adult cigarette category and visit guide" },
  { href: "/nicotine-vape-mount-pleasant", label: "Nicotine Vapes", detail: "Adult nicotine products, separate from THC" },
  { href: "/vape-shop-mount-pleasant", label: "Vape Shop", detail: "Current nicotine listings and contact options" },
  { href: "/visit", label: "Plan Your Visit", detail: "Directions, TTC, parking, NAP and hours" },
]);


export interface Review {
  name: string;
  comment: string;
  date: string;
}

export interface ReviewStats {
  total: number;
  avg: number;
}

interface HomePageProps {
  initialReviews: Review[];
  initialReviewStats: ReviewStats | null;
  initialFlowers: Parameters<typeof storeTierRange>[0];
  contentBanners?: ResolvedBanner[];
}

export default function HomePage({ initialReviews, initialReviewStats, initialFlowers, contentBanners }: HomePageProps) {
  const showCigarettes = useCigaretteState().web;
  const exploreCategories = showCigarettes ? EXPLORE_CATEGORIES : EXPLORE_CATEGORIES.filter((category) => !isCigaretteEntry(category));
  const authorityLinks = showCigarettes ? LOCAL_AUTHORITY_LINKS : LOCAL_AUTHORITY_LINKS.filter((link) => !isCigaretteEntry(link));
  // Existing cards hydrate from the browser-side menu pool after mount.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [featuredStrains, setFeaturedStrains] = useState<any[]>([]);
  const featuredSectionRef = useRef<HTMLElement>(null);
  const reviews = initialReviews;
  const reviewsStats = initialReviewStats;

  /* ── 2. Build Featured Strains ── */
  useEffect(() => {
    const section = featuredSectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const pool = [...allFlowers].filter((flower) => flower.image);
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      const picked: typeof pool = [];
      const tierCounts: Record<string, number> = {};
      for (const flower of pool) {
        if (picked.length >= 8) break;
        const tierCount = tierCounts[flower.tier] || 0;
        if (tierCount >= 2 || picked.some((item) => item.name === flower.name)) continue;
        picked.push(flower);
        tierCounts[flower.tier] = tierCount + 1;
      }
      setFeaturedStrains(picked);
      observer.disconnect();
    }, { rootMargin: "300px" });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <main className={styles.main}>
      <Navbar />
      <FleetAnnouncementBanner title={HOME_TITLE} banners={contentBanners} />
      <HomepageTopNotices />
      {/* ── NAVBAR ── */}

      <HiringCallout />

      {/* ── WELCOME BANNER ── */}
      <section className={styles.welcomeBannerSection}>
        <div className={styles.welcomeBannerContainer}>
          <Image
            src="/banners/welcome_banner.webp"
            alt="Pleasant Cannabis Dispensary Weed Delivery"
            className={styles.welcomeBannerImg}
            width={1320}
            height={330}
            sizes="(max-width: 768px) calc(100vw - 32px), 1272px"
            quality={60}
            priority
            fetchPriority="high"
          />
        </div>
      </section>

      {/* ── BENTO MOSAIC HERO ── */}
      <section className={styles.hero}>
        <Image
          src="/banners/homepage_hero.webp"
          alt=""
          className={styles.heroBg}
          fill
          loading="lazy"
          sizes="100vw"
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroStars} />

        <div className={styles.heroContent}>
          {/* Brand branding */}
          <div className={styles.brandBlock}>
            <Image src="/brand-logo-small.webp" alt="Pleasant Cannabis Icon" width={60} height={60} loading="lazy" style={{ objectFit: "contain", borderRadius: "8px", marginBottom: "8px" }} />
            <p className={styles.brandTitle}>{HOME_TITLE}</p>
            <CohortDeliveryActions variant="hero" />
            <p className={styles.brandSub}>Mount Pleasant / Midtown walk-in</p>
            <div className={styles.brandBadge}>Open 24 Hours</div>
          </div>

          {/* Bento Grid */}
          <p className="price-rule-notice"><strong>IN-STORE PRICES ONLY.</strong> These prices do not apply to delivery orders. Delivery has its own prices. Why? <Link href="/faq#delivery-price-rule">See the FAQ</Link></p>
          <div className={styles.bentoGrid}>
            {BENTO_TIERS.map((tier) => (
              <Link
                key={tier.slug}
                href={`/${tier.slug}`}
                prefetch={false}
                className={`${styles.bentoTile} ${tier.className}`}
              >
                <Image
                  src={tier.banner}
                  alt={`${tier.name} Pleasant Cannabis banner`}
                  className={styles.bentoTileBg}
                  fill
                  loading="lazy"
                  sizes="(max-width: 700px) calc(100vw - 48px), (max-width: 1100px) calc(50vw - 36px), 380px"
                />
                <div className={styles.bentoTileOverlay} />
                <div className={styles.bentoTileContent}>
                  <span className={styles.bentoLabel}>{tier.name}</span>
                  {tier.key ? (() => { const line = tierRangeText(storeTierRange(initialFlowers, tier.key)); return line ? <span className={styles.bentoPrice}><small className="price-scope-label">In-store price</small>{line}</span> : null; })() : <span className={styles.bentoPrice}>{tier.price}</span>}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <HomeDeliverySection />

      {/* ── EXPLORE CATEGORIES ── */}
      <section className={styles.categoriesSection} id="menu">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Explore Categories</h2>
            <p className={styles.sectionSubtitle}>
              From custom disposable vapes and concentrates to accessories{showCigarettes ? " and cigarettes" : ""}.
            </p>
          </div>

          <div className={styles.categoriesGrid}>
            {exploreCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/${cat.slug}`}
                prefetch={false}
                className={styles.categoryCard}
              >
                <Image
                  src={cat.banner}
                  alt={`${cat.name} Pleasant Cannabis banner`}
                  className={styles.categoryCardBg}
                  fill
                  loading="lazy"
                  sizes="(max-width: 700px) calc(100vw - 32px), (max-width: 1000px) calc(50vw - 34px), 288px"
                />
                <div className={styles.categoryCardOverlay} />
                <div className={styles.categoryCardContent}>
                  <h3 className={styles.categoryCardName}>
                    {cat.icon} {cat.name} <span className={styles.categoryCardArrow}>→</span>
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <WeedDiscoveryModule />

      {/* ── FIND US (additive, compact: address, hours, how to get here) ── */}
      <section className={styles.authoritySection} aria-labelledby="find-us-title" id="find-us">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.authorityEyebrow}>Mount Pleasant & Eglinton</span>
            <h2 className={styles.sectionTitle} id="find-us-title">Find us on Mount Pleasant Road</h2>
            <p className={styles.sectionSubtitle}>
              Pleasant Cannabis is a walk-in dispensary at {STORE_NAP.addressLine}, near the corner of Mt Pleasant Rd and Eglinton Ave E. Adults 19+ with government photo ID.
            </p>
          </div>
          <div className={styles.authorityGrid}>
            <div className={styles.authorityCard}>
              <strong>Address</strong>
              <span>{STORE_NAP.streetAddress}, {STORE_NAP.addressLocality} {STORE_NAP.addressRegion}. Nearest intersection: {STORE_NAP.intersection}.</span>
            </div>
            <div className={styles.authorityCard}>
              <strong>Hours</strong>
              <span>{STORE_NAP.hoursLabel}, {STORE_NAP.hoursDetail}.</span>
            </div>
            <div className={styles.authorityCard}>
              <strong>Getting here</strong>
              <span>Eglinton station on Line 1 is about 800 m away. Walk east along Eglinton Avenue East to Mt Pleasant Road. There is also a bus stop on Mt Pleasant Rd at Eglinton.</span>
            </div>
          </div>
          <div className={styles.visitHubActions} style={{ marginTop: "24px", marginBottom: 0 }}>
            <a className={styles.visitHubPrimary} href={STORE_NAP.mapsSearchUrl}>
              Directions to 758 Mt Pleasant Rd
            </a>
            <Link className={styles.visitHubSecondary} href="/visit">
              TTC, parking and landmark notes
            </Link>
          </div>
        </div>
      </section>
      <section className={styles.authoritySection} aria-labelledby="local-guide-title">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.authorityEyebrow}>Mount Pleasant & Eglinton</span>
            <h2 className={styles.sectionTitle} id="local-guide-title">Local store guides</h2>
            <p className={styles.sectionSubtitle}>Six useful routes connecting the store, current categories, delivery and arrival details.</p>
          </div>
          <div className={styles.authorityGrid}>{authorityLinks.map((item) => <Link href={item.href} key={item.href} className={styles.authorityCard}><strong>{item.label}</strong><span>{item.detail}</span><em>Open guide →</em></Link>)}</div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section ref={featuredSectionRef} className={styles.featuredSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Featured Strains</h2>
            <p className={styles.sectionSubtitle}>
              A rotating sample from the current flower menu.
            </p>
          </div>

          <div className={styles.featuredScroll}>
            {featuredStrains.map((strain, i) => (
              <div key={`${strain.sku}-${i}`} className={styles.scrollItem}>
                <FlowerCard flower={strain} tierKey={strain.tier} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SEO PANEL WRITE-UP ── */}
      <section className={styles.seoSection}>
        <div className={styles.container}>
          <div className={styles.seoPanel}>
            <h2 className={styles.seoPanelTitle}>Mount Pleasant walk-in dispensary at 758 Mt Pleasant Rd — Open 24 Hours</h2>
            <p className={styles.seoPanelText}>
              <strong>Pleasant Cannabis</strong> is the Midtown walk-in shop on the Mount Pleasant retail strip, at 758 Mt Pleasant Rd between Eglinton and Davisville. Flower is sorted into Exotic, Premium, AAA+, AA, and Budget collections so you can compare the counter without treating the whole city as the search.
            </p>
            <p className={styles.seoPanelText}>
              The storefront faces Mount Pleasant Road, a few blocks east of Yonge–Eglinton. Ride the 74 Mount Pleasant bus, walk east from Eglinton station along Eglinton Avenue East, or park on the street and check the signs. Pleasant Cannabis is Open 24 Hours — late Line 1 rides and early Midtown errands still land at the same door.
            </p>
            <p className={styles.seoPanelText}>
              Bring government photo ID if you are 19+. Call {STORE_NAP.phoneDisplay} for a pin to {STORE_NAP.addressLine}, or use the{" "}
              <Link href="/visit">Mount Pleasant how-to-reach page</Link> for TTC, parking, and landmark notes. The homepage is the visit hub for address, hours, and directions.
            </p>
          </div>
        </div>
      </section>

      {/* ── CLIENT-SIDE GOOGLE REVIEWS SHOWCASE ── */}
      <section className={styles.reviewsSection}>
        <div className={styles.container}>
          <div className={styles.reviewsHeader}>
            <h2 className={styles.sectionTitle}>What Our Customers Say</h2>
            {reviewsStats && (
              <div className={styles.reviewsStarsSummary}>
                <span className={styles.reviewsStars}>★★★★★</span>
                <span className={styles.reviewsAvg}>
                  {reviewsStats.avg.toFixed(1)}
                </span>
                <span className={styles.reviewsCount}>
                  ({reviewsStats.total} Google reviews)
                </span>
              </div>
            )}
          </div>

          <div className={styles.reviewsGrid}>
            {reviews.length === 0 ? (
              <div className={styles.reviewsLoading}>
                Reviews are not available right now.
              </div>
            ) : (
              reviews.map((rv, idx) => (
                <div key={idx} className={styles.rvCard}>
                  <div className={styles.rvTop}>
                    <div className={styles.rvAvatar}>
                      {rv.name.charAt(0).toUpperCase()}
                    </div>
                    <div className={styles.rvMeta}>
                      <span className={styles.rvName}>{rv.name}</span>
                      {rv.date && (
                        <span className={styles.rvDate}>
                          {new Date(rv.date).toLocaleDateString("en-CA", {
                            year: "numeric",
                            month: "short",
                          })}
                        </span>
                      )}
                    </div>
                    <span className={styles.rvStars}>★★★★★</span>
                  </div>
                  <p className={styles.rvText}>
                    {rv.comment.length > 180 ? `${rv.comment.substring(0, 177)}...` : rv.comment}
                  </p>
                </div>
              ))
            )}
          </div>

          <div className={styles.reviewCtaRow}>
          </div>
        </div>
      </section>

      {/* ── FAQS SECTION ── */}
      <section className={styles.faqSection}>
        <div className={styles.faqContainer}>
          <h2 className={styles.sectionTitle} style={{ textAlign: "center", marginBottom: "32px" }}>
            Frequently Asked Questions
          </h2>
          {HOME_FAQS.map((faq) => (
            <details key={faq.q} className={styles.faqItem}>
              <summary className={styles.faqQuestion}>{faq.q}</summary>
              <p className={styles.faqAnswer}>{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ── HOMEPAGE VISIT HUB (NAP / hours / map / directions) ── */}
      <section className={styles.storeSection} id="visit-hub">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Visit Pleasant Cannabis on Mount Pleasant</h2>
            <p className={styles.sectionSubtitle}>
              Address, hours, map, and directions live here.{" "}
              <Link href="/visit" className={styles.storeLink}>
                TTC, parking, and landmark notes
              </Link>{" "}
              are on the supporting how-to-reach page.
            </p>
          </div>
          <div className={styles.storeGrid} id="contact">
            <div className={styles.storeCard}>
              <span className={styles.storeIcon}>📍</span>
              <h3 className={styles.storeCardTitle}>Location</h3>
              <p className={styles.storeCardText}>
                Pleasant Cannabis
                <br />
                758 Mt Pleasant Rd
                <br />
                Toronto ON M4S 2N6
                <br />
                <span className={styles.storeHighlight}>{STORE_NAP.intersection}</span>
              </p>
            </div>
            <div className={styles.storeCard}>
              <span className={styles.storeIcon}>🕒</span>
              <h3 className={styles.storeCardTitle}>Hours</h3>
              <p className={styles.storeCardText}>
                {STORE_NAP.hoursDetail}
                <br />
                <span className={styles.storeHighlight}>{STORE_NAP.hoursLabel}</span>
              </p>
            </div>
            <div className={styles.storeCard}>
              <span className={styles.storeIcon}>📞</span>
              <h3 className={styles.storeCardTitle}>Phone</h3>
              <p className={styles.storeCardText}>
                <a className={styles.storeLink} href={`tel:${STORE_NAP.phoneIntl}`}>
                  {STORE_NAP.phoneDisplay}
                </a>
                <br />
                Adults 19+ · walk-in
              </p>
            </div>
            <div className={styles.storeCard}>
              <span className={styles.storeIcon}>🔥</span>
              <h3 className={styles.storeCardTitle}>Walk In</h3>
              <p className={styles.storeCardText}>
                No appointment needed
                <br />
                <span className={styles.storeHighlight}>Mount Pleasant / Midtown</span>
              </p>
            </div>
          </div>

          <p className={styles.visitHubNotes}>
            Street parking is available along Mount Pleasant Road. Free evening street parking is available — check posted signs. The 74 Mount Pleasant bus runs the corridor; Eglinton station on Line 1 is the closest subway, then east along Eglinton Avenue East.
          </p>
          <div className={styles.visitHubActions}>
            <a className={styles.visitHubPrimary} href={STORE_NAP.mapsSearchUrl}>
              Directions to 758 Mt Pleasant Rd
            </a>
            <Link className={styles.visitHubSecondary} href="/visit">
              How to get here
            </Link>
          </div>

          <div className={styles.mapWrap}>
            <iframe
              title="Map to Pleasant Cannabis at 758 Mt Pleasant Rd, Toronto"
              src={STORE_NAP.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className={styles.mapFrame}
            />
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <Footer />
    </main>
  );
}
