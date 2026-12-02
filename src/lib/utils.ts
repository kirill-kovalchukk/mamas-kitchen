export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const priceFormatter = new Intl.NumberFormat("uk-UA", {
  maximumFractionDigits: 2,
});

export function formatPrice(value: number) {
  return `${priceFormatter.format(value)} ₴`;
}

export function formatPricePerKg(value: number) {
  return `${formatPrice(value)}/кг`;
}

export function round2(n: number) {
  return Math.round(n * 100) / 100;
}

const qtyFormatter = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 });

export function formatQuantity(n: number) {
  return `${qtyFormatter.format(n)} кг`;
}

export const productGridClass =
  "grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6";