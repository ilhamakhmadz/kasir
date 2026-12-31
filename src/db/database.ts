import * as SQLite from 'expo-sqlite';
import type { SQLiteBindValue } from 'expo-sqlite';

import { LATEST_SCHEMA_VERSION, pendingMigrations } from './migrations';

const DB_NAME = 'universal_pos.db';

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

/**
 * Singleton koneksi + bootstrap. Membuka DB, menjalankan migrasi berurutan,
 * dan menolak membuka jika versi DB lebih baru dari yang didukung (§6.3).
 * Jangan pernah DROP/reset DB produksi saat startup gagal.
 */
export function getDb(): Promise<SQLite.SQLiteDatabase> {
  if (!dbPromise) {
    dbPromise = initialize().catch((error) => {
      // Reset agar percobaan berikutnya dapat mencoba lagi.
      dbPromise = null;
      throw error;
    });
  }
  return dbPromise;
}

async function initialize(): Promise<SQLite.SQLiteDatabase> {
  const db = await SQLite.openDatabaseAsync(DB_NAME);
  try {
    // PRAGMA foreign_keys bersifat per koneksi (§6.3).
    await db.execAsync('PRAGMA foreign_keys = ON; PRAGMA journal_mode = WAL;');

    const row = await db.getFirstAsync<{ user_version: number }>(
      'PRAGMA user_version'
    );
    const current = row?.user_version ?? 0;

    if (current > LATEST_SCHEMA_VERSION) {
      throw new Error(
        `SKHEMA_LEBIH_BARU: database v${current} > didukung v${LATEST_SCHEMA_VERSION}. ` +
          'Jangan buka dengan app lama. Pulihkan backup atau upgrade app.'
      );
    }

    for (const migration of pendingMigrations(current)) {
      await db.withExclusiveTransactionAsync(async (tx) => {
        await tx.execAsync(migration.sql); // hanya SQL statis yang dipercaya
        await tx.execAsync(`PRAGMA user_version = ${migration.version}`);
      });
    }

    return db;
  } catch (error) {
    await db.closeAsync().catch(() => {});
    throw error;
  }
}

/** Helper query terparameter untuk mencegah SQL injection (§6.3). */
export async function queryAll<T>(
  sql: string,
  params: SQLiteBindValue[] = []
): Promise<T[]> {
  const db = await getDb();
  return db.getAllAsync<T>(sql, ...params);
}

export async function queryFirst<T>(
  sql: string,
  params: SQLiteBindValue[] = []
): Promise<T | null> {
  const db = await getDb();
  return db.getFirstAsync<T>(sql, ...params);
}

/** Versi skema aktif (PRAGMA user_version) untuk diagnostics/tentang. */
export async function getSchemaVersion(): Promise<number> {
  const row = await queryFirst<{ user_version: number }>('PRAGMA user_version');
  return row?.user_version ?? 0;
}
