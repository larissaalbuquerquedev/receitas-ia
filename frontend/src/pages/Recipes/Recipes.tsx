import React, { useState } from 'react';
import { useRecipes } from '../../contexts/RecipeContext';
import RecipeGrid from '../../components/recipes/RecipeGrid/RecipeGrid';
import RecipeForm from '../../components/recipes/RecipeForm/RecipeForm';
import RecipeDetails from '../../components/recipes/RecipeDetails/RecipeDetails';
import PaperContainer from '../../components/ui/PaperContainer';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import styles from './Recipes.module.css';
import type { Recipe } from '../../utils/recipeTypes';

const Recipes: React.FC = () => {
  const { recipes } = useRecipes();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.titleGroup}>
          <h2 className={styles.title}>Livro de Receitas</h2>
          <p className={styles.subtitle}>
            {recipes.length === 0 
              ? 'Seu livro de família está esperando as primeiras histórias.' 
              : `${recipes.length} receitas guardadas com carinho.`}
          </p>
        </div>
        <Button variant="primary" onClick={() => setIsFormOpen(true)}>
          Nova Receita
        </Button>
      </header>

      {recipes.length > 0 ? (
        <RecipeGrid recipes={recipes} onRecipeClick={(recipe) => setSelectedRecipe(recipe)} />
      ) : (
        <div className={styles.emptyState}>
          <PaperContainer className={styles.emptyPaper}>
            <h3>O livro está em branco</h3>
            <p>Comece adicionando aquela receita especial ou um favorito da casa para preencher estas páginas.</p>
            <Button 
              variant="outline" 
              className={styles.emptyButton}
              onClick={() => setIsFormOpen(true)}
            >
              Escrever Primeira Receita
            </Button>
          </PaperContainer>
        </div>
      )}

      <Modal 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        title="Nova Receita de Família"
      >
        <RecipeForm onSuccess={() => setIsFormOpen(false)} />
      </Modal>

      <Modal
        isOpen={!!selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
        title="Detalhes da Receita"
      >
        {selectedRecipe && <RecipeDetails recipe={selectedRecipe} />}
      </Modal>
    </div>
  );
};

export default Recipes;
