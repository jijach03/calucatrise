let display = document.getElementById('display');
let buttons = document.querySelectorAll('.buttons button');
let themeButtons = document.querySelectorAll('[data-theme]');
let calculator = document.querySelector('.calculator');
let expression = '';
function updateDisplay() {
  display.textContent = expression || '0';
}
buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    let val = btn.textContent;
    if (btn.classList.contains('del')) {
      expression = expression.slice(0, -1);
    } else if (btn.classList.contains('reset')) {
      expression = '';
    } else if (btn.classList.contains('equal')) {
      try {
        expression = eval(expression.replace(/×/g, '*').replace(/÷/g, '/')).toString();
      } catch {
        expression = 'Error';
      }
    } else {
      expression += val;
    }
    updateDisplay();
  });
});
themeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    calculator.className = 'calculator theme-' + btn.dataset.theme;
    localStorage.setItem('theme', btn.dataset.theme);
  });
});
window.addEventListener('DOMContentLoaded', () => {
  let savedTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? '1' : '2');
  calculator.className = 'calculator theme-' + savedTheme;
});
