import { renderData, renderItem } from "./rendering.js";
import { fetchData } from "./handlers/dataHandler.js";
import { handleSearchFormSubmit, handleAddFormSubmit, showForm, closeForm } from "./handlers/formHandler.js";
export { API_URL, $recipeList, $recipeDetail, $overlay };

// constants
const PORT = 3000;
const API_URL = `http://localhost:${PORT}/api/recipes`;
const url = new URL(location.href);

// data
let data = await fetchData(API_URL);

// elements
const $recipeList = document.getElementById("recipe-list");
const $recipeDetail = document.getElementById('recipe-detail');
const $searchForm = document.getElementById("search-form");
const $searchButton = document.querySelector("#search-form button");
const $openModalButton = document.getElementById('add-button');
const $closeModalButton = document.getElementById('add-modal-close-button');
const $addFormModal = document.getElementById('add-form-modal');
const $addForm = document.getElementById('add-form');
const $addButton = document.getElementById('add-form-button');
const $overlay = document.getElementById('overlay');

// functions
async function initialize() {
  if ($recipeList) renderData($recipeList, data);
  if (url.searchParams.has('id')) {
    data = await fetchData(`${API_URL}/${url.searchParams.get('id')}`);
    renderItem($recipeDetail, data);
  }
  registerListeners();
}

function registerListeners() {
  $searchButton.addEventListener("click", (event) => {
    event.preventDefault();
    handleSearchFormSubmit($searchForm);
  });

  $addButton.addEventListener('click', (event) => {
    event.preventDefault();
    handleAddFormSubmit($addForm);
    fetchData($recipeList, data);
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

initialize();