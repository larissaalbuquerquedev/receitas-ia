const express = require('express');
const router = express.Router();
const familyController = require('../controllers/familyController');

router.get('/', familyController.show);
router.put('/', familyController.update);

module.exports = router;
