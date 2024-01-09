import { renderData } from "./rendering.js";
import { fetchData } from "./handlers/dataHandler.js";
import { handleSearchFormSubmit, handleAddFormSubmit } from "./handlers/formHandler.js";
export { API_URL, $recipeList };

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