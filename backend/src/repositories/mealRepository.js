const BaseRepository = require('./baseRepository');

class MealRepository extends BaseRepository {
  constructor() {
    super('meals.json');
  }

  async findAll() {
    return await this.read();
  }

  async findByDay(day) {
    const meals = await this.read();
    return meals.filter(m => m.day === day);
  }

  async create(meal) {
    const meals = await this.read();
    meals.push(meal);
    await this.write(meals);
    return meal;
  }

  async update(id, data) {
    const meals = await this.read();
    const index = meals.findIndex(m => m.id === id);
    if (index === -1) return null;
    
    meals[index] = { ...meals[index], ...data };
    await this.write(meals);
    return meals[index];
  }

  async delete(id) {
    const meals = await this.read();
    const filtered = meals.filter(m => m.id !== id);
    await this.write(filtered);
    return true;
  }
}

module.exports = new MealRepository();
