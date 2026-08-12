
  const input = document.getElementById('temp-value');
  const errorText = document.getElementById('input-error');
  const convertBtn = document.getElementById('convert-btn');
  const resultsEl = document.getElementById('results');
  const banner = document.getElementById('abs-zero-banner');
  const unitRadios = document.querySelectorAll('input[name="unit"]');

  const ABS_ZERO = { C: -273.15, F: -459.67, K: 0 };

  function getSelectedUnit() {
    return document.querySelector('input[name="unit"]:checked').value;
  }

  // Live validation: numeric check only. Runs on every keystroke.
  function validateInput() {
    const raw = input.value.trim();

    resultsEl.innerHTML = '';
    banner.classList.remove('visible');
    banner.textContent = '';

    if (raw === '') {
      errorText.textContent = '';
      input.classList.remove('is-error');
      convertBtn.disabled = false;
      return { valid: false, silent: true };
    }

    const isNumeric = /^-?\d*\.?\d+$/.test(raw);

    if (!isNumeric) {
      errorText.textContent = 'Enter a numeric value only (e.g. -40 or 21.5)';
      input.classList.add('is-error');
      convertBtn.disabled = true;
      return { valid: false, silent: false };
    }

    errorText.textContent = '';
    input.classList.remove('is-error');
    convertBtn.disabled = false;
    return { valid: true, value: parseFloat(raw) };
  }

  function toCelsius(value, unit) {
    if (unit === 'C') return value;
    if (unit === 'F') return (value - 32) * (5 / 9);
    if (unit === 'K') return value - 273.15;
  }

  function fromCelsius(celsius) {
    return {
      C: celsius,
      F: celsius * (9 / 5) + 32,
      K: celsius + 273.15
    };
  }

  function formatVal(n) {
    return (Math.round(n * 100) / 100).toFixed(2);
  }

  const UNIT_SYMBOLS = { C: '°C', F: '°F', K: 'K' };
  const UNIT_NAMES = { C: 'Celsius', F: 'Fahrenheit', K: 'Kelvin' };

  function renderResults(celsiusValue, inputUnit) {
    const all = fromCelsius(celsiusValue);
    const order = ['C', 'F', 'K'];

    resultsEl.innerHTML = '';

    order.forEach((unit, i) => {
      const row = document.createElement('div');
      row.className = 'result-row' + (unit === inputUnit ? ' is-input' : '');

      const label = document.createElement('span');
      label.className = 'unit-label';
      label.textContent = UNIT_NAMES[unit];

      const value = document.createElement('span');
      value.className = 'unit-value';
      value.textContent = `${formatVal(all[unit])} ${UNIT_SYMBOLS[unit]}`;

      row.appendChild(label);
      row.appendChild(value);
      resultsEl.appendChild(row);

      // staggered reveal
      setTimeout(() => row.classList.add('visible'), i * 80);
    });
  }

  function showAbsoluteZeroError(unit, value) {
    resultsEl.innerHTML = '';
    banner.textContent =
      `${formatVal(value)} ${UNIT_SYMBOLS[unit]} is below absolute zero. ` +
      `The lowest possible temperature in ${UNIT_NAMES[unit]} is ${formatVal(ABS_ZERO[unit])} ${UNIT_SYMBOLS[unit]}.`;
    banner.classList.add('visible');
  }

  function runConversion() {
    const state = validateInput();
    if (!state.valid) return;

    const unit = getSelectedUnit();
    const value = state.value;

    if (value < ABS_ZERO[unit] - 1e-9) {
      showAbsoluteZeroError(unit, value);
      return;
    }

    const celsius = toCelsius(value, unit);
    renderResults(celsius, unit);
  }

  input.addEventListener('input', validateInput);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') runConversion();
  });
  unitRadios.forEach(r => r.addEventListener('change', () => {
    if (input.value.trim() !== '') runConversion();
  }));
  convertBtn.addEventListener('click', runConversion);
