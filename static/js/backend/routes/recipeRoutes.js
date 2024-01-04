(() => {
  const express = require('express');
  const router = express.Router();
  const { getRecipes, addRecipe, editRecipe, removeRecipe } = require('../controllers/recipeController');

  router.get('/recipes', getRecipes);
  router.post('/recipes', addRecipe);
  router.put('/recipes/:id', editRecipe);
  router.patch('/recipes/:id', editRecipe);
  router.delete('/recipes/:id', removeRecipe);

  module.exports = router;
})();