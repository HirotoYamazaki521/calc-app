const express = require('express');
const { add, subtract, multiply, divide, power } = require('../calculator');

const router = express.Router();

const VALID_OPERATORS = ['+', '-', '*', '/', '**'];

router.post('/calculate', (req, res) => {
  const { a, b, operator } = req.body;

  // Validate inputs
  if (typeof a !== 'number' || !isFinite(a)) {
    return res.status(400).json({ error: 'Invalid value for a' });
  }
  if (typeof b !== 'number' || !isFinite(b)) {
    return res.status(400).json({ error: 'Invalid value for b' });
  }
  if (!VALID_OPERATORS.includes(operator)) {
    return res.status(400).json({ error: `Invalid operator. Must be one of: ${VALID_OPERATORS.join(', ')}` });
  }

  try {
    let result;
    switch (operator) {
      case '+':
        result = add(a, b);
        break;
      case '-':
        result = subtract(a, b);
        break;
      case '*':
        result = multiply(a, b);
        break;
      case '/':
        result = divide(a, b);
        break;
      case '**':
        result = power(a, b);
        break;
    }
    return res.json({ result });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

module.exports = router;
