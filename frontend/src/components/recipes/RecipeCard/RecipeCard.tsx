import React from 'react';
import type { Recipe } from '../../../utils/recipeTypes';
import styles from './RecipeCard.module.css';

interface RecipeCardProps {
  recipe: Recipe;
  onClick?: () => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onClick }) => {
  return (
    <div className={styles.card} onClick={onClick}>
      <div className={styles.imagePlaceholder}>
        {recipe.image ? (
          <img src={recipe.image} alt={recipe.name} className={styles.image} />
        ) : (
          <span className={styles.placeholderLabel}>Receita</span>
        )}
        {recipe.favorite && <span className={styles.favoriteBadge}>Favorita</span>}
      </div>
      <div className={styles.content}>
        <span className={styles.category}>{recipe.category}</span>
        <h3 className={styles.title}>{recipe.name}</h3>
        <div className={styles.footer}>
          <span className={styles.time}>{recipe.preparationTime} min</span>
          <span className={styles.ingredientsCount}>
            {recipe.ingredients.length} ingredientes
          </span>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
