const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'db.json');

/**
 * Load database contents, creating database file if missing
 */
function readDb() {
  try {
    if (!fs.existsSync(DB_PATH)) {
      const defaultData = { users: [], history: [] };
      fs.writeFileSync(DB_PATH, JSON.stringify(defaultData, null, 2), 'utf-8');
      return defaultData;
    }
    const content = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(content);
  } catch (err) {
    console.error('Error reading local JSON db, returning empty template:', err.message);
    return { users: [], history: [] };
  }
}

/**
 * Save data to local JSON file
 */
function writeDb(data) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Error writing to local JSON db:', err.message);
    return false;
  }
}

module.exports = {
  readDb,
  writeDb,
};
