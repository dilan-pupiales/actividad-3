const display = document.getElementById('display');

function append(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = '';
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = 'Error';
  }
}

// Permitir uso del teclado
document.addEventListener('keydown', e => {
  if ('0123456789+-*/'.includes(e.key)) append(e.key);
  if (e.key === 'Enter') calculate();
  if (e.key === 'Escape') clearDisplay();
});