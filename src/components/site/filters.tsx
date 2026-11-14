import Link from "next/link";
import { Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getCategories, getCities } from "@/lib/queries";

const selectClass =
  "h-10 rounded-lg border border-input bg-card px-3 text-sm text-foreground focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-ring/25";

export function Filters({
  q,
  category,
  city,
  accepts,
}: {
  q: string;
  category: string;
  city: string;
  accepts: string;
}) {
  const hasFilter = Boolean(q || category || city || accepts);

  return (
    <form
      method="get"
      action="/jelajah"
      className="rounded-2xl border border-border/80 bg-card p-4 shadow-soft sm:p-5"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
        <div className="flex-1">
          <label htmlFor="q" className="mb-1.5 block text-xs font-semibold text-muted-foreground">
            Cari yayasan
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="q"
              name="q"
              defaultValue={q}
              placeholder="Nama yayasan atau kota"
              maxLength={60}
              autoComplete="off"
              className="pl-9"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="category"
            className="mb-1.5 block text-xs font-semibold text-muted-foreground"
          >
            Kategori
          </label>
          <select id="category" name="category" defaultValue={category} className={selectClass}>
            <option value="">Semua kategori</option>
            {getCategories().map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="city" className="mb-1.5 block text-xs font-semibold text-muted-foreground">
            Kota
          </label>
          <select id="city" name="city" defaultValue={city} className={selectClass}>
            <option value="">Semua kota</option>
            {getCities().map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="accepts"
            className="mb-1.5 block text-xs font-semibold text-muted-foreground"
          >
            Jenis donasi
          </label>
          <select id="accepts" name="accepts" defaultValue={accepts} className={selectClass}>
            <option value="">Semua jenis</option>
            <option value="goods">Barang fisik</option>
            <option value="money">Dana</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <Button type="submit" className="whitespace-nowrap">
            <SlidersHorizontal className="size-4" /> Terapkan
          </Button>
          {hasFilter && (
            <Button asChild variant="ghost">
              <Link href="/jelajah">Reset</Link>
            </Button>
          )}
        </div>
      </div>
    </form>
  );
}
