import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";

export default function NotFound() {
  return (
    <div className="min-h-dvh">
      <Navbar />
      <main className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">404</p>
        <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">Halaman tidak ditemukan</h1>
        <p className="mt-3 max-w-md text-foreground/70">
          Alamat yang kamu buka tidak ada, atau yayasan yang dicari sudah tidak terdaftar.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href="/jelajah">Jelajah yayasan</Link>
          </Button>
          <Button asChild variant="ghost">
            <Link href="/">Kembali ke beranda</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
