import React from 'react';
import { useRecipes } from '../../contexts/RecipeContext';
import { useMeals } from '../../contexts/MealContext';
import PaperContainer from '../../components/ui/PaperContainer';
import styles from './Dashboard.module.css';

const Dashboard: React.FC = () => {
  const { recipes } = useRecipes();
  const { meals } = useMeals();

  const favoriteRecipes = recipes.filter(r => r.favorite);
  
  // Get today's day in English to match our keys
  const daysEng = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const today = daysEng[new Date().getDay()];
  const todayMeals = meals.filter(m => m.day === today);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h2 className={styles.title}>Cozinha de Família</h2>
        <p className={styles.subtitle}>O que vamos preparar hoje?</p>
      </header>

      <div className={styles.grid}>
        <PaperContainer className={styles.card}>
          <h3 className={styles.cardTitle}>No menu hoje</h3>
          {todayMeals.length > 0 ? (
            <ul className={styles.list}>
              {todayMeals.map(meal => {
                const recipe = recipes.find(r => r.id === meal.recipeId);
                return <li key={meal.id}>{recipe?.name}</li>;
              })}
            </ul>
          ) : (
            <p className={styles.emptyMsg}>Ainda não há nada planejado para hoje.</p>
          )}
        </PaperContainer>

        <PaperContainer className={styles.card}>
          <h3 className={styles.cardTitle}>Favoritos</h3>
          {favoriteRecipes.length > 0 ? (
            <ul className={styles.list}>
              {favoriteRecipes.map(recipe => (
                <li key={recipe.id}>{recipe.name}</li>
              ))}
            </ul>
          ) : (
            <p className={styles.emptyMsg}>Suas receitas favoritas aparecerão aqui.</p>
          )}
        </PaperContainer>

        <PaperContainer className={styles.card}>
          <h3 className={styles.cardTitle}>Esta semana</h3>
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.statVal}>{recipes.length}</span>
              <span className={styles.statLabel}>No seu livro</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statVal}>{meals.length}</span>
              <span className={styles.statLabel}>Refeições</span>
            </div>
          </div>
        </PaperContainer>
      </div>
    </div>
  );
};

export default Dashboard;
