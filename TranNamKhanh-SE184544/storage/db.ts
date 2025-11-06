import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('idols.db');

export function initDb() {
  db.execSync(`PRAGMA foreign_keys = ON;`);
  db.execSync(`
    CREATE TABLE IF NOT EXISTS idols (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      avatar TEXT,
      description TEXT,
      category TEXT
    );
  `);
  db.execSync(`
    CREATE TABLE IF NOT EXISTS favorites (
      id TEXT PRIMARY KEY NOT NULL,
      FOREIGN KEY(id) REFERENCES idols(id) ON DELETE CASCADE
    );
  `);
}

export function upsertIdols(rows: any[]) {
  const stmt = db.prepareSync(
    `INSERT INTO idols (id, name, avatar, description, category)
     VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       name=excluded.name,
       avatar=excluded.avatar,
       description=excluded.description,
       category=excluded.category;`
  );
  db.withTransactionSync(() => {
    rows.forEach((r: any) => {
      stmt.executeSync([
        r.id,
        r.name,
        r.avatar ?? null,
        r.description ?? null,
        r.category ?? null,
      ]);
    });
  });
}

export function getAllIdols(): any[] {
  return db.getAllSync(`SELECT * FROM idols ORDER BY name COLLATE NOCASE;`);
}

export function getIdolById(id: string) {
  return db.getFirstSync(`SELECT * FROM idols WHERE id = ?`, [id]);
}

export function getCategories(): string[] {
  const rows = db.getAllSync(`SELECT DISTINCT category FROM idols ORDER BY category;`);
  return ['All', ...rows.map((r: any) => r.category).filter(Boolean)];
}

export function getFavoriteIds(): string[] {
  const rows = db.getAllSync(`SELECT id FROM favorites;`);
  return rows.map((r: any) => r.id);
}

export function isFavorite(id: string): boolean {
  const row = db.getFirstSync(`SELECT 1 AS ok FROM favorites WHERE id = ?`, [id]);
  return !!row;
}

export function toggleFavorite(id: string): boolean {
  if (isFavorite(id)) {
    db.runSync(`DELETE FROM favorites WHERE id = ?`, [id]);
    return false;
  } else {
    db.runSync(`INSERT OR IGNORE INTO favorites (id) VALUES (?)`, [id]);
    return true;
  }
}

export function getFavoriteIdols(): any[] {
  return db.getAllSync(
    `SELECT i.* FROM idols i JOIN favorites f ON i.id = f.id ORDER BY i.name COLLATE NOCASE;`
  );
}
