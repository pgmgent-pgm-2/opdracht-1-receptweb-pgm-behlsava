import { fetchData, postData } from "./dataHandler.js";
import { renderData } from "../rendering.js";
import { getParamsString } from "./urlHandler.js";
import { API_URL, $recipeList } from "../main.js"
export {handleAddFormSubmit, handleSearchFormSubmit};

async function handleSearchFormSubmit($form) {
  const formData = new FormData($form);
  const search = formData.get('search');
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