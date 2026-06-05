export interface Ingredient {
  id: string;
  name: string;
  amount: string;
  unit: string;
  category: string;
}

export interface Recipe {
  id: string;
  name: string;
  category: string;
  preparationTime: number; // in minutes
  ingredients: Ingredient[];
  instructions: string;
  favorite: boolean;
  image?: string;
  createdAt: string;
  updatedAt: string;
}
