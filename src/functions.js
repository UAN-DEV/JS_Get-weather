'use strict'

export const form = document.getElementById('weather-form');
const {
  'city-name': cityNameInput,
  'city-id': cityIdInput,
  'error-message': errorEl,
  'temp-value': tempValueEl,
  'wind-value': windValueEl,
  'humidity-value': humidityValueEl,
  'cancel-btn': cancelBtn,
} = form.elements;

cancelBtn.addEventListener("click", () => {
  form.reset(), clearError(), resetResults();
  cityNameInput.disabled = false;
  cityIdInput.disabled = true;
});

const ERROR_MESSAGES = {'city-name': 'Please enter a city name.', 'city-id': 'Please enter a city ID.'};
export function showError(messageOrType, invalidInput = null) {
  errorEl.textContent = ERROR_MESSAGES[messageOrType] ?? messageOrType;
  errorEl.hidden = false;

  if (invalidInput) {
    invalidInput.classList.add('input-error');
    invalidInput.focus();
  }
}

export function clearError() {
  errorEl.textContent = '';
  errorEl.hidden = true;
  cityNameInput.classList.remove('input-error');
  cityIdInput.classList.remove('input-error');
}

export function resetResults() {
  tempValueEl.textContent = '— °C';
  windValueEl.textContent = '— m/s';
  humidityValueEl.textContent = '— %';
}

export function renderWeather({ main: { temp, humidity }, wind: { speed }, name }) {
  tempValueEl.textContent = `${temp} °C`;
  windValueEl.textContent = `${speed} m/s`;
  humidityValueEl.textContent = `${humidity} %`;
  if (cityNameInput.disabled && name) cityNameInput.value = name;
}