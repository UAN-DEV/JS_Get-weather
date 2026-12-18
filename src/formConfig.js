'use strict';

const cityNameInputConfig = 
{tag: 'input', attr: { type: 'text', id: 'city-name', name: 'cityName', placeholder: 'Enter city name' }};
const cityIdInputConfig = 
{tag: 'input', attr: { type: 'text', id: 'city-id', name: 'cityId', placeholder: 'Enter city ID', disabled: '' }};

const tempOutputConfig = {tag: 'output', class: 'item-value', attr: { id: 'temp-value' }, text: '— °C'};
const windOutputConfig = {tag: 'output', class: 'item-value', attr: { id: 'wind-value' }, text: '— m/s'};
const humidityOutputConfig = {tag: 'output', class: 'item-value', attr: { id: 'humidity-value' }, text: '— %'};

const weatherFormConfig = {tag: 'form', class: 'weather-form', attr: { id: 'weather-form' }, childrens:[
  { tag: 'h1', class: 'title', text: 'Weather map' },
  {
    class: 'input-group',
    childrens: [{ tag: 'label', attr: { for: 'city-name' }, text: 'City name' }, cityNameInputConfig],
  },
  {
    class: 'input-group',
    childrens: [{ tag: 'label', attr: { for: 'city-id' }, text: 'City ID' }, cityIdInputConfig],
  },
  {
    class: 'radio-group',
    childrens: [
      {
        tag: 'label', class: 'radio-item',
        childrens: [
          { tag: 'span', text: 'City name' },
          { tag: 'input', attr: { type: 'radio', name: 'searchType', value: 'city-name', checked: '' } },
        ],
      },
      {
        tag: 'label', class: 'radio-item',
        childrens: [
          { tag: 'span', text: 'City ID' },
          { tag: 'input', attr: { type: 'radio', name: 'searchType', value: 'city-id' } },
        ],
      },
    ],
  },
  {
    class: 'weather',
    childrens: [
      {class: 'weather-item', childrens: [{ tag: 'h3', text: 'Temperature' }, tempOutputConfig]},
      {class: 'weather-item', childrens: [{ tag: 'h3', text: 'Wind speed' }, windOutputConfig]},
      {class: 'weather-item', childrens: [{ tag: 'h3', text: 'Humidity' }, humidityOutputConfig]},
    ],
  },
  {
    tag: 'output', class: 'error-message', attr: { id: 'error-message', hidden: '' },
  },
  {
    class: 'buttons',
    childrens: [
      { tag: 'button', attr: { type: 'submit', id: 'weather-btn' }, text: 'Weather' },
      { tag: 'button', attr: { type: 'button', id: 'cancel-btn' }, text: 'Cancel' },
    ],
  },
]};

export default weatherFormConfig;
