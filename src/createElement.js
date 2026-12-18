'use strict'

export default function createElement(options = {}) {
    if (options instanceof Node) return options;
    if (typeof options === 'string') {
    const template = document.createElement('template');
    template.innerHTML = options;
    return template.content;
  }

  const { tag = 'div', class: className, attr = {}, text = '', childrens = [] } = options;
  const el = document.createElement(tag);

  if (className) el.className = className;
  Object.entries(attr).forEach(([name, value]) => el.setAttribute(name, value) );
  if (text) el.textContent = text;
  el.append(...childrens.map(createElement));
  return el;
}