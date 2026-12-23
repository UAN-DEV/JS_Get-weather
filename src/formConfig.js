'use strict';

const cityNameInputConfig = 
{tag: 'input', attr: { type: 'text', id: 'name', name: 'cityName', placeholder: 'Enter city name' }};
const cityIdInputConfig = 
{tag: 'input', attr: { type: 'text', id: 'code', name: 'cityId', placeholder: 'Enter city ID', disabled: '' }};

const tempOutputConfig = {tag: 'output', class: 'item-value', attr: { id: 'temp' }, text: '— °C'};
const windOutputConfig = {tag: 'output', class: 'item-value', attr: { id: 'wind' }, text: '— m/s'};
const humidityOutputConfig = {tag: 'output', class: 'item-value', attr: { id: 'humidity' }, text: '— %'};

const weatherFormConfig = {tag: 'form', class: 'weather-form', attr: { id: 'weather-form' }, childrens:[
  { tag: 'h1', class: 'title', text: 'Weather map' },
  {
    class: 'input-group',
    childrens: [{ tag: 'label', attr: { for: 'name' }, text: 'City name' }, cityNameInputConfig],
  },
  {
    class: 'input-group',
    childrens: [{ tag: 'label', attr: { for: 'code' }, text: 'City ID' }, cityIdInputConfig],
  },
  {
    class: 'radio-group',
    childrens: [
      {
        tag: 'label', class: 'radio-item',
        childrens: [
          { tag: 'span', text: 'City name' },
          { tag: 'input', attr: { type: 'radio', name: 'searchType', value: 'name', checked: '' } },
        ],
      },
      {
        tag: 'label', class: 'radio-item',
        childrens: [
          { tag: 'span', text: 'City ID' },
          { tag: 'input', attr: { type: 'radio', name: 'searchType', value: 'code' } },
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
    tag: 'output', class: 'error-message', attr: { id: 'error', hidden: '' },
  },
  {
    class: 'buttons',
    childrens: [
      { tag: 'button', attr: { type: 'submit', id: 'submit' }, text: 'Weather' },
      { tag: 'button', attr: { type: 'button', id: 'cancel' }, text: 'Cancel' },
    ],
  },
]};

export default weatherFormConfig;
