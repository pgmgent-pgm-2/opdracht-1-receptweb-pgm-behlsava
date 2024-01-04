const recipeApp = {
  PORT: 3000,
  API_URL: `http://localhost:${this.PORT}/api/recipes`,

  initialize() {
    this.cacheElements();
    this.getRecipes(this.API_URL, 'all', 100);
    this.registerListeners();
  },

  cacheElements() {
    this.$recipeList = document.getElementById('recipe-list');
    this.$searchButton = document.querySelector('#search-form button');
    this.$searchForm = document.getElementById('search-form');
  },

  registerListeners() {
    this.$searchButton.addEventListener('click', event => {
      event.preventDefault();
      this.handleSearchFormSubmit(this.$searchForm);
    });
  },

  handleSearchFormSubmit($form) {
    const formData = new FormData($form);
    const query = formData.get('query');
    this.getRecipes(this.API_URL, query);
  },

  async getRecipes(url, query, limit) {
    try {
      const response = await fetch(`${url}/?query=${query}&limit=${limit}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });
  
      if (response.status === 200) {
        const data = await response.json();
        this.renderData(data);
      } else {
        throw new Error(`
        Something went wrong.
        Errorcode: ${response.status}
        `);
      }
    } catch(error) {
      console.error(error.message);
    }
  },

  async postRecipe(recipe, url) {
    try {
      const response = await fetch(`${url}/${recipe.id}`, {
        method: 'POST',
        body: JSON.stringify(recipe),
        headers: {
          'Content-Type': 'application/json'
        }
      });
      if (response.status === 200) {
        const data = await response.json();
        alert(`Recipe added: ${data}`);
        // code om te schrijven naar recipes.json
      } else {
        throw new Error(`
        Something went wrong.
        Errorcode: ${response.status}
        `);
      }
    } catch(error) {
      console.error(error.message);
    } finally {
      console.log(data);
    }
    
  },

  renderData(data) {
    this.$recipeList.innerHTML = '';

    data.forEach(item => {
      const $listItem = document.createElement('a');
      const $itemTitle = document.createElement('h3');
      const $servings = document.createElement('p');

      $listItem.setAttribute('href', `detail.html`);

      $itemTitle.textContent = item.title;
      $servings.textContent = item.servings;

      this.$recipeList.appendChild($listItem);
      $listItem.appendChild($servings);
      $listItem.appendChild($itemTitle);
    });
  },
};

(() => {
  recipeApp.initialize();
})();