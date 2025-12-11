// Array to store the history of calculations
let calculationHistory = [];

// Function to add two numbers
function add(num1, num2) {
  const result = num1 + num2;
  addToHistory(num1, num2, '+', result);
  return result;
}

// Function to subtract two numbers
function subtract(num1, num2) {
  const result = num1 - num2;
  addToHistory(num1, num2, '-', result);
  return result;
}

// Function to multiply two numbers
function multiply(num1, num2) {
  const result = num1 * num2;
  addToHistory(num1, num2, '*', result);
  return result;
}

// Function to divide two numbers (handles division by zero)
function divide(num1, num2) {
  if (num2 === 0) {
    console.error("Error: Division by zero is not allowed.");
    return null;
  }
  const result = num1 / num2;
  addToHistory(num1, num2, '/', result);
  return result;
}

// Function to add a calculation to the history
function addToHistory(operand1, operand2, operator, result) {
  calculationHistory.push({
    operand1: operand1,
    operand2: operand2,
    operator: operator,
    result: result
  });
}

// Function to display the calculation history
function displayHistory() {
  if (calculationHistory.length === 0) {
    console.log("You have no stored calculations.");
  } else {
    console.log("Calculation History:");
    calculationHistory.forEach((calc, index) => {
      console.log(`${index + 1}: ${calc.operand1} ${calc.operator} ${calc.operand2} = ${calc.result}`);
    });
  }
}

// Example usage (for testing purposes):
add(5, 3);          // 5 + 3 = 8
subtract(10, 4);    // 10 - 4 = 6
multiply(7, 2);     // 7 * 2 = 14
divide(20, 5);      // 20 / 5 = 4
divide(10, 0);      // Error: Division by zero

displayHistory();   // Displays the history