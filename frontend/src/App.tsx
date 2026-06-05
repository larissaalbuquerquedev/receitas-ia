import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';

import { RecipeProvider } from './contexts/RecipeContext';
import { MealProvider } from './contexts/MealContext';
import { ShoppingListProvider } from './contexts/ShoppingListContext';

const App: React.FC = () => {
  return (
    <RecipeProvider>
      <MealProvider>
        <ShoppingListProvider>
          <Router>
            <AppRoutes />
          </Router>
        </ShoppingListProvider>
      </MealProvider>
    </RecipeProvider>
  );
};

export default App;
