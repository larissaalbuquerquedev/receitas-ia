import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Meal } from '../utils/mealTypes';

interface MealContextType {
  meals: Meal[];
  addMeal: (meal: Omit<Meal, 'id' | 'createdAt'>) => void;
  removeMeal: (id: string) => void;
}

const MealContext = createContext<MealContextType | undefined>(undefined);

export const MealProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [meals, setMeals] = useState<Meal[]>(() => {
    const saved = localStorage.getItem('meals');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('meals', JSON.stringify(meals));
  }, [meals]);

  const addMeal = (mealData: Omit<Meal, 'id' | 'createdAt'>) => {
    const newMeal: Meal = {
      ...mealData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setMeals((prev) => [...prev, newMeal]);
  };

  const removeMeal = (id: string) => {
    setMeals((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <MealContext.Provider value={{ meals, addMeal, removeMeal }}>
      {children}
    </MealContext.Provider>
  );
};

export const useMeals = () => {
  const context = useContext(MealContext);
  if (!context) {
    throw new Error('useMeals must be used within a MealProvider');
  }
  return context;
};
