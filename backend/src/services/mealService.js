const mealRepository = require('../repositories/mealRepository');
const { v4: uuidv4 } = require('uuid');

class MealService {
  async getAllMeals() {
    return await mealRepository.findAll();
  }

  async createMeal(data) {
    const newMeal = {
      id: uuidv4(),
      day: data.day,
      recipeId: data.recipeId,
      notes: data.notes || '',
      createdAt: new Date().toISOString()
    };
    return await mealRepository.create(newMeal);
  }

  async updateMeal(id, data) {
    return await mealRepository.update(id, data);
  }

  async deleteMeal(id) {
    return await mealRepository.delete(id);
  }
}

module.exports = new MealService();
