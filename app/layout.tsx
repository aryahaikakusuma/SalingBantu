import type { Metadata, Viewport } from "next";
import { Baloo_2, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const baloo = Baloo_2({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-baloo",
  weight: ["700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://saling-bantu.vercel.app"),
  title: {
    default: "SalingBantu — Donasi Tepat Sasaran",
    template: "%s — SalingBantu",
  },
  description:
    "Yayasan menuliskan kebutuhan nyata mereka. Kamu memilih apa yang ingin dibantu — barang atau dana — dan menerima bukti penerimaan.",
  applicationName: "SalingBantu",
  keywords: ["donasi", "yayasan", "panti asuhan", "panti jompo", "pesantren", "wishlist kebutuhan"],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "SalingBantu",
    title: "SalingBantu — Donasi Tepat Sasaran",
    description:
      "Platform donasi berbasis wishlist nyata dari yayasan terverifikasi di Indonesia.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "SalingBantu — Donasi Tepat Sasaran",
    description:
      "Platform donasi berbasis wishlist nyata dari yayasan terverifikasi di Indonesia.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#fafaf8",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${jakarta.variable} ${baloo.variable}`}>
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
