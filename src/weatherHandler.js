'use strict';

import { API_KEY } from './config.js';

const host = ['api', 'openweathermap', 'org'].join('.');
const path = ['data', '2.5', 'weather'].join('/');
const BASE_URL = `https://${host}/${path}`;

export default async function handleWeatherSubmit({ searchType, queryValue, activeInput }, formInstance) {
  const params = new URLSearchParams(
    {[searchType === 'city-name' ? 'q' : 'id']: queryValue, units: 'metric', appid: API_KEY}
  );

  try {
    const response = await fetch(`${BASE_URL}?${params.toString()}`);
    const data = await response.json();
    console.log(data);

    if (!response.ok) {throw new Error(data.message || `HTTP error: ${response.status}`)}

    formInstance.renderWeather(data);
  } catch (error) {formInstance.resetResults(error, activeInput)}
}
