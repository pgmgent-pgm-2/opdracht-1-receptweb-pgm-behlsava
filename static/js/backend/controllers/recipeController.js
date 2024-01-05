const {retrieveDataFromJSONFile, retrieveObjectFromJSONFileByID, addObjectToJSONFile, editObjectInJSONFile, removeObjectInJSONFile} = require('../utils/helpers');


async function getRecipes(request, response) {
  await retrieveDataFromJSONFile(request, response);
}

async function getRecipeByID(request, response) {
  await retrieveObjectFromJSONFileByID(request, response);
}

async function addRecipe(request, response) {
  await addObjectToJSONFile(request, response);
}

async function editRecipe(request, response) {
  await editObjectInJSONFile(request, response);
}

async function removeRecipe(request, response) {
  await removeObjectInJSONFile(request, response);
}

module.exports = {
  getRecipes,
  getRecipeByID,
  addRecipe,
  editRecipe,
  removeRecipe
};
