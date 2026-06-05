const mealRepository = require('../repositories/mealRepository');
const recipeRepository = require('../repositories/recipeRepository');

class ShoppingListService {
  async generateList() {
    const meals = await mealRepository.findAll();
    const recipes = await recipeRepository.findAll();
    
    const aggregated = {};

    meals.forEach(meal => {
      const recipe = recipes.find(r => r.id === meal.recipeId);
      if (recipe && recipe.ingredients) {
        recipe.ingredients.forEach(ing => {
          const category = ing.category || 'Outros';
          const key = `${ing.name.toLowerCase()}-${ing.unit.toLowerCase()}`;
          
          if (!aggregated[category]) {
            aggregated[category] = {};
          }
          
          if (!aggregated[category][key]) {
            aggregated[category][key] = { ...ing };
          } else {
            const currentAmount = parseFloat(aggregated[category][key].amount);
            const newAmount = parseFloat(ing.amount);
            if (!isNaN(currentAmount) && !isNaN(newAmount)) {
              aggregated[category][key].amount = (currentAmount + newAmount).toString();
            }
          }
        });
      }
    });

    // Format for response
    const formattedList = Object.keys(aggregated).map(category => ({
      category,
      items: Object.values(aggregated[category])
    }));

    return formattedList;
  }
}

module.exports = new ShoppingListService();
