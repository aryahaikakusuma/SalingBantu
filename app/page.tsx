import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ClipboardList,
  HandHeart,
  MapPin,
  Package,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { YayasanCard } from "@/components/site/yayasan-card";
import { CategoryIcon } from "@/components/site/category-icon";
import { angka, tanggal } from "@/lib/format";
import { getFeaturedYayasan, getLatestProofs, getSiteStats } from "@/lib/queries";

export default function HomePage() {
  const stats = getSiteStats();
  const featured = getFeaturedYayasan(3);
  const proofs = getLatestProofs(3);
  const spotlit = featured[0];

  return (
    <div className="min-h-dvh">
      <Navbar />

      <main>
        <section className="bg-hero border-b border-border/60">
          <div className="container-page grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/70 px-3 py-1 text-xs font-semibold text-primary">
                <ShieldCheck className="size-3.5" />
                Donasi berbasis kebutuhan nyata
              </p>

              <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-[3.5rem]">
                Bantu yang
                <br />
                <span className="text-primary">benar-benar</span> dibutuhkan.
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-foreground/70 sm:text-lg">
                Yayasan menuliskan kebutuhan spesifik mereka — beras, seragam, obat, kursi roda. Kamu
                memilih item yang ingin dibantu, mengirim barang atau dananya, lalu menerima bukti
                penerimaan.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link href="/jelajah">
                    Jelajahi yayasan <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/#cara-kerja">Lihat cara kerja</Link>
                </Button>
              </div>

              <dl className="mt-9 grid max-w-md grid-cols-3 gap-4 border-t border-border/70 pt-6">
                <Stat label="Yayasan" value={angka(stats.yayasan)} />
                <Stat label="Kota" value={angka(stats.cities)} />
                <Stat
                  label="Unit terpenuhi"
                  value={`${angka(stats.needsFulfilled)}`}
                  sub={`dari ${angka(stats.needsTotal)}`}
                />
              </dl>
            </div>

            <div className="relative">
              <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-lift sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                      Wishlist terbaru
                    </p>
                    <p className="mt-1 text-lg font-bold">
                      {spotlit?.name ?? "Panti Asuhan Harapan Bunda"}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="size-3.5" />
                      {spotlit?.city ?? "Yogyakarta"}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold text-accent-foreground">
                    <BadgeCheck className="size-3.5 text-gold" fill="currentColor" strokeWidth={0} />
                    Terverifikasi
                  </span>
                </div>

                <ul className="mt-5 divide-y divide-border/70">
                  {(spotlit?.wishlist ?? []).slice(0, 3).map((item) => {
                    const percent = Math.min(100, Math.round((item.fulfilled / item.needed) * 100));
                    const done = item.fulfilled >= item.needed;
                    return (
                      <li key={item.id} className="flex items-center gap-3 py-3">
                        <span className="flex size-9 items-center justify-center rounded-lg bg-secondary text-foreground/60">
                          {done ? (
                            <CheckCircle2 className="size-4 text-primary" />
                          ) : (
                            <CategoryIcon category={item.category} className="size-4" />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold">{item.name}</span>
                          <span className="mt-1 block h-1 overflow-hidden rounded-full bg-muted">
                            <span
                              className="block h-full rounded-full bg-primary"
                              style={{ width: `${percent}%` }}
                            />
                          </span>
                        </span>
                        <span className="shrink-0 text-xs font-bold text-primary">{percent}%</span>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-4 flex items-center justify-between rounded-xl bg-secondary/70 px-3 py-2.5">
                  <p className="inline-flex min-w-0 items-center gap-1.5 text-xs text-foreground/70">
                    <HandHeart className="size-3.5 shrink-0 text-primary" />
                    <span className="truncate">
                      {spotlit?.proofs[0]
                        ? `Terakhir: ${spotlit.proofs[0].item}`
                        : "Donasi terakhir diterima"}
                    </span>
                  </p>
                  <Link
                    href={`/yayasan/${spotlit?.slug ?? "harapan-bunda"}`}
                    className="shrink-0 text-xs font-semibold text-primary hover:underline"
                  >
                    Lihat
                  </Link>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <TrustCard icon={Package} title="Barang fisik" description="Kirim atau dijemput kurir" />
                <TrustCard icon={Wallet} title="Dana" description="Untuk beli kebutuhan itu" />
              </div>
            </div>
          </div>
        </section>

        <section id="cara-kerja" className="container-page py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Cara kerja</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Tiga langkah, dari kebutuhan sampai bukti.
            </h2>
            <p className="mt-3 text-foreground/70">
              Tidak ada nominal acak. Setiap permintaan berasal dari daftar kebutuhan yang ditulis
              yayasan sendiri.
            </p>
          </div>

          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: ClipboardList,
                title: "Yayasan menulis wishlist",
                body: "Yayasan terverifikasi mencantumkan item, jumlah, dan sisa yang masih dibutuhkan.",
              },
              {
                icon: HandHeart,
                title: "Kamu memilih bantuan",
                body: "Pilih item, tentukan jumlah, lalu kirim barangnya atau danai pembeliannya.",
              },
              {
                icon: CheckCircle2,
                title: "Penerimaan dikonfirmasi",
                body: "Yayasan mengonfirmasi barang atau dana diterima, dan buktinya tampil di halaman mereka.",
              },
            ].map((step, index) => {
              const Icon = step.icon;
              return (
                <li
                  key={step.title}
                  className="relative rounded-2xl border border-border/80 bg-card p-6 shadow-soft"
                >
                  <span className="absolute right-5 top-4 text-4xl font-extrabold text-muted/80">
                    0{index + 1}
                  </span>
                  <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">{step.body}</p>
                </li>
              );
            })}
          </ol>
        </section>

        <section className="border-y border-border/60 bg-secondary/40">
          <div className="container-page py-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold sm:text-3xl">Yayasan yang paling butuh bantuan</h2>
                <p className="mt-2 text-sm text-foreground/70">
                  Diurutkan dari persentase kebutuhan yang paling rendah.
                </p>
              </div>
              <Button asChild variant="ghost">
                <Link href="/jelajah">
                  Lihat semua yayasan <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>

            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((yayasan) => (
                <YayasanCard key={yayasan.slug} yayasan={yayasan} />
              ))}
            </div>
          </div>
        </section>

        <section id="bukti" className="container-page py-20">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
                Bukti penerimaan
              </p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Uangnya jadi apa, barangnya ke siapa.</h2>
              <p className="mt-3 text-sm leading-relaxed text-foreground/70">
                Setiap donasi yang dikonfirmasi yayasan tercatat di halaman mereka, lengkap dengan
                item, jumlah, dan tanggal penerimaan. Bukan laporan bulanan yang tidak bisa
                diverifikasi.
              </p>
              <p className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-2 text-xs font-medium text-accent-foreground">
                <Users className="size-3.5" />
                {angka(stats.yayasan)} yayasan di {angka(stats.cities)} kota
              </p>
            </div>

            <ul className="space-y-3">
              {proofs.map((proof) => (
                <li
                  key={proof.id}
                  className="flex items-center gap-4 rounded-xl border border-border/80 bg-card p-4 shadow-soft"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-sm font-bold text-accent-foreground">
                    {proof.donor.slice(0, 2).toUpperCase()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{proof.item}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {proof.donor} · {proof.yayasanName}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs text-muted-foreground">{tanggal(proof.date)}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="daftar" className="container-page pb-20">
          <div className="overflow-hidden rounded-2xl bg-primary px-6 py-12 text-primary-foreground sm:px-12">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold sm:text-4xl">Yayasan kamu butuh bantuan?</h2>
              <p className="mt-3 max-w-xl text-primary-foreground/85">
                Pendaftaran yayasan dibuka bertahap. Kirim profil singkat dan daftar kebutuhan
                terbaru, kami hubungi untuk proses verifikasi.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild size="lg" variant="secondary" className="bg-card text-primary hover:bg-card/90">
                  <a href="mailto:halo@salingbantu.id?subject=Pendaftaran%20yayasan">
                    Kirim profil yayasan <ArrowRight className="size-4" />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="ghost"
                  className="text-primary-foreground hover:bg-white/10"
                >
                  <Link href="/jelajah">Lihat contoh yayasan</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div>
      <dd className="text-2xl font-extrabold tracking-tight">{value}</dd>
      {sub && <dd className="text-xs text-muted-foreground">{sub}</dd>}
      <dt className="mt-0.5 text-xs font-medium text-muted-foreground">{label}</dt>
    </div>
  );
}

function TrustCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-border/80 bg-card/70 p-4">
      <Icon className="size-4 text-primary" />
      <p className="mt-2 text-sm font-semibold">{title}</p>
      <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
    </div>
  );
}
