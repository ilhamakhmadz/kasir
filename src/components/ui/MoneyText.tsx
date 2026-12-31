import { Text, type TextProps } from 'react-native';

import { formatRupiah } from '@/domain/money/format';

/**
 * Merender nilai integer rupiah sebagai teks ber-format id-ID.
 * Selalu lewat komponen ini agar UI konsisten dan DB tetap integer.
 */
export function MoneyText({ amount, ...rest }: { amount: number } & TextProps) {
  return <Text {...rest}>{formatRupiah(amount)}</Text>;
}
