const fs = require('fs/promises');
const path = require('path');

class BaseRepository {
  constructor(fileName) {
    this.filePath = path.join(__dirname, '../database', fileName);
  }

  async read() {
    try {
      const data = await fs.readFile(this.filePath, 'utf-8');
      return JSON.parse(data || '[]');
    } catch (error) {
      if (error.code === 'ENOENT') {
        await this.write([]);
        return [];
      }
      throw error;
    }
  }

  async write(data) {
    await fs.writeFile(this.filePath, JSON.stringify(data, null, 2));
  }
}

module.exports = BaseRepository;
