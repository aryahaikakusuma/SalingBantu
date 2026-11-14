import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/site/logo";

const links = [
  { href: "/jelajah", label: "Jelajah yayasan" },
  { href: "/#cara-kerja", label: "Cara kerja" },
  { href: "/#bukti", label: "Bukti penerimaan" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-foreground/70 transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button asChild size="sm">
            <Link href="/jelajah">Mulai berdonasi</Link>
          </Button>
        </div>

        <details className="relative md:hidden">
          <summary className="flex cursor-pointer list-none items-center rounded-lg border border-border px-3 py-2 text-sm font-semibold">
            Menu
          </summary>
          <nav
            aria-label="Navigasi seluler"
            className="absolute right-0 top-12 w-56 rounded-xl border border-border bg-card p-2 shadow-lift"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-accent"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/jelajah"
              className="mt-1 block rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground"
            >
              Mulai berdonasi
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
