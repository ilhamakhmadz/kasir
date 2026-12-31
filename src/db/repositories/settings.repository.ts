import { getDb, queryFirst } from '../database';
import { writeQueue } from '../write-queue';

/** Key settings yang menandai onboarding P0 (§8 Fase 02). */
export const ONBOARDING_KEYS = {
  storeName: 'business.name',
  businessMode: 'business.mode',
  timezone: 'business.timezone',
  onboardedAt: 'business.onboarded_at',
} as const;

export async function getSetting(key: string): Promise<string | null> {
  const row = await queryFirst<{ value: string }>(
    'SELECT value FROM settings WHERE key = ?',
    [key]
  );
  return row?.value ?? null;
}

export async function setSetting(key: string, value: string): Promise<void> {
  const db = await getDb();
  await writeQueue.run(() =>
    db.runAsync(
      `INSERT INTO settings(key, value) VALUES(?, ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
      key,
      value
    )
  );
}

/**
 * Onboarding dianggap selesai bila nama toko terisi dan sudah ada minimal
 * satu user OWNER aktif. Gerbang awal sebelum modul auth penuh (Fase 02).
 */
export async function isOnboarded(): Promise<boolean> {
  const name = await getSetting(ONBOARDING_KEYS.storeName);
  if (!name) return false;
  const owner = await queryFirst<{ c: number }>(
    "SELECT COUNT(*) AS c FROM users WHERE role = 'OWNER' AND active = 1"
  );
  return (owner?.c ?? 0) > 0;
}
