export function renderData($element, data) {
  $element.innerHTML = '';

  data.forEach(item => {
    const $listItem = document.createElement('a');
    const $itemTitle = document.createElement('h3');
    const $servings = document.createElement('p');

    $listItem.setAttribute('href', `detail.html`);

    $itemTitle.textContent = item.title;
    $servings.textContent = item.servings;

    $element.appendChild($listItem);
    $listItem.appendChild($servings);
    $listItem.appendChild($itemTitle);
  });
}