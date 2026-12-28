import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getCigaretteSnapshot, reconcileSurfaceItems } from '../lib/cigaretteFeed';
export const dynamic = 'force-dynamic';
import AuthorityLanding from "../components/AuthorityLanding";
import NativeCigaretteLiveShelf from "../components/NativeCigaretteLiveShelf";
import { AUTHORITY_PAGES } from "../lib/authorityPages";
import { getResolvedItems } from "../lib/resolvedProducts";
import type { ItemProduct } from "../lib/products";

export const metadata: Metadata = { title: { absolute: "Native Cigarettes Mount Pleasant & Eglinton | Pleasant Cannabis" }, description: AUTHORITY_PAGES.cigarettes.summary, alternates: { canonical: "https://www.pleasantcannabis.ca/native-cigarettes-mount-pleasant" } };

function isCigaretteCategory(category: string) {
  const value = category.trim().toUpperCase();
  return value === "CIGARETTE" || value === "CIGARETTES";
}

export default async function Page() {
  const snapshot = await getCigaretteSnapshot();
  if (!snapshot.web.show) redirect('/items/vapes');

  let cigaretteItems: ItemProduct[] = [];
  try {
    const items = reconcileSurfaceItems(await getResolvedItems(), [], snapshot.web.show);
    cigaretteItems = items.filter((item) => isCigaretteCategory(item.category));
  } catch {
    cigaretteItems = [];
  }

  return <AuthorityLanding page={AUTHORITY_PAGES.cigarettes} extra={<NativeCigaretteLiveShelf items={cigaretteItems} />} />;
}
