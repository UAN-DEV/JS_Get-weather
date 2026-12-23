'use strict';

import createElement from './createElement.js';

const ERROR_MESSAGES = { name: 'Please enter a city name.', code: 'Please enter a city ID.' };

export default class WeatherForm {
  constructor(formConfig, onSubmit) {
    this.formConfig = formConfig;
    this.onSubmit = onSubmit;
    this.form = createElement(this.formConfig);
    for (const el of this.form.querySelectorAll('[id]')) this[`${el.id}El`] = el;
    this.initEvents();
  }

  initEvents() {
    this.form.addEventListener('input', () => this.clearError());
    this.form.addEventListener('change', (e) => this.handleSearchTypeChange(e));
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    this.cancelEl.addEventListener('click', () => this.handleReset());
  }

  handleSearchTypeChange({ target: { name, value } }) {
    if (name !== 'searchType') return;

    this.clearError();

    const [activeInput, inactiveInput] = value === 'name' ? [this.nameEl, this.codeEl] : [this.codeEl, this.nameEl];
    ([inactiveInput.disabled, inactiveInput.value, activeInput.disabled] = [true, '', false]);
    activeInput.focus();
  }

  handleSubmit(e) {
    e.preventDefault(), this.clearError(); 
    const searchType = this.form.elements.searchType.value;
    const activeInput = this[`${searchType}El`];
    const queryValue = activeInput.value.trim();
    if (!queryValue) return this.showError(searchType, activeInput);

    this.onSubmit({ searchType, queryValue, activeInput }, this);
  }

  showError(messageOrType, invalidInput = null) {
    this.errorEl.textContent = ERROR_MESSAGES[messageOrType] ?? messageOrType;
    this.errorEl.hidden = false;
    invalidInput?.classList.add('input-error');
    invalidInput?.focus();
  }

  clearError() {
    this.errorEl.textContent = '';
    this.errorEl.hidden = true;
    this.nameEl.classList.remove('input-error');
    this.codeEl.classList.remove('input-error');
  }

  resetResults(error = null, invalidInput = null) {
    this.tempEl.textContent = '— °C';
    this.windEl.textContent = '— m/s';
    this.humidityEl.textContent = '— %';

    if (error) {
      console.error('Failed to fetch weather:', error);
      this.showError(`Error: ${error.message}`, invalidInput);
    }
  }

  renderWeather({ main: { temp, humidity }, wind: { speed }, name, id }) {
    this.tempEl.textContent = `${temp} °C`;
    this.windEl.textContent = `${speed} m/s`;
    this.humidityEl.textContent = `${humidity} %`;
    if (name) this.nameEl.value = name;
    if (id) this.codeEl.value = id;
  }

  handleReset() {
    this.nameEl.value = '';
    this.codeEl.value = '';
    this.clearError();
    this.resetResults();
    const searchType = this.form.elements.searchType.value;
    this[`${searchType}El`].focus();
  }

  mount(container = document.body) { container.append(this.form) }
}
