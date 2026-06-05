export interface Meal {
  id: string;
  day: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';
  recipeId: string;
  notes?: string;
  createdAt: string;
}
