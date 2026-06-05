import React from 'react';
import type { Recipe } from '../../../utils/recipeTypes';
import styles from './RecipeDetails.module.css';

interface RecipeDetailsProps {
  recipe: Recipe;
}

const RecipeDetails: React.FC<RecipeDetailsProps> = ({ recipe }) => {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <span className={styles.category}>{recipe.category}</span>
        <h2 className={styles.title}>{recipe.name}</h2>
        <div className={styles.meta}>
          <span>Tempo de preparo: {recipe.preparationTime} min</span>
        </div>
      </header>

      <div className={styles.content}>
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Ingredientes</h3>
          <ul className={styles.ingredientList}>
            {recipe.ingredients.map((ing, idx) => (
              <li key={idx} className={styles.ingredientItem}>
                <span className={styles.amount}>{ing.amount} {ing.unit}</span>
                <span className={styles.name}>{ing.name}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Modo de Preparo</h3>
          <div className={styles.instructions}>
            {recipe.instructions.split('\n').map((line, idx) => (
              <p key={idx}>{line}</p>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default RecipeDetails;
