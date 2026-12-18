'use strict';

import createElement from './createElement.js';

const ERROR_MESSAGES = {'city-name': 'Please enter a city name.', 'city-id': 'Please enter a city ID.'};

export default class WeatherForm {
  constructor(formConfig, onSubmit) {
    this.formConfig = formConfig;
    this.onSubmit = onSubmit;
    this.form = createElement(this.formConfig)
    this.els = this.form.elements;
    this.errorEl = this.els['error-message'];
    this.cityNameEl = this.els['city-name'];
    this.cityIdEl = this.els['city-id'];
    this.tempEl = this.els['temp-value'];
    this.windEl = this.els['wind-value'];
    this.humidityEl = this.els['humidity-value'];
    this.initEvents();
  }

  initEvents() {
    this.form.addEventListener('input', () => this.clearError());
    this.form.addEventListener('change', (e) => this.handleSearchTypeChange(e));
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    this.els['cancel-btn'].addEventListener('click', () => this.reset());
  }

  handleSearchTypeChange({ target: { name, value } }) {
    if (name !== 'searchType') return;

    this.clearError();
    const [activeInput, inactiveInput] = value === 'city-name' ? [this.cityNameEl, this.cityIdEl] : [this.cityIdEl, this.cityNameEl];

    ([inactiveInput.disabled, inactiveInput.value, activeInput.disabled] = [true, '', false]);
    activeInput.focus();
  }

  handleSubmit(e) {
    e.preventDefault();
    this.clearError();

    const searchType = this.els.searchType.value;
    const activeInput = this.els[searchType];
    const queryValue = activeInput.value.trim();

    if (!queryValue) return this.showError(searchType, activeInput);

    this.onSubmit({ searchType, queryValue, activeInput }, this);
  }

  showError(messageOrType, invalidInput = null) {
    this.errorEl.textContent = ERROR_MESSAGES[messageOrType] ?? messageOrType;
    this.errorEl.hidden = false;

    invalidInput?.classList.add('input-error'), invalidInput?.focus();
  }

  clearError() {
    this.errorEl.textContent = '';
    this.errorEl.hidden = true;
    this.cityNameEl.classList.remove('input-error');
    this.cityIdEl.classList.remove('input-error');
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

    if (name) this.cityNameEl.value = name;
    if (id) this.cityIdEl.value = id;
  }

  reset() {
    this.form.reset();
    this.clearError();
    this.resetResults();
    this.cityNameEl.disabled = false;
    this.cityIdEl.disabled = true;
  }

  mount(container = document.body) {container.append(this.form)}
}
