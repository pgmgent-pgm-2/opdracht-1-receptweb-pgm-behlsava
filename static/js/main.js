const recipeApp = {
  PORT: 3000,
  API_KEY: 'zs5EAqB1gMnWikU9fBt0Bw==WynePIaUa8oh9h8W',
  API_URL: 'https://api.api-ninjas.com/v1/recipe',

  initialize() {
    // this.buildServer();
    this.cacheElements();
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
  },

  async fetchData(url, query) {
    try {
      const response = await fetch(`${url}/?query=${query}`, {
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
    console.log(data);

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