const recipeApp = {
  PORT: 3000,
  API_KEY: 'zs5EAqB1gMnWikU9fBt0Bw==WynePIaUa8oh9h8W',
  API_URL: 'https://api.api-ninjas.com/v1/recipe',

  initialize() {
    // this.buildServer();
    this.cacheElements();
    this.registerListeners();
    this.fetchData(this.API_URL, 'pasta');
  },

  buildServer() {
    const express = require('express');
    const app = express();

    app.listen(this.PORT, () => {
    console.log('Startup of server complete.');
    });
  },

  cacheElements() {
    this.$recipeList = document.getElementById('recipe-list');
    this.$searchButton = document.querySelector('#search-form button');
    this.$searchForm = document.getElementById('search-form');
  },

  registerListeners() {
    this.$searchButton.addEventListener('click', event => {
      event.preventDefault();
      this.handleFormSubmit(this.$searchForm);
    });
  },

  handleFormSubmit($form) {
    const formData = new FormData($form);
    const query = formData.get('query');
    this.fetchData(this.API_URL, query);
  },

  async fetchData(url, query) {
    try {
      const response = await fetch(`${url}/?query=${query}&offset=100`, {
        method: 'GET',
        headers: {
          'X-Api-Key': `${this.API_KEY}`,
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

  renderData(data) {
    this.$recipeList.innerHTML = '';

    data.forEach(item => {
      const $listItem = document.createElement('li');
      $listItem.textContent = item.title;
      this.$recipeList.appendChild($listItem);
    });
  },
};

(() => {
  recipeApp.initialize();
})();