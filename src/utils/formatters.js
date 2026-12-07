/**
 * Format a numeric value as Indian Rupees (INR) for illustrative display.
 * @param {number} amount
 * @returns {string}
 */
export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number.isFinite(amount) ? amount : 0);
}

/**
 * Format a numeric value with up to 2 decimals for NAV display.
 * @param {number} nav
 * @returns {string}
 */
export function formatNAV(nav) {
  return `₹${Number(nav || 0).toFixed(2)}`;
}

/**
 * Format percentage with explicit + sign for positive values.
 * @param {number} value
 * @returns {string}
 */
export function formatPercent(value) {
  const num = Number(value || 0);
  const sign = num > 0 ? '+' : '';
  return `${sign}${num.toFixed(1)}%`;
}

/**
 * Format day of month as an ordinal string (e.g. 1 -> "1st", 5 -> "5th").
 * @param {number} day
 * @returns {string}
 */
export function formatOrdinalDay(day) {
  const n = Number(day);
  if (n % 100 >= 11 && n % 100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1:
      return `${n}st`;
    case 2:
      return `${n}nd`;
    case 3:
      return `${n}rd`;
    default:
      return `${n}th`;
  }
}

/**
 * Calculate an illustrative future SIP corpus using monthly compounding.
 * Note: For educational / demo estimation only.
 * @param {number} monthlyAmount
 * @param {number} annualRatePercent
 * @param {number} years
 * @returns {{ invested: number, estimatedValue: number, estimatedGain: number }}
 */
export function projectSipCorpus(monthlyAmount, annualRatePercent, years) {
  const months = Math.max(1, Math.round(years * 12));
  const invested = monthlyAmount * months;
  const monthlyRate = annualRatePercent / 12 / 100;

  if (monthlyRate <= 0) {
    return { invested, estimatedValue: invested, estimatedGain: 0 };
  }

  const factor = (Math.pow(1 + monthlyRate, months) - 1) / monthlyRate;
  const estimatedValue = Math.round(monthlyAmount * factor * (1 + monthlyRate));
  const estimatedGain = Math.max(0, estimatedValue - invested);

  return { invested, estimatedValue, estimatedGain };
}

/**
 * Generate an illustrative demo SIP reference ID.
 * @returns {string}
 */
export function generateDemoSipReference() {
  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  return `SIP-DEMO-${randomDigits}`;
}
