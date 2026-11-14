import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-2 rounded-lg", className)}
      aria-label="SalingBantu, ke beranda"
    >
      <Image
        src="/brand/logo-mark.png"
        alt=""
        width={36}
        height={36}
        priority
        className="size-9 shrink-0"
      />
      <span className="font-brand text-[1.35rem] font-bold leading-none tracking-[-0.01em]">
        Saling<span className="text-primary">Bantu</span>
      </span>
    </Link>
  );
}
