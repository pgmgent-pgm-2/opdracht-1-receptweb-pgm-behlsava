import { fetchData, postData } from "./dataHandler.js";
import { renderData } from "../rendering.js";
import { getParamsString } from "./urlHandler.js";
import { API_URL, $recipeList, $overlay } from "../main.js"
export {handleAddFormSubmit, handleSearchFormSubmit, showForm, closeForm};

async function handleSearchFormSubmit($form) {
  const formData = new FormData($form);
  const search = formData.get('search');
  if (search.toString().trim().length === 0 || !search) location.href = "/";
  let url = new URL(`${location.href}`);

  url.searchParams.set("search", search);
  const data = await fetchData(`${API_URL}?${getParamsString(url)}`);
  
  renderData($recipeList, data);
  history.pushState({}, null, url.toString());
}

async function handleAddFormSubmit($form) {
  const formData = new FormData($form);
  const data = {
    title: formData.get('title'),
    ingredients: formData.get('ingredients'),
    servings: formData.get('servings'),
    instructions: formData.get('instructions')
  };
  await postData(data, API_URL);
}

function showForm(modal) {
  if (!modal) return;

  document.body.classList.add('no-scroll');
  modal.classList.add('active');
  $overlay.classList.add('active');
}

function closeForm(modal) {
  if (!modal) return;

  document.body.classList.remove('no-scroll');
  modal.classList.remove('active');
  $overlay.classList.remove('active');
}