"use client";

import { useMemo, useState } from "react";
import { Building2, CheckCircle2, Info, Package, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input, Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { rupiah } from "@/lib/format";
import type { DonationKind, WishlistItem } from "@/lib/types";
import { cn } from "@/lib/utils";

const NOMINALS = [50_000, 100_000, 250_000, 500_000];
const PAYMENTS = [
  { id: "bank", label: "Transfer bank", icon: Building2 },
  { id: "ewallet", label: "E-wallet", icon: Wallet },
] as const;

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: DonationKind;
  item?: WishlistItem;
  yayasanName: string;
  maxQuantity?: number;
};

export function DonationModal({
  open,
  onOpenChange,
  mode,
  item,
  yayasanName,
  maxQuantity = 1,
}: Props) {
  const [step, setStep] = useState<"form" | "success">("form");
  const [quantity, setQuantity] = useState(1);
  const [amount, setAmount] = useState("100000");
  const [payment, setPayment] = useState<string>("bank");
  const [courier, setCourier] = useState<"self" | "pickup">("self");
  const [address, setAddress] = useState("");
  const [name, setName] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [note, setNote] = useState("");

  const numericAmount = Number(amount.replace(/\D/g, ""));
  const needsAddress = mode === "goods" && courier === "pickup";

  const canSubmit = useMemo(() => {
    if (!anonymous && name.trim().length < 2) return false;
    if (mode === "money") return numericAmount >= 10_000;
    if (quantity < 1 || quantity > maxQuantity) return false;
    if (needsAddress && address.trim().length < 10) return false;
    return true;
  }, [anonymous, name, mode, numericAmount, quantity, maxQuantity, needsAddress, address]);

  const summaryText =
    mode === "money"
      ? `${rupiah(numericAmount)} untuk ${yayasanName}`
      : `${quantity} ${item?.unit ?? "unit"} ${item?.name ?? "barang"} untuk ${yayasanName}`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent aria-describedby={undefined}>
        {step === "form" ? (
          <>
            <DialogTitle className="pr-8">
              {mode === "money" ? "Donasi dana" : `Kirim ${item?.name ?? "barang"}`}
            </DialogTitle>
            <DialogDescription>
              {mode === "money"
                ? `Dana akan diteruskan ke ${yayasanName} untuk kebutuhan pada wishlist mereka.`
                : `${yayasanName} akan mengonfirmasi begitu barang diterima.`}
            </DialogDescription>

            <p className="mt-4 flex gap-2 rounded-lg border border-gold/40 bg-gold/10 px-3 py-2 text-xs leading-relaxed text-gold-foreground">
              <Info className="mt-0.5 size-3.5 shrink-0" />
              Mode simulasi. Tidak ada pembayaran, penjemputan, atau data yang dikirim ke mana pun.
            </p>

            <div className="mt-5 space-y-5">
              {mode === "goods" ? (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="qty">Jumlah yang dikirim</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id="qty"
                        type="number"
                        inputMode="numeric"
                        min={1}
                        max={maxQuantity}
                        value={quantity}
                        onChange={(event) => {
                          const next = Number(event.target.value);
                          setQuantity(Number.isFinite(next) ? Math.min(next, maxQuantity) : 1);
                        }}
                        className="w-28"
                      />
                      <span className="text-sm text-muted-foreground">
                        {item?.unit ?? "unit"} · sisa {maxQuantity} dibutuhkan
                      </span>
                    </div>
                  </div>

                  <fieldset className="space-y-2">
                    <legend className="text-sm font-semibold">Metode pengiriman</legend>
                    <div className="grid gap-2 sm:grid-cols-2">
                      <CourierOption
                        checked={courier === "self"}
                        onSelect={() => setCourier("self")}
                        icon={<Package className="size-4" />}
                        title="Antar sendiri"
                        description="Kamu kirim langsung ke alamat yayasan."
                      />
                      <CourierOption
                        checked={courier === "pickup"}
                        onSelect={() => setCourier("pickup")}
                        icon={<Wallet className="size-4" />}
                        title="Dijemput kurir"
                        description="Kurir mengambil barang dari alamatmu."
                      />
                    </div>
                  </fieldset>

                  {needsAddress && (
                    <div className="space-y-2">
                      <Label htmlFor="address">Alamat penjemputan</Label>
                      <Textarea
                        id="address"
                        value={address}
                        onChange={(event) => setAddress(event.target.value)}
                        maxLength={240}
                        placeholder="Jalan, nomor, kota, kode pos"
                      />
                      <p className="text-xs text-muted-foreground">
                        Minimal 10 karakter. Tidak disimpan di mana pun.
                      </p>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="space-y-2">
                    <Label>Pilih nominal</Label>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {NOMINALS.map((nominal) => (
                        <button
                          key={nominal}
                          type="button"
                          onClick={() => setAmount(String(nominal))}
                          aria-pressed={numericAmount === nominal}
                          className={cn(
                            "h-10 rounded-lg border text-sm font-semibold transition-colors",
                            numericAmount === nominal
                              ? "border-primary bg-accent text-accent-foreground"
                              : "border-border bg-card text-foreground/70 hover:border-primary/40",
                          )}
                        >
                          {rupiah(nominal)}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="amount">Nominal lain</Label>
                    <Input
                      id="amount"
                      type="number"
                      inputMode="numeric"
                      min={10_000}
                      step={5_000}
                      max={100_000_000}
                      value={amount}
                      onChange={(event) => setAmount(event.target.value)}
                    />
                    <p className="text-xs text-muted-foreground">Minimal Rp 10.000.</p>
                  </div>

                  <fieldset className="space-y-2">
                    <legend className="text-sm font-semibold">Metode pembayaran</legend>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {PAYMENTS.map((option) => {
                        const Icon = option.icon;
                        return (
                          <label
                            key={option.id}
                            className={cn(
                              "flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2.5 text-sm",
                              payment === option.id
                                ? "border-primary bg-accent text-accent-foreground"
                                : "border-border bg-card hover:border-primary/40",
                            )}
                          >
                            <input
                              type="radio"
                              name="payment"
                              value={option.id}
                              checked={payment === option.id}
                              onChange={() => setPayment(option.id)}
                              className="accent-[var(--color-primary)]"
                            />
                            <Icon className="size-4" />
                            {option.label}
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                </>
              )}

              <div className="space-y-2">
                <Label htmlFor="name">Nama donatur</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  maxLength={60}
                  autoComplete="name"
                  disabled={anonymous}
                  placeholder="Nama yang ditampilkan"
                />
                <label className="flex items-center gap-2 text-xs text-muted-foreground">
                  <input
                    type="checkbox"
                    checked={anonymous}
                    onChange={(event) => setAnonymous(event.target.checked)}
                    className="accent-[var(--color-primary)]"
                  />
                  Sembunyikan nama saya (Hamba Allah)
                </label>
              </div>

              <div className="space-y-2">
                <Label htmlFor="note">Pesan untuk yayasan (opsional)</Label>
                <Textarea
                  id="note"
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  maxLength={280}
                  placeholder="Semoga bermanfaat"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
              <DialogClose asChild>
                <Button variant="ghost" type="button">
                  Batal
                </Button>
              </DialogClose>
              <Button type="button" disabled={!canSubmit} onClick={() => setStep("success")}>
                {mode === "money" ? "Lanjut donasi" : "Lanjut kirim"}
              </Button>
            </div>
          </>
        ) : (
          <div className="py-2 text-center">
            <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-accent text-primary">
              <CheckCircle2 className="size-7" />
            </span>
            <DialogTitle className="mt-4">Terima kasih</DialogTitle>
            <DialogDescription>
              {summaryText}
              {!anonymous && name.trim() ? ` dari ${name.trim()}` : ""}.
            </DialogDescription>
            <p className="mt-4 rounded-lg border border-gold/40 bg-gold/10 px-3 py-2 text-left text-xs leading-relaxed text-gold-foreground">
              Ini simulasi. Belum ada donasi yang tercatat, dibayar, atau dikirim. Saat backend dan
              payment gateway aktif, langkah ini akan membuat permintaan donasi sungguhan.
            </p>
            <div className="mt-5 flex justify-center">
              <DialogClose asChild>
                <Button type="button">Selesai</Button>
              </DialogClose>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function CourierOption({
  checked,
  onSelect,
  icon,
  title,
  description,
}: {
  checked: boolean;
  onSelect: () => void;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <label
      className={cn(
        "flex cursor-pointer items-start gap-2 rounded-lg border p-3 text-sm",
        checked
          ? "border-primary bg-accent text-accent-foreground"
          : "border-border bg-card hover:border-primary/40",
      )}
    >
      <input
        type="radio"
        checked={checked}
        onChange={onSelect}
        className="mt-0.5 accent-[var(--color-primary)]"
      />
      <span>
        <span className="flex items-center gap-1.5 font-semibold">
          {icon} {title}
        </span>
        <span className="mt-0.5 block text-xs font-normal text-muted-foreground">{description}</span>
      </span>
    </label>
  );
}
