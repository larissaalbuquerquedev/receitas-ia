import React, { useState } from 'react';
import type { Meal } from '../../../utils/mealTypes';
import { useRecipes } from '../../../contexts/RecipeContext';
import { useMeals } from '../../../contexts/MealContext';
import Modal from '../../ui/Modal';
import styles from './DayColumn.module.css';

interface DayColumnProps {
  day: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';
  label: string;
  meals: Meal[];
}

const DayColumn: React.FC<DayColumnProps> = ({ day, label, meals }) => {
  const { recipes } = useRecipes();
  const { addMeal, removeMeal } = useMeals();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddMeal = (recipeId: string) => {
    addMeal({ day, recipeId });
    setIsModalOpen(false);
  };

  return (
    <div className={styles.column}>
      <h3 className={styles.dayLabel}>{label}</h3>
      <div className={styles.mealList}>
        {meals.map((meal) => {
          const recipe = recipes.find((r) => r.id === meal.recipeId);
          return (
            <div key={meal.id} className={styles.mealCard}>
              <span className={styles.mealTitle}>{recipe?.name || 'Receita não encontrada'}</span>
              <button className={styles.removeBtn} onClick={() => removeMeal(meal.id)} aria-label="Remover">Excluir</button>
            </div>
          );
        })}
        <button className={styles.addBtn} onClick={() => setIsModalOpen(true)}>
          Adicionar
        </button>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={`${label}`}>
        <div className={styles.recipeSelector}>
          {recipes.length > 0 ? (
            recipes.map((recipe) => (
              <div key={recipe.id} className={styles.recipeItem} onClick={() => handleAddMeal(recipe.id)}>
                <span>{recipe.name}</span>
                <span className={styles.recipeCat}>{recipe.category}</span>
              </div>
            ))
          ) : (
            <div className={styles.emptyRecipes}>
              <p>Seu livro de receitas está vazio.</p>
              <p>Adicione receitas para começar a planejar.</p>
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
};

export default DayColumn;
