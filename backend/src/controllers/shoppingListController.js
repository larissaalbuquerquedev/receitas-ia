const shoppingListService = require('../services/shoppingListService');

class ShoppingListController {
  async index(req, res, next) {
    try {
      const list = await shoppingListService.generateList();
      res.json({ success: true, data: list });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ShoppingListController();
