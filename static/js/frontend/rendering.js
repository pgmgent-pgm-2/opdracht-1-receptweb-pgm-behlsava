export function renderData($element, data) {
  $element.innerHTML = '';
  
  if (data.length === 0) {
    $element.innerHTML = `<h2>No recipes found. Try a different query!</h2>`;
  }

  data.forEach(item => {
    const $listItemContainer = document.createElement('li');
    const $listItem = document.createElement('a');
    const $itemTitle = document.createElement('h3');
    const $servings = document.createElement('p');

    $listItem.setAttribute('href', `detail.html/${item.id}`);

    $itemTitle.textContent = item.title;
    $servings.textContent = item.servings;

    $element.appendChild($listItemContainer);
    $listItemContainer.appendChild($listItem);
    $listItem.appendChild($servings);
    $listItem.appendChild($itemTitle);
  });
}