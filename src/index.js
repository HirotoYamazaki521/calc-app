const { add, subtract, multiply, divide, power } = require('./calculator');

const args = process.argv.slice(2);
if (args.length !== 3) {
  console.log('Usage: node src/index.js <num1> <operator> <num2>');
  console.log('Operators: +, -, *, /, **');
  process.exit(1);
}

const num1 = parseFloat(args[0]);
const operator = args[1];
const num2 = parseFloat(args[2]);

let result;
try {
  switch (operator) {
    case '+':
      result = add(num1, num2);
      break;
    case '-':
      result = subtract(num1, num2);
      break;
    case '*':
      result = multiply(num1, num2);
      break;
    case '/':
      result = divide(num1, num2);
      break;
    case '**':
      result = power(num1, num2);
      break;
    default:
      throw new Error('Invalid operator');
  }
  console.log(`Result: ${result}`);
} catch (error) {
  console.error(`Error: ${error.message}`);
}