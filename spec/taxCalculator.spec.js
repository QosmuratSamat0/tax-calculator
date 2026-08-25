const { calculateTax, getMarginalRate, STANDARD_DEDUCTION_SINGLE } = require('../src/taxCalculator');

describe('Tax Calculator Unit Tests (Jasmine Framework)', () => {

  it('should correctly calculate taxes for income below standard deduction ($10,000)', () => {
    const result = calculateTax(10000);
    expect(result.taxableIncome).toBe(0);
    expect(result.federalTax).toBe(0);
    expect(result.socialSecurityTax).toBe(620);
    expect(result.medicareTax).toBe(145);
    expect(result.totalTax).toBe(765);
    expect(result.netTakeHome).toBe(9235);
  });

  it('should correctly calculate taxes for income in 12% bracket ($50,000)', () => {
    const result = calculateTax(50000);
    // Taxable = 50,000 - 14,600 = 35,400
    // Federal tax = 11,600 * 0.10 + (35,400 - 11,600) * 0.12 = 1,160 + 2,856 = 4,016
    expect(result.deduction).toBe(STANDARD_DEDUCTION_SINGLE);
    expect(result.taxableIncome).toBe(35400);
    expect(result.federalTax).toBe(4016);
    expect(result.socialSecurityTax).toBe(3100);
    expect(result.medicareTax).toBe(725);
  });

  it('should correctly handle custom itemized deduction', () => {
    const result = calculateTax(100000, 20000); // Gross $100k, Custom deduction $20k
    expect(result.deduction).toBe(20000);
    expect(result.taxableIncome).toBe(80000);
  });

  it('should throw an error for negative income values', () => {
    expect(() => calculateTax(-5000)).toThrowError('Invalid income value provided');
  });

  it('should throw an error for non-numeric income values', () => {
    expect(() => calculateTax('fifty thousand')).toThrowError('Invalid income value provided');
  });

  it('should accurately report marginal tax rate', () => {
    expect(getMarginalRate(10000)).toBe(0.10);
    expect(getMarginalRate(30000)).toBe(0.12);
    expect(getMarginalRate(60000)).toBe(0.22);
    expect(getMarginalRate(150000)).toBe(0.24);
  });

  it('should ensure net take-home plus total taxes equals gross income', () => {
    const income = 85000;
    const result = calculateTax(income);
    const sum = result.netTakeHome + result.totalTax;
    expect(Math.abs(sum - income)).toBeLessThan(0.01);
  });

});
