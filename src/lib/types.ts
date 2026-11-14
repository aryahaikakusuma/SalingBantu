export type Category = "Panti Asuhan" | "Panti Jompo" | "Pesantren";

export type DonationKind = "goods" | "money";

export type WishlistItem = {
  id: string;
  name: string;
  category: string;
  unit: string;
  needed: number;
  fulfilled: number;
};

export type Proof = {
  id: string;
  donor: string;
  date: string;
  item: string;
  kind: DonationKind;
};

export type Yayasan = {
  slug: string;
  name: string;
  city: string;
  province: string;
  category: Category;
  description: string;
  founded: number;
  residents: string;
  initials: string;
  accent: string;
  accepts: DonationKind[];
  wishlist: WishlistItem[];
  proofs: Proof[];
};

export type YayasanSummary = {
  needed: number;
  fulfilled: number;
  percent: number;
  completedItems: number;
  totalItems: number;
};

export type SiteStats = {
  yayasan: number;
  cities: number;
  needsFulfilled: number;
  needsTotal: number;
};
