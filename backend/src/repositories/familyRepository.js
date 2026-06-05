const BaseRepository = require('./baseRepository');

class FamilyRepository extends BaseRepository {
  constructor() {
    super('family.json');
  }

  async get() {
    return await this.read();
  }

  async update(data) {
    await this.write(data);
    return data;
  }
}

module.exports = new FamilyRepository();
