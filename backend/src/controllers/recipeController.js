const recipeService = require('../services/recipeService');

class RecipeController {
  async index(req, res, next) {
    try {
      const recipes = await recipeService.getAllRecipes();
      res.json({ success: true, data: recipes });
    } catch (error) {
      next(error);
    }
  }

  async show(req, res, next) {
    try {
      const recipe = await recipeService.getRecipeById(req.params.id);
      if (!recipe) {
        return res.status(404).json({ success: false, message: 'Receita não encontrada' });
      }
      res.json({ success: true, data: recipe });
    } catch (error) {
      next(error);
    }
  }

  async store(req, res, next) {
    try {
      const recipe = await recipeService.createRecipe(req.body);
      res.status(201).json({ success: true, data: recipe });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const recipe = await recipeService.updateRecipe(req.params.id, req.body);
      if (!recipe) {
        return res.status(404).json({ success: false, message: 'Receita não encontrada' });
      }
      res.json({ success: true, data: recipe });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await recipeService.deleteRecipe(req.params.id);
      res.json({ success: true, message: 'Receita excluída com sucesso' });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new RecipeController();
