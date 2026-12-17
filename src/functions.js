'use strict'

export const form = document.getElementById('weather-form');
const {
  'city-name': cityNameInput,
  'city-id': cityIdInput,
  'error-message': errorEl,
  'temp-value': tempValueEl,
  'wind-value': windValueEl,
  'humidity-value': humidityValueEl,
} = form.elements;

export function showError(message, invalidInput = null) {
  errorEl.textContent = message;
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
  tempValueEl.textContent = '—';
  windValueEl.textContent = '—';
  humidityValueEl.textContent = '—';
}

export function renderWeather({ main: { temp, humidity }, wind: { speed } }) {
  tempValueEl.textContent = `${temp} °C`;
  windValueEl.textContent = `${speed} m/s`;
  humidityValueEl.textContent = `${humidity} %`;
}