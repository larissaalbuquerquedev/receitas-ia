const express = require('express');
const router = express.Router();
const mealController = require('../controllers/mealController');

router.get('/', mealController.index);
router.post('/', mealController.store);
router.put('/:id', mealController.update);
router.delete('/:id', mealController.delete);

module.exports = router;
