// The four amounts shown on the Main screen.
export type PayResult = {
  regularPay: number;
  overtimePay: number;
  totalPay: number;
  tax: number;
};

// Accept a nonnegative decimal with a dot or comma.
function readNumber(text: string) {
  const value = text.trim();
  if (!/^(\d+([.,]\d*)?|[.,]\d+)$/.test(value)) {
    return NaN;
  }
  return Number(value.replace(',', '.'));
}

// Check the inputs before calculating the pay amounts.
export function calculatePay(hoursText: string, rateText: string, taxText: string): PayResult | string {
  const hours = readNumber(hoursText);
  const rate = readNumber(rateText);
  const taxRate = readNumber(taxText);

  if (!Number.isFinite(hours)) return 'Enter a valid number of hours.';
  if (!Number.isFinite(rate)) return 'Enter a valid hourly rate.';
  if (!Number.isFinite(taxRate) || taxRate > 100) return 'Enter a tax rate from 0 to 100.';

  let regularPay = hours * rate;
  let overtimePay = 0;
  if (hours > 40) {
    regularPay = 40 * rate;
    overtimePay = (hours - 40) * rate * 1.5;
  }

  const totalPay = regularPay + overtimePay;
  // The assignment applies tax to regular pay.
  const tax = regularPay * (taxRate / 100);
  if (!Number.isFinite(totalPay)) return 'The total is too large. Enter smaller numbers.';

  return { regularPay, overtimePay, totalPay, tax };
}
