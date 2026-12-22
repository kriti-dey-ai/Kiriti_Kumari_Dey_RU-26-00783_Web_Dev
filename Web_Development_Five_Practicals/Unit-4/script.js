// Each operation has its own function.
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) { return 'Error: division by zero is not allowed.'; }
  return a / b;
}
function calculate(operation) {
  const first = document.getElementById('a');
  const second = document.getElementById('b');
  const output = document.getElementById('result');
  if (first.value === '' || second.value === '') {
    output.textContent = 'Please enter both numbers.';
    return;
  }
  const a = Number(first.value), b = Number(second.value);
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    output.textContent = 'Please enter valid numbers.';
    return;
  }
  const result = operation(a, b);
  output.textContent = typeof result === 'number' && !Number.isFinite(result)
    ? 'Error: result is out of range.' : 'Result: ' + result;
}
document.getElementById('add').addEventListener('click', function() { calculate(add); });
document.getElementById('subtract').addEventListener('click', function() { calculate(subtract); });
document.getElementById('multiply').addEventListener('click', function() { calculate(multiply); });
document.getElementById('divide').addEventListener('click', function() { calculate(divide); });
