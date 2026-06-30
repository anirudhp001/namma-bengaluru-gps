import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(__dirname, 'db.json');

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  createdAt: string;
}

export interface HistoryRecord {
  id: string;
  userId: string;
  source: string;
  destination: string;
  distanceKm: number;
  stopCount: number;
  algorithm: string;
  trafficMode: string;
  searchedAt: string;
}

export interface DbSchema {
  users: User[];
  history: HistoryRecord[];
}

export function readDb(): DbSchema {
  try {
    if (!fs.existsSync(DB_PATH)) {
      const defaultData: DbSchema = { users: [], history: [] };
      fs.writeFileSync(DB_PATH, JSON.stringify(defaultData, null, 2), 'utf-8');
      return defaultData;
    }
    const content = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(content);
  } catch (err: any) {
    console.error('Error reading local JSON db, returning empty template:', err.message);
    return { users: [], history: [] };
  }
}

export function writeDb(data: DbSchema): boolean {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err: any) {
    console.error('Error writing to local JSON db:', err.message);
    return false;
  }
}
