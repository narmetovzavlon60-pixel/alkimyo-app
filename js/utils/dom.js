export const byId = (id) => document.getElementById(id);

export const queryAll = (selector, root = document) => root.querySelectorAll(selector);

export function show(el) {
  el.classList.remove('hidden');
}

export function hide(el) {
  el.classList.add('hidden');
}

export function setActive(items, activeItem) {
  items.forEach(item => item.classList.remove('active'));
  activeItem.classList.add('active');
}

export function initToggleGroup(items, onSelect) {
  items.forEach(item => {
    item.addEventListener('click', () => {
      setActive(items, item);
      onSelect(item);
    });
  });
}

export function onSubmit(button, input, handler) {
  button.addEventListener('click', handler);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handler();
  });
}

export function filterByText(selector, query, root = document) {
  queryAll(selector, root).forEach(el => {
    el.style.display = el.textContent.toLowerCase().includes(query) ? 'block' : 'none';
  });
}
