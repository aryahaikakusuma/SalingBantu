import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  MapPin,
  Package,
  Users,
  Wallet,
} from "lucide-react";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { WishlistGrid } from "@/components/site/wishlist-grid";
import { angka, tanggal } from "@/lib/format";
import { getYayasanBySlug, getYayasanSlugs, summarize } from "@/lib/queries";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return getYayasanSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const yayasan = getYayasanBySlug(slug);

  if (!yayasan) {
    return { title: "Yayasan tidak ditemukan" };
  }

  return {
    title: yayasan.name,
    description: yayasan.description,
    alternates: { canonical: `/yayasan/${yayasan.slug}` },
    openGraph: {
      title: `${yayasan.name} — SalingBantu`,
      description: yayasan.description,
      type: "website",
    },
  };
}

export default async function YayasanPage({ params }: { params: Params }) {
  const { slug } = await params;
  const yayasan = getYayasanBySlug(slug);

  if (!yayasan) {
    notFound();
  }

  const summary = summarize(yayasan);
  const activeSince = new Date().getFullYear() - yayasan.founded;

  return (
    <div className="min-h-dvh">
      <Navbar />

      <main>
        <div className={`relative h-40 bg-gradient-to-br sm:h-56 ${yayasan.accent}`}>
          <div className="absolute inset-0 bg-card/10" />
        </div>

        <div className="container-page">
          <Link
            href="/jelajah"
            className="mt-4 inline-flex items-center gap-1.5 text-sm text-foreground/70 hover:text-foreground"
          >
            <ArrowLeft className="size-4" /> Kembali ke jelajah
          </Link>

          <section className="mt-2 -translate-y-10 rounded-2xl border border-border/80 bg-card p-5 shadow-lift sm:-translate-y-20 sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <span
                className={`flex size-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-xl font-extrabold ring-4 ring-card ${yayasan.accent}`}
              >
                {yayasan.initials}
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-extrabold sm:text-3xl">{yayasan.name}</h1>
                  <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold text-accent-foreground">
                    <BadgeCheck className="size-3.5 text-gold" fill="currentColor" strokeWidth={0} />
                    Terverifikasi
                  </span>
                </div>

                <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-foreground/70">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="size-4" /> {yayasan.city}, {yayasan.province}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CalendarDays className="size-4" /> Berdiri {yayasan.founded}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="size-4" /> {yayasan.residents}
                  </span>
                </p>

                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-foreground/80">
                  {yayasan.description}
                </p>

                <p className="mt-3 flex flex-wrap gap-1.5">
                  {yayasan.accepts.includes("goods") && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-1 text-[11px] font-medium text-foreground/70">
                      <Package className="size-3.5" /> Menerima barang fisik
                    </span>
                  )}
                  {yayasan.accepts.includes("money") && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-1 text-[11px] font-medium text-foreground/70">
                      <Wallet className="size-3.5" /> Menerima dana
                    </span>
                  )}
                </p>
              </div>
            </div>

            <dl className="mt-6 grid gap-3 border-t border-border/70 pt-6 sm:grid-cols-3">
              <Stat label="Kebutuhan terpenuhi" value={`${summary.percent}%`} sub={`${summary.fulfilled} dari ${summary.needed} unit`} />
              <Stat label="Item selesai" value={`${summary.completedItems} / ${summary.totalItems}`} sub="dari wishlist aktif" />
              <Stat label="Aktif melayani" value={`${angka(activeSince)} tahun`} sub={`sejak ${yayasan.founded}`} />
            </dl>
          </section>

          <div className="-mt-2">
            <WishlistGrid
              items={yayasan.wishlist}
              accepts={yayasan.accepts}
              yayasanName={yayasan.name}
            />
          </div>

          <section aria-labelledby="bukti-heading" className="mt-16">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="size-5 text-primary" />
              <h2 id="bukti-heading" className="text-2xl font-bold">
                Bukti penerimaan
              </h2>
            </div>
            <p className="mt-1 text-sm text-foreground/70">
              Konfirmasi dari yayasan atas donasi yang sudah mereka terima.
            </p>

            {yayasan.proofs.length === 0 ? (
              <p className="mt-5 rounded-xl border border-dashed border-border bg-card p-6 text-sm text-muted-foreground">
                Belum ada bukti penerimaan yang dipublikasikan.
              </p>
            ) : (
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {yayasan.proofs.map((proof) => (
                  <li
                    key={proof.id}
                    className="rounded-xl border border-border/80 bg-card p-4 shadow-soft"
                  >
                    <span className="inline-flex items-center gap-1 rounded-md bg-accent px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-accent-foreground">
                      {proof.kind === "money" ? (
                        <Wallet className="size-3" />
                      ) : (
                        <Package className="size-3" />
                      )}
                      {proof.kind === "money" ? "Dana" : "Barang"}
                    </span>
                    <p className="mt-2.5 text-sm font-semibold leading-snug">{proof.item}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      dari {proof.donor} · {tanggal(proof.date)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="rounded-xl bg-secondary/60 px-4 py-3">
      <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
        {label}
      </dt>
      <dd className="mt-1 text-xl font-extrabold">{value}</dd>
      <dd className="text-xs text-muted-foreground">{sub}</dd>
    </div>
  );
}
