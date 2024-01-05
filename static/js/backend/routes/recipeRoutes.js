(() => {
  const express = require('express');
  const router = express.Router();
  const { getRecipes, getRecipeByID, addRecipe, editRecipe, removeRecipe } = require('../controllers/recipeController');

  router.get('/recipes', getRecipes);
  router.get('/recipes/:id', getRecipeByID);
  router.post('/recipes', addRecipe);
  router.put('/recipes/:id', editRecipe);
  router.patch('/recipes/:id', editRecipe);
  router.delete('/recipes/:id', removeRecipe);

  module.exports = router;
})();