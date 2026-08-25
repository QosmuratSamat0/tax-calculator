document.getElementById('calcBtn').addEventListener('click', function() {
  const income = parseFloat(document.getElementById('income').value);
  if (!isNaN(income) && income >= 0) {
    const tax = calculateTax(income);
    document.getElementById('result').innerText = 'Total Tax: $' + tax.totalTax.toFixed(2);
  } else {
    document.getElementById('result').innerText = 'Please enter a valid income amount.';
  }
});
