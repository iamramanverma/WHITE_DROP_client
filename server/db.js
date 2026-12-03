import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const databasePath = path.resolve(process.env.DATABASE_PATH || path.join(here, '..', 'data', 'white-drop.sqlite'));
fs.mkdirSync(path.dirname(databasePath), { recursive: true });

export const db = new Database(databasePath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');
db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    size TEXT NOT NULL,
    descriptor TEXT NOT NULL,
    color TEXT NOT NULL,
    ideal TEXT NOT NULL,
    price REAL CHECK (price IS NULL OR price >= 0),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    event_type TEXT NOT NULL,
    event_date TEXT,
    guest_count INTEGER,
    address TEXT,
    notes TEXT,
    items TEXT NOT NULL,
    subtotal REAL,
    discount_percent INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'new',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS inquiries (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    event_type TEXT NOT NULL,
    event_date TEXT,
    message TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );
`);

const initialProducts = [
  { id: 'small', name: 'The Little One', size: '200 ml', descriptor: 'A graceful little refreshment', color: 'mint', ideal: 'Welcome drinks · Kids tables · Favors' },
  { id: 'medium', name: 'The Classic', size: '500 ml', descriptor: 'Our most-loved celebration size', color: 'blue', ideal: 'Guest tables · Everyday events' },
  { id: 'large', name: 'The Generous', size: '1 litre', descriptor: 'A little more to share', color: 'sand', ideal: 'Family tables · Long celebrations' },
];
const insertProduct = db.prepare(`INSERT OR IGNORE INTO products (id, name, size, descriptor, color, ideal, price)
  VALUES (@id, @name, @size, @descriptor, @color, @ideal, NULL)`);
const seed = db.transaction(() => initialProducts.forEach((product) => insertProduct.run(product)));
seed();
const insertSetting = db.prepare('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)');
const seedSettings = db.transaction(() => {
  insertSetting.run('bulk_discount_1_quantity', '0');
  insertSetting.run('bulk_discount_1_percent', '0');
  insertSetting.run('bulk_discount_2_quantity', '0');
  insertSetting.run('bulk_discount_2_percent', '0');
});
seedSettings();

export const getProducts = () => db.prepare('SELECT id, name, size, descriptor, color, ideal, price FROM products ORDER BY CASE id WHEN \'small\' THEN 1 WHEN \'medium\' THEN 2 ELSE 3 END').all();
export function getBulkDiscounts() {
  const rows = db.prepare("SELECT key, value FROM settings WHERE key LIKE 'bulk_discount_%'").all();
  const values = Object.fromEntries(rows.map(({ key, value }) => [key, Number(value)]));
  return [1, 2].map((index) => ({
    quantity: values[`bulk_discount_${index}_quantity`] || 0,
    percent: values[`bulk_discount_${index}_percent`] || 0,
  })).filter((tier) => tier.quantity > 0 && tier.percent > 0).sort((a, b) => a.quantity - b.quantity);
}
