const express = require('express');
const cors = require('cors');
const recipeRoutes = require('./routes/recipeRoutes');
const mealRoutes = require('./routes/mealRoutes');
const familyRoutes = require('./routes/familyRoutes');
const shoppingListRoutes = require('./routes/shoppingListRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/recipes', recipeRoutes);
app.use('/api/meals', mealRoutes);
app.use('/api/family', familyRoutes);
app.use('/api/shopping-list', shoppingListRoutes);

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Algo deu errado no servidor',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Not Found Middleware
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Rota não encontrada'
  });
});

module.exports = app;
