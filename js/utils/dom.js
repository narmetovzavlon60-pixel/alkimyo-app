export function getRequiredElement(id, context) {
  const el = document.getElementById(id);
  if (!el) {
    throw new Error(`[${context}] Required DOM element #${id} was not found`);
  }
  return el;
}

export function getRequiredElements(selector, context) {
  const nodes = document.querySelectorAll(selector);
  if (nodes.length === 0) {
    throw new Error(`[${context}] No DOM elements matched selector "${selector}"`);
  }
  return nodes;
}
