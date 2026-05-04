import fs from 'fs';
import path from 'path';
import { Store } from './types';

const DATA_FILE = path.join(process.cwd(), 'data.json');

const DEFAULT_STORE: Store = { projects: [], tasks: [] };

export function readStore(): Store {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      writeStore(DEFAULT_STORE);
      return DEFAULT_STORE;
    }
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
  } catch {
    return DEFAULT_STORE;
  }
}

export function writeStore(data: Store): void {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}
