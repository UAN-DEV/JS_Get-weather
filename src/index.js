"use strict";

import {API_KEY} from './config.js'
import {form, showError, clearError, resetResults, renderWeather} from "./functions.js";

const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const {
  'city-name': cityNameInput,
  'city-id': cityIdInput,
  'cancel-btn': cancelBtn,
} = form.elements;

cancelBtn.addEventListener("click", () => {
  form.reset();
  clearError();
  resetResults();
  cityNameInput.disabled = false;
  cityIdInput.disabled = true;
});

form.addEventListener("input", clearError);
form.addEventListener("submit", handleFormSubmit);
form.addEventListener('change', handleSearchTypeChange);


function handleSearchTypeChange({target:{name, value}}) {
  if (name !== 'searchType') return;

  clearError();
  const [activeInput, inactiveInput] = value === 'city-name'
    ? [cityNameInput, cityIdInput]
    : [cityIdInput, cityNameInput];

  inactiveInput.disabled = true;
  inactiveInput.value = '';
  activeInput.disabled = false;
  activeInput.focus();
}

async function handleFormSubmit(e) {
  e.preventDefault();
  clearError();

  const searchType = form.elements.searchType.value;
  const activeInput = searchType === 'city-name' ? cityNameInput : cityIdInput;
  const queryValue = activeInput.value.trim();

  if (!queryValue) {
    showError(
      searchType === 'city-name' ? 'Please enter a city name.' : 'Please enter a city ID.',
      activeInput
    );
    return;
  }

  const params = new URLSearchParams({
    [searchType === 'city-name' ? 'q' : 'id']: queryValue,
    units: 'metric',
    appid: API_KEY,
  });

  try {
    const response = await fetch(`${BASE_URL}?${params.toString()}`);
    const data = await response.json();

    console.log(data);

    if (!response.ok) {
      throw new Error(data.message || `HTTP error: ${response.status}`);
    }

    renderWeather(data);
  } catch (error) {
    console.error('Failed to fetch weather:', error);
    resetResults();
    showError(`Error: ${error.message}`, activeInput);
  }
}



