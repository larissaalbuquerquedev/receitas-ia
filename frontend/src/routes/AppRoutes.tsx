import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from '../pages/Dashboard/Dashboard';
import WeeklyPlanner from '../pages/WeeklyPlanner/WeeklyPlanner';
import Recipes from '../pages/Recipes/Recipes';
import ShoppingList from '../pages/ShoppingList/ShoppingList';
import Settings from '../pages/Settings/Settings';
import PageContainer from '../components/layout/PageContainer';

const AppRoutes: React.FC = () => {
  return (
    <PageContainer>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/planner" element={<WeeklyPlanner />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/shopping-list" element={<ShoppingList />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </PageContainer>
  );
};

export default AppRoutes;
