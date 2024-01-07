import { renderData } from "./rendering.js";
import { getParamsString } from "./handlers/urlHandler.js";

// constants
const PORT = 3000;
const API_URL = `http://localhost:${PORT}/api/recipes`;
const data = await fetchData(API_URL);

// elements
const $recipeList = document.getElementById("recipe-list");
const $searchForm = document.getElementById("search-form");
const $searchButton = document.querySelector("#search-form button");
const $openModalButton = document.querySelector('#add-button');
const $closeModalButton = document.querySelector('#add-modal-close-button');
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
      "content-type": "application/json"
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
  const query = formData.get('query');
  const url = new URL(`${location.href}`);
  console.log(query);
  url.searchParams.set("q", query);
  console.log(url.toString());
  data = await fetchData(url.toString());
  renderData($recipeList, data);
  history.pushState({}, null, url.toString());
  // const url = new URL(`${homeUrl}${paramString}`);
  // getDataBySearchQuery(params);
}

// async function getDataBySearchQuery(params) {
//   try {
//     // const queryString = getParamsString(location.href);
//     const apiUrl = `${API_URL}/search?${params}`;
//     console.log(apiUrl);
//     // const apiUrl = `${API_URL}?${queryString}`;
//     const response = await fetch(apiUrl);
//     if (!response.ok) {
//       throw new Error(`${response.status}`);
//     }
//     const data = await response.json();
//     renderData($recipeList, data);
//   } catch (error) {
//     response.status(500).json({
//       message: error.message,
//     });
//   }
// }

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

function showForm() {

}

function closeForm() {

}

initialize();