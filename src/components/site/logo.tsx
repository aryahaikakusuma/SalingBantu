import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-2.5 rounded-lg", className)}
      aria-label="SalingBantu, ke beranda"
    >
      <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current">
          <path d="M12 20.2s-6.8-4-6.8-8.4a3.9 3.9 0 0 1 6.8-2.5 3.9 3.9 0 0 1 6.8 2.5c0 4.4-6.8 8.4-6.8 8.4Z" />
        </svg>
      </span>
      <span className="text-lg font-extrabold tracking-tight">
        Saling<span className="text-primary">Bantu</span>
      </span>
    </Link>
  );
}
