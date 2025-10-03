import fs from 'fs';
import path from 'path';

const dataDir = path.join(process.cwd(), 'data');
const animalsFile = path.join(dataDir, 'animals.json');
const usersFile = path.join(dataDir, 'users.json');

function ensureDataDirectory() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
}

export function readJsonOr(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw || 'null') ?? fallback;
  } catch {
    return fallback;
  }
}

export function writeJson(filePath, data) {
  ensureDataDirectory();
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

export function animalsDataPath() { return animalsFile; }
export function usersDataPath() { return usersFile; }


