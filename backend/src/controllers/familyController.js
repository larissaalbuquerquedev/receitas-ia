const familyService = require('../services/familyService');

class FamilyController {
  async show(req, res, next) {
    try {
      const family = await familyService.getFamily();
      res.json({ success: true, data: family });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const family = await familyService.updateFamily(req.body);
      res.json({ success: true, data: family });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new FamilyController();
