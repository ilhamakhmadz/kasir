/**
 * Write queue / mutex untuk serialisasi operasi tulis pada satu perangkat (§6.4).
 * Satu antrean FIFO berbasis promise-chain. Tidak ada write paralel.
 */
class WriteQueue {
  private chain: Promise<unknown> = Promise.resolve();

  /**
   * Jalankan task secara serial. Hasil/lemparan diteruskan ke pemanggil,
   * tapi kegagalan satu task tidak menghentikan antrean berikutnya.
   */
  run<T>(task: () => Promise<T>): Promise<T> {
    const result = this.chain.then(() => task());
    // Rantai lanjut meskipun task gagal.
    this.chain = result.then(
      () => undefined,
      () => undefined
    );
    return result;
  }
}

export const writeQueue = new WriteQueue();
