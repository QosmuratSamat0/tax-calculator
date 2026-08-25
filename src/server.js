const express = require('express');
const cors = require('cors');
const path = require('path');
const { calculateTax } = require('./taxCalculator');

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Health Check Endpoint (vital for Kubernetes & IBM Cloud Code Engine probes)
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'UP',
    timestamp: new Date().toISOString(),
    service: 'Tax Calculator API',
    version: '1.0.0'
  });
});

// Calculate Tax API Endpoint
app.post('/api/calculate', (req, res) => {
  try {
    const { income, deduction } = req.body;
    const numIncome = parseFloat(income);
    const numDeduction = deduction !== undefined && deduction !== null ? parseFloat(deduction) : null;

    if (isNaN(numIncome) || numIncome < 0) {
      return res.status(400).json({
        error: 'Invalid income amount. Income must be a positive number.'
      });
    }

    const result = calculateTax(numIncome, numDeduction);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start Server
if (require.main === module) {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Tax Calculator Application running on http://0.0.0.0:${PORT}`);
  });
}

module.exports = app;
