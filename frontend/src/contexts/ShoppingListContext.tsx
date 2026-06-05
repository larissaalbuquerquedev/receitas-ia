import React, { createContext, useContext, useMemo } from 'react';
import { useMeals } from './MealContext';
import { useRecipes } from './RecipeContext';
import type { Ingredient } from '../utils/recipeTypes';

interface ShoppingListContextType {
  shoppingItems: Record<string, Ingredient[]>;
}

const ShoppingListContext = createContext<ShoppingListContextType | undefined>(undefined);

export const ShoppingListProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { meals } = useMeals();
  const { recipes } = useRecipes();

  const shoppingItems = useMemo(() => {
    const aggregated: Record<string, Ingredient[]> = {};

    meals.forEach((meal) => {
      const recipe = recipes.find((r) => r.id === meal.recipeId);
      if (recipe) {
        recipe.ingredients.forEach((ing) => {
          const category = ing.category || 'Outros';
          if (!aggregated[category]) {
            aggregated[category] = [];
          }
          
          // Simple aggregation: check if item with same name exists in category
          const existing = aggregated[category].find(
            (item) => item.name.toLowerCase() === ing.name.toLowerCase() && item.unit === ing.unit
          );

          if (existing) {
            // Try to sum amounts if they are numbers
            const currentAmount = parseFloat(existing.amount);
            const newAmount = parseFloat(ing.amount);
            if (!isNaN(currentAmount) && !isNaN(newAmount)) {
              existing.amount = (currentAmount + newAmount).toString();
            } else {
              // Just list it if not numbers
              aggregated[category].push({ ...ing });
            }
          } else {
            aggregated[category].push({ ...ing });
          }
        });
      }
    });

    return aggregated;
  }, [meals, recipes]);

  return (
    <ShoppingListContext.Provider value={{ shoppingItems }}>
      {children}
    </ShoppingListContext.Provider>
  );
};

export const useShoppingList = () => {
  const context = useContext(ShoppingListContext);
  if (!context) {
    throw new Error('useShoppingList must be used within a ShoppingListProvider');
  }
  return context;
};
