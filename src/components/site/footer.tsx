import Link from "next/link";
import { Logo } from "@/components/site/logo";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border/70 bg-secondary/40">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Donasi berbasis kebutuhan nyata. Yayasan menuliskan wishlist, donatur memilih bantuan
            yang tepat sasaran, dan setiap penerimaan dikonfirmasi.
          </p>
          <p className="mt-4 rounded-lg border border-gold/40 bg-gold/10 px-3 py-2 text-xs leading-relaxed text-gold-foreground">
            Prototipe. Belum ada transaksi uang, pengiriman barang, atau verifikasi yayasan yang
            diproses sungguhan.
          </p>
        </div>

        <nav aria-label="Navigasi footer" className="text-sm">
          <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
            Produk
          </h2>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link href="/jelajah" className="text-foreground/75 hover:text-foreground">
                Direktori yayasan
              </Link>
            </li>
            <li>
              <Link href="/#cara-kerja" className="text-foreground/75 hover:text-foreground">
                Cara kerja
              </Link>
            </li>
            <li>
              <Link href="/#daftar" className="text-foreground/75 hover:text-foreground">
                Daftarkan yayasan
              </Link>
            </li>
          </ul>
        </nav>

        <div className="text-sm">
          <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
            Kontak
          </h2>
          <ul className="mt-4 space-y-2.5 text-foreground/75">
            <li>
              <a href="mailto:halo@salingbantu.id" className="hover:text-foreground">
                halo@salingbantu.id
              </a>
            </li>
            <li>Yogyakarta, Indonesia</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/70">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} SalingBantu. Dibuat untuk yayasan di Indonesia.</p>
          <p>Data pada situs ini adalah contoh, bukan data yayasan sebenarnya.</p>
        </div>
      </div>
    </footer>
  );
}
