'use strict';

import createElement from './createElement.js';

const ERROR_MESSAGES = {'city-name': 'Please enter a city name.', 'city-id': 'Please enter a city ID.'};

export default class WeatherForm {
  constructor(formConfig, onSubmit) {
    this.formConfig = formConfig;
    this.onSubmit = onSubmit;

    this.form = this.render();
    this.els = this.form.elements;
    this.initEvents();
  }

  render() {
    return createElement({tag: 'form', class: 'weather-form', attr: { id: 'weather-form' }, childrens: this.formConfig});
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
    const { 'city-name': cityName, 'city-id': cityId } = this.els;
    const [activeInput, inactiveInput] = value === 'city-name' ? [cityName, cityId] : [cityId, cityName];

    inactiveInput.disabled = true, inactiveInput.value = '';
    activeInput.disabled = false, activeInput.focus();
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
    this.els['error-message'].textContent = ERROR_MESSAGES[messageOrType] ?? messageOrType;
    this.els['error-message'].hidden = false;

    invalidInput?.classList.add('input-error'), invalidInput?.focus();
  }

  clearError() {
    const { 'error-message': errorEl, 'city-name': cityName, 'city-id': cityId } = this.els;
    errorEl.textContent = '';
    errorEl.hidden = true;
    cityName.classList.remove('input-error');
    cityId.classList.remove('input-error');
  }

  resetResults(error = null, invalidInput = null) {
    const { 'temp-value': temp, 'wind-value': wind, 'humidity-value': humidity } = this.els;
    temp.textContent = '— °C';
    wind.textContent = '— m/s';
    humidity.textContent = '— %';

    if (error) {
      console.error('Failed to fetch weather:', error);
      this.showError(`Error: ${error.message}`, invalidInput);
    }
  }

  renderWeather({ main: { temp, humidity }, wind: { speed }, name, id }) {
    const {'temp-value': tempEl, 'wind-value': windEl, 'humidity-value': humidityEl, 'city-name': cityName, 'city-id': cityId} = this.els;

    tempEl.textContent = `${temp} °C`;
    windEl.textContent = `${speed} m/s`;
    humidityEl.textContent = `${humidity} %`;

    if (name) cityName.value = name;
    if (id) cityId.value = id;
  }

  reset() {
    this.form.reset();
    this.clearError();
    this.resetResults();
    this.els['city-name'].disabled = false;
    this.els['city-id'].disabled = true;
  }

  mount(container = document.body) {container.append(this.form)}
}
