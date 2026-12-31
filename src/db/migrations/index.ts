import { MIGRATION_001 } from './001_core';

/**
 * Registry migrasi berurutan (§6.3). Setiap entri = { version, sql }.
 * Tambah migrasi baru secara append, jangan mengubah yang sudah rilis.
 */
export interface Migration {
  version: number;
  sql: string;
}

export const MIGRATIONS: Migration[] = [
  { version: 1, sql: MIGRATION_001 },
];

export const LATEST_SCHEMA_VERSION = MIGRATIONS[MIGRATIONS.length - 1].version;

/** Daftar SQL yang harus dijalankan dari `current` ke `LATEST_SCHEMA_VERSION`. */
export function pendingMigrations(current: number): Migration[] {
  return MIGRATIONS.filter((m) => m.version > current).sort(
    (a, b) => a.version - b.version
  );
}
