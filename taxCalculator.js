function calculateTax(income) {
  const deduction = 14600;
  const taxableIncome = Math.max(0, income - deduction);
  const taxRate = 0.12;
  const federalTax = taxableIncome * taxRate;
  const totalTax = federalTax + (income * 0.0765);
  return {
    grossIncome: income,
    taxableIncome: taxableIncome,
    federalTax: federalTax,
    totalTax: totalTax
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { calculateTax };
}
