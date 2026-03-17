(function () {
  var state = {
    currentInput: '0',
    firstOperand: null,
    operator: null,
    waitingForSecond: false,
  };

  var currentDisplay = document.getElementById('current');
  var expressionDisplay = document.getElementById('expression');

  function updateDisplay() {
    currentDisplay.textContent = state.currentInput;
    currentDisplay.classList.remove('error');
  }

  function showError(message) {
    currentDisplay.textContent = message;
    currentDisplay.classList.add('error');
    expressionDisplay.textContent = '';
  }

  function handleNumber(num) {
    if (state.waitingForSecond) {
      state.currentInput = num === '.' ? '0.' : num;
      state.waitingForSecond = false;
    } else {
      if (num === '.' && state.currentInput.includes('.')) return;
      if (state.currentInput === '0' && num !== '.') {
        state.currentInput = num;
      } else {
        state.currentInput += num;
      }
    }
    updateDisplay();
  }

  function handleOperator(op) {
    var current = parseFloat(state.currentInput);
    state.firstOperand = current;
    state.operator = op;
    state.waitingForSecond = true;

    var opLabel = { '+': '+', '-': '-', '*': '×', '/': '÷', '**': '^' }[op] || op;
    expressionDisplay.textContent = state.currentInput + ' ' + opLabel;

    document.querySelectorAll('.btn-operator').forEach(function (btn) {
      btn.classList.remove('active');
    });
    document.querySelector('[data-operator="' + op + '"]').classList.add('active');
  }

  function handleEquals() {
    if (state.firstOperand === null || state.operator === null) return;
    if (state.waitingForSecond) return;

    var second = parseFloat(state.currentInput);
    var opLabel = { '+': '+', '-': '-', '*': '×', '/': '÷', '**': '^' }[state.operator] || state.operator;
    expressionDisplay.textContent = state.firstOperand + ' ' + opLabel + ' ' + second + ' =';

    fetch('/api/calculate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ a: state.firstOperand, b: second, operator: state.operator }),
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (data.error) {
          showError(data.error);
        } else {
          state.currentInput = String(data.result);
          updateDisplay();
        }
        state.firstOperand = null;
        state.operator = null;
        state.waitingForSecond = false;
        document.querySelectorAll('.btn-operator').forEach(function (btn) {
          btn.classList.remove('active');
        });
      })
      .catch(function () {
        showError('Network error');
        state.firstOperand = null;
        state.operator = null;
        state.waitingForSecond = false;
      });
  }

  function handleClear() {
    state.currentInput = '0';
    state.firstOperand = null;
    state.operator = null;
    state.waitingForSecond = false;
    expressionDisplay.textContent = '';
    currentDisplay.classList.remove('error');
    updateDisplay();
    document.querySelectorAll('.btn-operator').forEach(function (btn) {
      btn.classList.remove('active');
    });
  }

  document.querySelectorAll('.btn-number').forEach(function (btn) {
    btn.addEventListener('click', function () {
      handleNumber(btn.dataset.number);
    });
  });

  document.querySelectorAll('.btn-operator').forEach(function (btn) {
    btn.addEventListener('click', function () {
      handleOperator(btn.dataset.operator);
    });
  });

  document.querySelector('[data-action="equals"]').addEventListener('click', handleEquals);
  document.querySelector('[data-action="clear"]').addEventListener('click', handleClear);
})();
