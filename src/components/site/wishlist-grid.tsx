"use client";

import { useState } from "react";
import { CheckCircle2, Package, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DonationModal } from "@/components/site/donation-modal";
import { CategoryIcon } from "@/components/site/category-icon";
import type { DonationKind, WishlistItem } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  items: WishlistItem[];
  accepts: DonationKind[];
  yayasanName: string;
};

export function WishlistGrid({ items, accepts, yayasanName }: Props) {
  const [selected, setSelected] = useState<{ mode: DonationKind; item?: WishlistItem } | null>(null);
  const [session, setSession] = useState(0);

  const open = (mode: DonationKind, item?: WishlistItem) => {
    setSelected({ mode, item });
    setSession((value) => value + 1);
  };
  const close = () => setSelected(null);
  const activeItem = selected?.item;
  const remaining = activeItem ? Math.max(activeItem.needed - activeItem.fulfilled, 1) : 1;

  return (
    <section aria-labelledby="wishlist-heading">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="wishlist-heading" className="text-2xl font-bold">
            Wishlist kebutuhan
          </h2>
          <p className="mt-1 text-sm text-foreground/70">
            Pilih item yang ingin dibantu, lalu tentukan apakah kamu mengirim barang atau dana.
          </p>
        </div>
        {accepts.includes("money") && (
          <Button onClick={() => open("money")}>
            <Wallet className="size-4" /> Donasi dana ke yayasan
          </Button>
        )}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <WishlistCard key={item.id} item={item} accepts={accepts} onDonate={open} />
        ))}
      </div>

      <DonationModal
        key={session}
        open={selected !== null}
        onOpenChange={(next) => {
          if (!next) close();
        }}
        mode={selected?.mode ?? "money"}
        item={activeItem}
        yayasanName={yayasanName}
        maxQuantity={remaining}
      />
    </section>
  );
}

function WishlistCard({
  item,
  accepts,
  onDonate,
}: {
  item: WishlistItem;
  accepts: DonationKind[];
  onDonate: (mode: DonationKind, item?: WishlistItem) => void;
}) {
  const done = item.fulfilled >= item.needed;
  const percent = Math.min(100, Math.round((item.fulfilled / item.needed) * 100));
  const remaining = Math.max(item.needed - item.fulfilled, 0);

  return (
    <article
      className={cn(
        "flex gap-4 rounded-2xl border border-border/80 bg-card p-4 shadow-soft transition-all",
        done ? "opacity-70" : "hover:border-primary/25 hover:shadow-lift",
      )}
    >
      <span
        className={cn(
          "flex size-12 shrink-0 items-center justify-center rounded-xl",
          done ? "bg-accent text-primary" : "bg-secondary text-foreground/70",
        )}
      >
        {done ? <CheckCircle2 className="size-5" /> : <CategoryIcon category={item.category} className="size-5" />}
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-bold leading-snug">{item.name}</h3>
            <p className="mt-0.5 text-xs font-medium text-muted-foreground">{item.category}</p>
          </div>
          {done ? (
            <span className="shrink-0 rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-accent-foreground">
              Terpenuhi
            </span>
          ) : (
            <span className="shrink-0 text-xs font-bold text-primary">{percent}%</span>
          )}
        </div>

        <div className="mt-3">
          <div
            className="h-1.5 overflow-hidden rounded-full bg-muted"
            role="img"
            aria-label={`${item.fulfilled} dari ${item.needed} ${item.unit} terpenuhi`}
          >
            <div className="h-full rounded-full bg-primary" style={{ width: `${percent}%` }} />
          </div>
          <p className="mt-1.5 text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">{item.fulfilled}</span> dari {item.needed}{" "}
            {item.unit} terpenuhi
            {!done ? <> &middot; kurang {remaining}</> : null}
          </p>
        </div>

        {!done && (
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {accepts.includes("goods") ? (
              <Button
                variant="outline"
                size="sm"
                type="button"
                onClick={() => onDonate("goods", item)}
              >
                <Package className="size-4" /> Kirim barang
              </Button>
            ) : (
              <span className="flex items-center justify-center rounded-lg bg-secondary text-xs text-muted-foreground">
                Hanya menerima dana
              </span>
            )}
            {accepts.includes("money") && (
              <Button size="sm" type="button" onClick={() => onDonate("money", item)}>
                <Wallet className="size-4" /> Donasi dana
              </Button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
