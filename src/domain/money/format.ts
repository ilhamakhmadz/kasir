/**
 * Util uang integer rupiah (§2.2, §5.4).
 * Nilai disimpan & dihitung sebagai integer. Format UI memakai locale id-ID.
 * Jangan pernah menyimpan string "Rp 10.000" ke database.
 */

const idNumber = new Intl.NumberFormat('id-ID');

/** Validasi bahwa nilai adalah integer rupiah yang aman. */
export function isRupiahInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value);
}

/** "Rp45.000". Negative diizinkan untuk ledger (mis. refund). */
export function formatRupiah(amount: number): string {
  if (!Number.isFinite(amount)) return 'Rp0';
  const rounded = Math.round(amount);
  const sign = rounded < 0 ? '-' : '';
  return `${sign}Rp${idNumber.format(Math.abs(rounded))}`;
}

/** Angka saja dengan pemisah ribuan, tanpa prefix Rp. */
export function formatNumber(amount: number): string {
  if (!Number.isFinite(amount)) return '0';
  return idNumber.format(Math.round(amount));
}

/**
 * Parse input teks user menjadi integer rupiah.
 * Menerima "45.000", "45000", "Rp 45.000". Mengembalikan null jika tidak valid.
 */
export function parseRupiah(input: string): number | null {
  const cleaned = input
    .replace(/[^0-9]/g, '')
    .replace(/^0+(?=\d)/, '');
  if (cleaned === '') return null;
  const value = Number(cleaned);
  return Number.isSafeInteger(value) ? value : null;
}
