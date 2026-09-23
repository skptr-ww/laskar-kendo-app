
export function formatStringRoundedWithCommas(value: number, decimalPlaces: number = 0): string {
  const multiplier = Math.pow(10, decimalPlaces);
  const roundedValue = Math.round(value * multiplier) / multiplier;
  return roundedValue.toLocaleString('en-US', { minimumFractionDigits: decimalPlaces, maximumFractionDigits: decimalPlaces });
}
