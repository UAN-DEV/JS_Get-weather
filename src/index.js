'use strict';

import weatherFormConfig from './formConfig.js';
import WeatherForm from './weatherForm.js';
import handleWeatherSubmit from './weatherHandler.js';

const weatherForm = new WeatherForm(weatherFormConfig, handleWeatherSubmit);

weatherForm.mount();
