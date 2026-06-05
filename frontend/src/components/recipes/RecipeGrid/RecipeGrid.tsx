import React from 'react';
import type { Recipe } from '../../../utils/recipeTypes';
import RecipeCard from '../RecipeCard/RecipeCard';
import styles from './RecipeGrid.module.css';

interface RecipeGridProps {
  recipes: Recipe[];
  onRecipeClick?: (recipe: Recipe) => void;
}

const RecipeGrid: React.FC<RecipeGridProps> = ({ recipes, onRecipeClick }) => {
  return (
    <div className={styles.grid}>
      {recipes.map((recipe) => (
        <RecipeCard 
          key={recipe.id} 
          recipe={recipe} 
          onClick={() => onRecipeClick?.(recipe)} 
        />
      ))}
    </div>
  );
};

export default RecipeGrid;
