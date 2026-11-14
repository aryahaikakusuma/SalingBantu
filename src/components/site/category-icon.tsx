import {
  BookOpen,
  Box,
  HeartPulse,
  Home,
  Milk,
  Scissors,
  Sprout,
  Wheat,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  "Makanan Pokok": Wheat,
  Pendidikan: BookOpen,
  Kesehatan: HeartPulse,
  Nutrisi: Milk,
  "Kebutuhan Harian": Home,
  "Peralatan Vokasi": Scissors,
  Kewirausahaan: Sprout,
};

export function CategoryIcon({ category, className }: { category: string; className?: string }) {
  const Icon = ICONS[category] ?? Box;
  return <Icon className={className} aria-hidden="true" />;
}
