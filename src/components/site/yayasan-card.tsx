import Link from "next/link";
import { BadgeCheck, MapPin, Package, Users, Wallet } from "lucide-react";
import { summarize } from "@/lib/queries";
import type { Yayasan } from "@/lib/types";
import { cn } from "@/lib/utils";

export function YayasanCard({ yayasan, className }: { yayasan: Yayasan; className?: string }) {
  const summary = summarize(yayasan);

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lift",
        className,
      )}
    >
      <div className={cn("relative h-24 bg-gradient-to-br", yayasan.accent)}>
        <span className="absolute bottom-0 left-5 flex size-14 translate-y-1/2 items-center justify-center rounded-2xl bg-card text-lg font-extrabold text-foreground ring-1 ring-border">
          {yayasan.initials}
        </span>
        <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-card/85 px-2.5 py-1 text-[11px] font-semibold text-foreground backdrop-blur">
          <BadgeCheck className="size-3.5 text-gold" fill="currentColor" strokeWidth={0} />
          Terverifikasi
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 pt-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary">
          {yayasan.category}
        </p>
        <h3 className="mt-1.5 text-lg font-bold leading-snug">
          <Link href={`/yayasan/${yayasan.slug}`} className="after:absolute after:inset-0">
            {yayasan.name}
          </Link>
        </h3>

        <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <MapPin className="size-3.5" /> {yayasan.city}
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="size-3.5" /> {yayasan.residents}
          </span>
        </p>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-foreground/70">
          {yayasan.description}
        </p>

        <div className="mt-5">
          <div className="flex items-baseline justify-between text-xs">
            <span className="text-muted-foreground">Kebutuhan terpenuhi</span>
            <span className="font-bold text-primary">{summary.percent}%</span>
          </div>
          <div
            className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"
            role="img"
            aria-label={`${summary.fulfilled} dari ${summary.needed} unit terpenuhi`}
          >
            <div
              className="h-full rounded-full bg-primary transition-[width]"
              style={{ width: `${summary.percent}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            {summary.fulfilled} dari {summary.needed} unit · {summary.completedItems}/
            {summary.totalItems} item selesai
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border/70 pt-4">
          {yayasan.accepts.includes("goods") && (
            <span className="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-1 text-[11px] font-medium text-foreground/70">
              <Package className="size-3.5" /> Barang
            </span>
          )}
          {yayasan.accepts.includes("money") && (
            <span className="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-1 text-[11px] font-medium text-foreground/70">
              <Wallet className="size-3.5" /> Dana
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
