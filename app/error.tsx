"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="container-page flex min-h-dvh flex-col items-center justify-center py-20 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Kesalahan</p>
      <h1 className="mt-3 text-3xl font-extrabold">Ada yang tidak berjalan</h1>
      <p className="mt-3 max-w-md text-foreground/70">
        Halaman ini gagal dimuat. Coba muat ulang, atau kembali ke beranda.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button type="button" onClick={reset}>
          Muat ulang
        </Button>
        <Button asChild variant="ghost">
          <Link href="/">Ke beranda</Link>
        </Button>
      </div>
    </main>
  );
}
