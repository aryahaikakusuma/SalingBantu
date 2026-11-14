import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Inbox } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { Filters } from "@/components/site/filters";
import { YayasanCard } from "@/components/site/yayasan-card";
import { filterYayasan, getSiteStats } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Jelajah yayasan",
  description:
    "Temukan yayasan terverifikasi di Indonesia yang membutuhkan bantuan. Filter berdasarkan kategori, kota, dan jenis donasi.",
  alternates: { canonical: "/jelajah" },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function single(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export default async function JelajahPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const q = single(params.q).slice(0, 60);
  const category = single(params.category).slice(0, 40);
  const city = single(params.city).slice(0, 40);
  const acceptsParam = single(params.accepts);
  const accepts = acceptsParam === "money" || acceptsParam === "goods" ? acceptsParam : "";

  const results = filterYayasan({ q, category, city, accepts });
  const stats = getSiteStats();

  return (
    <div className="min-h-dvh">
      <Navbar />

      <main>
        <section className="bg-hero border-b border-border/60">
          <div className="container-page py-12 sm:py-14">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Direktori</p>
            <h1 className="mt-3 max-w-2xl text-3xl font-extrabold sm:text-4xl">
              Yayasan yang membutuhkan bantuanmu
            </h1>
            <p className="mt-3 max-w-2xl text-foreground/70">
              {stats.yayasan} yayasan terverifikasi di {stats.cities} kota. Semua kebutuhan di
              bawah ini ditulis langsung oleh pengurus yayasan.
            </p>

            <div className="mt-7">
              <Filters q={q} category={category} city={city} accepts={accepts} />
            </div>
          </div>
        </section>

        <section className="container-page py-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-foreground/70">
              <span className="font-bold text-foreground">{results.length}</span> yayasan ditemukan
            </p>
            <Link
              href="/#cara-kerja"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              Bagaimana cara kerjanya? <ArrowRight className="size-3.5" />
            </Link>
          </div>

          {results.length === 0 ? (
            <div className="mx-auto mt-10 max-w-md rounded-2xl border border-border/80 bg-card p-8 text-center shadow-soft">
              <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-accent text-primary">
                <Inbox className="size-7" />
              </span>
              <h2 className="mt-4 text-lg font-bold">Tidak ada yayasan yang cocok</h2>
              <p className="mt-2 text-sm text-foreground/70">
                Coba ubah kata kunci, kategori, atau kota. Semua filter bisa dikosongkan sekaligus.
              </p>
              <Button asChild className="mt-5">
                <Link href="/jelajah">Tampilkan semua yayasan</Link>
              </Button>
            </div>
          ) : (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((yayasan) => (
                <YayasanCard key={yayasan.slug} yayasan={yayasan} />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
