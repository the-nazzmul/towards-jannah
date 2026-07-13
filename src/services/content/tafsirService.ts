import type { TafsirSource } from '@/types/content';
import { TAFSIR_SOURCES } from '@/types/content';

/**
 * Tafsir service — framework for Phase 2.
 * Ibn Kathir (EN) and Abu Bakr Zakaria (BN) in later phases.
 */
export class TafsirService {
  getAvailableSources(): TafsirSource[] {
    return TAFSIR_SOURCES;
  }

  async getTafsirForAyah(
    _surahNumber: number,
    _ayahNumber: number,
    _tafsirId: TafsirSource['id']
  ): Promise<string | null> {
    return null;
  }

  async isSourceDownloaded(_tafsirId: string): Promise<boolean> {
    return false;
  }

  async downloadSource(_tafsirId: string): Promise<void> {
    // Phase 2
  }
}

export const tafsirService = new TafsirService();
