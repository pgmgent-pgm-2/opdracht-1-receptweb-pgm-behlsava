import { getDataByQuery, postData } from "./dataHandler.js";
import { API_URL } from "../main.js"
export {handleAddFormSubmit, handleSearchFormSubmit};

async function handleSearchFormSubmit($form) {
  const formData = new FormData($form);
  const query = formData.get("query");
  await getDataByQuery(API_URL, query);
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