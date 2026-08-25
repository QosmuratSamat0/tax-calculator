/**
 * Core Tax Calculation Logic for Tax Calculator App
 */

// Federal Tax Brackets for Single Filers (2024 standards)
const TAX_BRACKETS_2024 = [
  { min: 0, max: 11600, rate: 0.10 },
  { min: 11600, max: 47150, rate: 0.12 },
  { min: 47150, max: 100525, rate: 0.22 },
  { min: 100525, max: 191950, rate: 0.24 },
  { min: 191950, max: 243725, rate: 0.32 },
  { min: 243725, max: 609350, rate: 0.35 },
  { min: 609350, max: Infinity, rate: 0.37 }
];

const STANDARD_DEDUCTION_SINGLE = 14600;
const FICA_SOCIAL_SECURITY_RATE = 0.062; // 6.2% up to wage base limit
const FICA_MEDICARE_RATE = 0.0145;      // 1.45%

/**
 * Calculates progressive federal income tax based on taxable income.
 * @param {number} income Gross annual income
 * @param {number} customDeduction Optional itemized deduction override
 * @returns {object} Tax breakdown details
 */
function calculateTax(income, customDeduction = null) {
  if (typeof income !== 'number' || isNaN(income) || income < 0) {
    throw new Error('Invalid income value provided');
  }

  const deduction = (customDeduction !== null && customDeduction >= 0)
    ? customDeduction
    : STANDARD_DEDUCTION_SINGLE;

  const taxableIncome = Math.max(0, income - deduction);

  let federalTax = 0;
  const bracketBreakdown = [];

  for (const bracket of TAX_BRACKETS_2024) {
    if (taxableIncome > bracket.min) {
      const taxableAmountInBracket = Math.min(taxableIncome, bracket.max) - bracket.min;
      const taxInBracket = taxableAmountInBracket * bracket.rate;
      federalTax += taxInBracket;

      bracketBreakdown.push({
        ratePercentage: bracket.rate * 100,
        taxableAmount: Math.round(taxableAmountInBracket * 100) / 100,
        taxAmount: Math.round(taxInBracket * 100) / 100
      });
    }
  }

  // FICA Taxes (Social Security + Medicare)
  const socialSecurityTax = Math.min(income, 168600) * FICA_SOCIAL_SECURITY_RATE;
  const medicareTax = income * FICA_MEDICARE_RATE;
  const totalFicaTax = socialSecurityTax + medicareTax;

  const totalTax = federalTax + totalFicaTax;
  const netTakeHome = income - totalTax;
  const effectiveTaxRate = income > 0 ? (totalTax / income) * 100 : 0;
  const marginalTaxRate = getMarginalRate(taxableIncome) * 100;

  return {
    grossIncome: Math.round(income * 100) / 100,
    deduction: Math.round(deduction * 100) / 100,
    taxableIncome: Math.round(taxableIncome * 100) / 100,
    federalTax: Math.round(federalTax * 100) / 100,
    socialSecurityTax: Math.round(socialSecurityTax * 100) / 100,
    medicareTax: Math.round(medicareTax * 100) / 100,
    totalFicaTax: Math.round(totalFicaTax * 100) / 100,
    totalTax: Math.round(totalTax * 100) / 100,
    netTakeHome: Math.round(netTakeHome * 100) / 100,
    effectiveTaxRate: Math.round(effectiveTaxRate * 100) / 100,
    marginalTaxRate: Math.round(marginalTaxRate * 100) / 100,
    bracketBreakdown
  };
}

/**
 * Helper to determine marginal tax rate for a given taxable income.
 */
function getMarginalRate(taxableIncome) {
  for (let i = TAX_BRACKETS_2024.length - 1; i >= 0; i--) {
    if (taxableIncome > TAX_BRACKETS_2024[i].min) {
      return TAX_BRACKETS_2024[i].rate;
    }
  }
  return 0.10;
}

module.exports = {
  calculateTax,
  getMarginalRate,
  STANDARD_DEDUCTION_SINGLE,
  TAX_BRACKETS_2024
};
