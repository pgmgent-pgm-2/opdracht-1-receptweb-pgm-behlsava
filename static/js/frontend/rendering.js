export {renderData, renderItem};

function renderData($element, data) {
  $element.innerHTML = '';
  
  if (data.length === 0) {
    $element.innerHTML = `<h2>No recipes found. Try a different query!</h2>`;
  }

  data.forEach(item => {
    const $listItemContainer = document.createElement('li');
    const $listItem = document.createElement('a');
    const $itemTitle = document.createElement('h3');
    const $servings = document.createElement('p');

    $listItem.setAttribute('href', `detail.html?id=${item.id}`);

    $itemTitle.textContent = item.title;
    $servings.textContent = item.servings;

    $element.appendChild($listItemContainer);
    $listItemContainer.appendChild($listItem);
    $listItem.appendChild($servings);
    $listItem.appendChild($itemTitle);
  });
}

function renderItem($element, item) {
  $element.innerHTML = '';

    const $itemTitle = document.createElement('h1');
    const $itemIngredients = document.createElement('h4');
    const $servings = document.createElement('p');
    const $itemInstructions = document.createElement('p');

    $itemTitle.textContent = item.title;
    $servings.textContent = item.servings;
    $itemIngredients.textContent = item.ingredients;
    $itemInstructions.textContent = item.instructions;

    $element.appendChild($itemTitle);
    $element.appendChild($itemIngredients);
    $element.appendChild($servings);
    $element.appendChild($itemInstructions);
}