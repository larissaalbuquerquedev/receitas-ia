const BaseRepository = require('./baseRepository');

class RecipeRepository extends BaseRepository {
  constructor() {
    super('recipes.json');
  }

  async findAll() {
    return await this.read();
  }

  async findById(id) {
    const recipes = await this.read();
    return recipes.find(r => r.id === id);
  }

  async create(recipe) {
    const recipes = await this.read();
    recipes.push(recipe);
    await this.write(recipes);
    return recipe;
  }

  async update(id, data) {
    const recipes = await this.read();
    const index = recipes.findIndex(r => r.id === id);
    if (index === -1) return null;
    
    recipes[index] = { ...recipes[index], ...data, updatedAt: new Date().toISOString() };
    await this.write(recipes);
    return recipes[index];
  }

  async delete(id) {
    const recipes = await this.read();
    const filtered = recipes.filter(r => r.id !== id);
    await this.write(filtered);
    return true;
  }
}

module.exports = new RecipeRepository();
