let calculation = localStorage.getItem('calculation') || '';

function updateCalculation(values) {
  const resulEl = document.querySelector('.js-result');
  calculation += values;

  localStorage.setItem('calculation', calculation);
  resulEl.innerHTML = calculation;
  console.log(calculation);

  if (values === 'cleared') {
    calculation = '';
    resulEl.innerHTML = 0;
  }
}