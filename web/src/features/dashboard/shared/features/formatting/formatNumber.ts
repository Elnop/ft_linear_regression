const NARROW_NO_BREAK_SPACE = ' ';
const MINUS = '−';
const COMPACT_FROM = 1e9;

function compactNumber(value: number): string {
  const [mantissa, exponent] = Math.abs(value).toExponential(1).split('e+');
  return `${value < 0 ? MINUS : ''}${mantissa}e${exponent}`;
}

function groupedNumber(magnitude: number, decimals: number): string {
  const [integerPart = '', fractionPart] = magnitude.toFixed(decimals).split('.');
  const grouped = integerPart.replaceAll(/\B(?=(\d{3})+(?!\d))/gu, NARROW_NO_BREAK_SPACE);
  return grouped + (fractionPart ? `.${fractionPart}` : '');
}

export function formatNumber(value: number | null | undefined, decimals = 0): string {
  if (value === null || value === undefined || Number.isNaN(value)) return '—';
  if (!Number.isFinite(value)) return value > 0 ? '∞' : `${MINUS}∞`;
  if (Math.abs(value) >= COMPACT_FROM) return compactNumber(value);
  const sign = value < 0 && Number(Math.abs(value).toFixed(decimals)) !== 0 ? MINUS : '';
  return sign + groupedNumber(Math.abs(value), decimals);
}
