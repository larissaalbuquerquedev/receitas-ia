const mealService = require('../services/mealService');

class MealController {
  async index(req, res, next) {
    try {
      const meals = await mealService.getAllMeals();
      res.json({ success: true, data: meals });
    } catch (error) {
      next(error);
    }
  }

  async store(req, res, next) {
    try {
      const meal = await mealService.createMeal(req.body);
      res.status(201).json({ success: true, data: meal });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const meal = await mealService.updateMeal(req.params.id, req.body);
      if (!meal) {
        return res.status(404).json({ success: false, message: 'Refeição não encontrada' });
      }
      res.json({ success: true, data: meal });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await mealService.deleteMeal(req.params.id);
      res.json({ success: true, message: 'Refeição excluída com sucesso' });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new MealController();
