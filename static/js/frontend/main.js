import { renderData } from "./rendering.js";
import { getParamsString } from "./handlers/urlHandler.js";

// constants
const PORT = 3000;
const API_URL = `http://localhost:${PORT}/api/recipes`;

// data
let data = await fetchData(API_URL);

// elements
const $recipeList = document.getElementById("recipe-list");
const $searchForm = document.getElementById("search-form");
const $searchButton = document.querySelector("#search-form button");
const $openModalButton = document.querySelector('#add-button');
const $closeModalButton = document.querySelector('#add-modal-close-button');
const $addFormModal = document.getElementById('add-form-modal');
const $addForm = document.getElementById('add-form');
const $addButton = document.getElementById('add-form-button');
const $overlay = document.getElementById('overlay');

// functions
function initialize() {
  renderData($recipeList, data);
  registerListeners();
}

async function fetchData(url) {
  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json"
    }
  });
  const data = await response.json();
  return data;
}

function registerListeners() {
  $searchButton.addEventListener("click", (event) => {
    event.preventDefault();
    handleSearchFormSubmit($searchForm);
  });

  $addButton.addEventListener('click', (event) => {
    event.preventDefault();
    handleAddFormSubmit($addForm);
  });

  $openModalButton.addEventListener('click', (event) => {
    event.preventDefault();
    showForm($addFormModal);
  });

  $closeModalButton.addEventListener('click', (event) => {
    event.preventDefault();
    closeForm($addFormModal);
  });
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

async function handleSearchFormSubmit($form) {
  const formData = new FormData($form);
  const search = formData.get('search');
  const url = new URL(`${location.href}`);

  url.searchParams.set("search", search);
  data = await fetchData(`${API_URL}?${getParamsString(url)}`);
  
  renderData($recipeList, data);
  history.pushState({}, null, url.toString());
}

async function postData(recipe, url) {
  try {
    const response = await fetch(url, {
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

function showForm(modal) {
  if (!modal) return;

  modal.classList.add('active');
  $overlay.classList.add('active');
}

function closeForm(modal) {
  if (!modal) return;

  modal.classList.remove('active');
  $overlay.classList.remove('active');
}

initialize();