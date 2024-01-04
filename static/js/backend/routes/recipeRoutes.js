(() => {
  const express = require('express');
  const router = express.Router();
  const controller = require('../controllers/recipeController');

  router.get('/recipes', controller.getRecipes);
  router.post('/recipes', controller.addRecipe);
  router.put('/recipes/:id', controller.editRecipe);
  router.patch('/recipes/:id', controller.editRecipe);
  router.delete('/recipes/:id', controller.removeRecipe);

  module.exports = router;
})();