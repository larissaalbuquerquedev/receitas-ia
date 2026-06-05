const familyRepository = require('../repositories/familyRepository');

class FamilyService {
  async getFamily() {
    let family = await familyRepository.get();
    if (Object.keys(family).length === 0) {
      family = {
        id: 'default',
        familyName: 'Nossa Família',
        members: []
      };
      await familyRepository.update(family);
    }
    return family;
  }

  async updateFamily(data) {
    const current = await this.getFamily();
    const updated = { ...current, ...data };
    return await familyRepository.update(updated);
  }
}

module.exports = new FamilyService();
