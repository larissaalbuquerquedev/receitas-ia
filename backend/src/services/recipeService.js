const recipeRepository = require('../repositories/recipeRepository');
const { v4: uuidv4 } = require('uuid');

class RecipeService {
  async getAllRecipes() {
    return await recipeRepository.findAll();
  }

  async getRecipeById(id) {
    return await recipeRepository.findById(id);
  }

  async createRecipe(data) {
    const newRecipe = {
      id: uuidv4(),
      ...data,
      favorite: data.favorite || false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return await recipeRepository.create(newRecipe);
  }

  async updateRecipe(id, data) {
    return await recipeRepository.update(id, data);
  }

  async deleteRecipe(id) {
    return await recipeRepository.delete(id);
  }
}

module.exports = new RecipeService();
