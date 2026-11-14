const rupiahFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});

const numberFormatter = new Intl.NumberFormat("id-ID");

export function rupiah(value: number): string {
  return rupiahFormatter.format(value);
}

export function tanggal(isoDate: string): string {
  return dateFormatter.format(new Date(`${isoDate}T00:00:00+07:00`));
}

export function angka(value: number): string {
  return numberFormatter.format(value);
}

export function persen(value: number): string {
  return `${Math.round(value)}%`;
}
