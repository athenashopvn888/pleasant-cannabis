import CigaretteSeasonalNotice from "./CigaretteSeasonalNotice";
import Link from "next/link";
import type { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { STORE_NAP, toJsonLd } from "../lib/storeNap";
import styles from "./AuthorityLanding.module.css";
import VapeActionPanel from "./VapeActionPanel";

export type AuthorityPage = {
  path: string;
  eyebrow: string;
  title: string;
  summary: string;
  body: string;
  menuHref: string;
  menuLabel: string;
  faqs: { q: string; a: string }[];
};

export default function AuthorityLanding({ page, extra }: { page: AuthorityPage; extra?: ReactNode }) {
  const url = `${STORE_NAP.homeUrl}${page.path}`;
  const schemaGraph: Record<string, unknown>[] = [
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: page.title, description: page.summary, isPartOf: { "@id": `${STORE_NAP.homeUrl}/#website` }, about: { "@id": `${STORE_NAP.homeUrl}/#store` } },
    { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: page.faqs.map((faq) => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })) },
  ];
  if (page.path === "/native-cigarettes-mount-pleasant") {
    schemaGraph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: STORE_NAP.homeUrl },
        { "@type": "ListItem", position: 2, name: "Native Cigarettes Mount Pleasant", item: url },
      ],
    });
  }
  const schema = {
    "@context": "https://schema.org",
    "@graph": schemaGraph,
  };
  return <main className={styles.main}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(schema) }} />
    <Navbar />{page.path.includes("native-cigarettes") && <CigaretteSeasonalNotice sticky />}
    <section className={styles.hero}><div className={styles.wrap}>
      <span>{page.eyebrow}</span><h1>{page.title}</h1><p>{page.summary}</p>
      <div className={styles.actions}><Link href={page.menuHref}>{page.menuLabel}</Link><a href={STORE_NAP.mapsSearchUrl}>Open Google Maps</a></div>
    </div></section>
    {page.path === "/nicotine-vape-mount-pleasant" && <VapeActionPanel compact />}
    <section className={styles.content}><div className={styles.wrap}>
      <article><h2>At the Mount Pleasant Road counter</h2><p>{page.body}</p></article>
      <aside><h2>Plan your visit</h2><p><strong>{STORE_NAP.name}</strong><br />{STORE_NAP.addressLine}<br /><a href={`tel:${STORE_NAP.phoneIntl}`}>{STORE_NAP.phoneDisplay}</a><br />Open 24 hours, seven days a week</p><p>Adults 19+ with government photo ID.</p><Link href="/visit">TTC, parking and arrival details</Link></aside>
      {extra}
      <section className={styles.faq}><h2>Frequently asked questions</h2>{page.faqs.map((faq) => <details key={faq.q}><summary>{faq.q}</summary><p>{faq.a}</p></details>)}</section>
    </div></section>
    <Footer />
  </main>;
}
