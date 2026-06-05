const express = require('express');
const router = express.Router();
const recipeController = require('../controllers/recipeController');

router.get('/', recipeController.index);
router.get('/:id', recipeController.show);
router.post('/', recipeController.store);
router.put('/:id', recipeController.update);
router.delete('/:id', recipeController.delete);

module.exports = router;
