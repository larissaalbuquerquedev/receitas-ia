import React, { useState } from 'react';
import { useRecipes } from '../../../contexts/RecipeContext';
import type { Recipe, Ingredient } from '../../../utils/recipeTypes';
import Button from '../../ui/Button';
import styles from './RecipeForm.module.css';

interface RecipeFormProps {
  onSuccess: () => void;
}

const RecipeForm: React.FC<RecipeFormProps> = ({ onSuccess }) => {
  const { addRecipe } = useRecipes();
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Almoço');
  const [prepTime, setPrepTime] = useState(30);
  const [instructions, setInstructions] = useState('');
  const [ingredients, setIngredients] = useState<Partial<Ingredient>[]>([
    { name: '', amount: '', unit: '', category: 'Pantry' }
  ]);

  const handleAddIngredient = () => {
    setIngredients([...ingredients, { name: '', amount: '', unit: '', category: 'Pantry' }]);
  };

  const handleIngredientChange = (index: number, field: keyof Ingredient, value: string) => {
    const newIngredients = [...ingredients];
    newIngredients[index] = { ...newIngredients[index], [field]: value };
    setIngredients(newIngredients);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newRecipe: Recipe = {
      id: crypto.randomUUID(),
      name,
      category,
      preparationTime: prepTime,
      instructions,
      ingredients: ingredients as Ingredient[],
      favorite: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    addRecipe(newRecipe);
    onSuccess();
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor="name">Nome da Receita</label>
        <input 
          id="name" 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          required 
          placeholder="Ex: Frango Assado da Vovó"
        />
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="category">Categoria</label>
          <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="Café da Manhã">Café da Manhã</option>
            <option value="Almoço">Almoço</option>
            <option value="Jantar">Jantar</option>
            <option value="Sobremesa">Sobremesa</option>
            <option value="Lanche">Lanche</option>
          </select>
        </div>
        <div className={styles.field}>
          <label htmlFor="prepTime">Tempo de Preparo (min)</label>
          <input 
            id="prepTime" 
            type="number" 
            value={prepTime} 
            onChange={(e) => setPrepTime(Number(e.target.value))} 
            min="1"
          />
        </div>
      </div>

      <div className={styles.field}>
        <label>Ingredientes</label>
        {ingredients.map((ing, index) => (
          <div key={index} className={styles.ingredientRow}>
            <input 
              placeholder="Nome" 
              value={ing.name} 
              onChange={(e) => handleIngredientChange(index, 'name', e.target.value)}
              className={styles.ingName}
            />
            <input 
              placeholder="Qtd" 
              value={ing.amount} 
              onChange={(e) => handleIngredientChange(index, 'amount', e.target.value)}
              className={styles.ingAmount}
            />
            <input 
              placeholder="Unid" 
              value={ing.unit} 
              onChange={(e) => handleIngredientChange(index, 'unit', e.target.value)}
              className={styles.ingUnit}
            />
          </div>
        ))}
        <Button type="button" variant="outline" size="sm" onClick={handleAddIngredient} className={styles.addIng}>
          + Adicionar Ingrediente
        </Button>
      </div>

      <div className={styles.field}>
        <label htmlFor="instructions">Instruções</label>
        <textarea 
          id="instructions" 
          value={instructions} 
          onChange={(e) => setInstructions(e.target.value)} 
          rows={5}
          placeholder="Como preparar este prato..."
        />
      </div>

      <div className={styles.actions}>
        <Button type="submit" variant="primary">Guardar Receita</Button>
      </div>
    </form>
  );
};

export default RecipeForm;
