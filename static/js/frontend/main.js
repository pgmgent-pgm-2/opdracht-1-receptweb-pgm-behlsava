import { renderData } from "./rendering.js";

const PORT = 3000;
const API_URL = `http://localhost:${PORT}/api/recipes`;
const $recipeList = document.getElementById("recipe-list");
const $searchForm = document.getElementById("search-form");
const $searchButton = document.querySelector("#search-form button");
const $openModalButton = document.querySelector('#add-button');
const $closeModalButton = document.querySelector('#add-modal-close-button');
const $addForm = document.getElementById('add-form');
const $addButton = document.getElementById('add-form-button');
const $overlay = document.getElementById('overlay');
const data = await fetchData(API_URL);

function initialize() {
  renderData($recipeList, data);
  // getRecipesByQuery(API_URL, 'all', 100);
  registerListeners();
}

function showForm() {

}

function handleSearchFormSubmit($form) {
  const formData = new FormData($form);
  const query = formData.get("query");
  getDataByQuery(API_URL, query);
}

function handleAddFormSubmit($form) {
  const formData = new FormData($form);
  const data = {
    title: formData.get('title'),
    ingredients: formData.get('ingredients'),
    servings: formData.get('servings'),
    instructions: formData.get('instructions')
  };
  postData(data, API_URL);
}

async function fetchData(url) {
  const response = await fetch(url, {
    method: "GET",
    // headers: {
    //   "Content-Type": "application/json",
    // },
  });
  const data = await response.json();
  return data;
}

async function getDataByQuery(url, query, limit) {
  try {
    const response = await fetch(`${url}/?query=${query}&limit=${limit}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.status === 200) {
      const data = await response.json();
      renderData(this.$recipeList, data);
    } else {
      throw new Error(`
        Something went wrong.
        Errorcode: ${response.status}
        `);
    }
  } catch (error) {
    console.error(error.message);
  }
}

async function postData(recipe, url) {
  try {
    const response = await fetch(`${url}`, {
      method: "POST",
      body: JSON.stringify(recipe),
      headers: {
        "Content-Type": "application/json",
      },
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
  } catch (error) {
    console.error(error.message);
  } finally {
    console.log(data);
  }
}

function registerListeners() {
  $searchButton.addEventListener("click", (event) => {
    event.preventDefault();
    handleSearchFormSubmit($searchForm);
  });

  $openModalButton.addEventListener('click', (event) => {
    event.preventDefault();
    showForm();
  });

  $closeModalButton.addEventListener('click', (event) => {
    event.preventDefault();
    closeForm();
  });

  $addButton.addEventListener('click', (event) => {
    event.preventDefault();
    handleAddFormSubmit($addForm);
  });
}

initialize();
