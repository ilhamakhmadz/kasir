import { create } from 'zustand';

import { getDb } from '@/db/database';
import { isOnboarded } from '@/db/repositories/settings.repository';

export type BootstrapStatus = 'idle' | 'loading' | 'ready' | 'error';

interface BootstrapState {
  status: BootstrapStatus;
  onboarded: boolean;
  error: string | null;
  run: () => Promise<void>;
  retry: () => Promise<void>;
}

/**
 * Bootstrap aplikasi: buka DB + migrasi, lalu tentukan apakah onboarding
 * sudah selesai. State ini hanya untuk antarmuka; kebenaran data tetap SQLite.
 */
export const useBootstrapStore = create<BootstrapState>((set) => ({
  status: 'idle',
  onboarded: false,
  error: null,

  async run() {
    set({ status: 'loading', error: null });
    try {
      await getDb(); // memicu migrasi
      const onboarded = await isOnboarded();
      set({ status: 'ready', onboarded });
    } catch (e) {
      // Tampilkan informasi error yang aman, tanpa kredensial (§6.3).
      const message = e instanceof Error ? e.message : 'Gagal membuka database.';
      set({ status: 'error', error: message });
    }
  },

  async retry() {
    await useBootstrapStore.getState().run();
  },
}));
