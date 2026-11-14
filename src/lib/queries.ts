import { yayasanList } from "@/data/yayasan";
import type { Category, DonationKind, SiteStats, Yayasan, YayasanSummary } from "@/lib/types";

export type YayasanFilter = {
  q?: string;
  category?: string;
  city?: string;
  accepts?: string;
};

const categories: Category[] = ["Panti Asuhan", "Panti Jompo", "Pesantren"];

export function getCategories(): Category[] {
  return categories;
}

export function getCities(): string[] {
  return [...new Set(yayasanList.map((item) => item.city))].sort((a, b) => a.localeCompare(b, "id"));
}

export function getYayasanBySlug(slug: string): Yayasan | undefined {
  return yayasanList.find((item) => item.slug === slug);
}

export function getYayasanSlugs(): string[] {
  return yayasanList.map((item) => item.slug);
}

export function filterYayasan(filter: YayasanFilter = {}): Yayasan[] {
  const q = filter.q?.trim().toLowerCase() ?? "";
  const category = filter.category?.trim() ?? "";
  const city = filter.city?.trim() ?? "";
  const accepts = filter.accepts?.trim() ?? "";

  return yayasanList.filter((item) => {
    if (q && !`${item.name} ${item.city} ${item.description}`.toLowerCase().includes(q)) {
      return false;
    }
    if (category && item.category !== category) return false;
    if (city && item.city !== city) return false;
    if (accepts && !item.accepts.includes(accepts as DonationKind)) return false;
    return true;
  });
}

export function summarize(item: Yayasan): YayasanSummary {
  const needed = item.wishlist.reduce((total, wish) => total + wish.needed, 0);
  const fulfilled = item.wishlist.reduce(
    (total, wish) => total + Math.min(wish.fulfilled, wish.needed),
    0,
  );
  return {
    needed,
    fulfilled,
    percent: needed === 0 ? 0 : Math.round((fulfilled / needed) * 100),
    completedItems: item.wishlist.filter((wish) => wish.fulfilled >= wish.needed).length,
    totalItems: item.wishlist.length,
  };
}

export function getSiteStats(): SiteStats {
  const summaries = yayasanList.map(summarize);
  return {
    yayasan: yayasanList.length,
    cities: getCities().length,
    needsFulfilled: summaries.reduce((total, summary) => total + summary.fulfilled, 0),
    needsTotal: summaries.reduce((total, summary) => total + summary.needed, 0),
  };
}

export type ProofWithSource = {
  id: string;
  donor: string;
  date: string;
  item: string;
  kind: "goods" | "money";
  yayasanName: string;
  yayasanSlug: string;
};

export function getLatestProofs(limit = 3): ProofWithSource[] {
  return yayasanList
    .flatMap((item) =>
      item.proofs.map((proof) => ({
        ...proof,
        yayasanName: item.name,
        yayasanSlug: item.slug,
      })),
    )
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit);
}

export function getFeaturedYayasan(limit = 3): Yayasan[] {
  return [...yayasanList]
    .sort((a, b) => summarize(a).percent - summarize(b).percent)
    .slice(0, limit);
}
