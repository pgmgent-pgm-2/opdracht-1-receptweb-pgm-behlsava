export function registerListener($element, type, handler) {
  $element.addEventListener(type, handler);
}