const recipeApp = {
  API_KEY: 'zs5EAqB1gMnWikU9fBt0Bw==WynePIaUa8oh9h8W',
  API_URL: 'https://jsonplaceholder.typicode.com/users',

  initialize() {
    this.cacheElements();
    this.fetchData(this.API_URL);
  },

  cacheElements() {
    this.$recipeList = document.getElementById('recipe-list');
  },

  async fetchData(url) {
    try {
      const response = await fetch(url);
  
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

  renderData(data) {
    console.log(data);

    this.$recipeList.innerHTML = '';

    data.forEach(item => {
      const $listItem = document.createElement('li');
      $listItem.textContent = item.name;
      this.$recipeList.appendChild($listItem);
    });
  }
};

(() => {
  recipeApp.initialize();
})();