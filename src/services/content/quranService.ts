import type { QuranSurahMeta, QuranAyah, TranslationSource } from '@/types/content';
import { QURAN_TRANSLATIONS } from '@/types/content';

/**
 * Quran content service — framework for Phase 2.
 * Arabic text and translations will be loaded from SQLite bundles.
 */
export class QuranService {
  async getSurahList(): Promise<QuranSurahMeta[]> {
    return [];
  }

  async getAyahs(
    _surahNumber: number,
    _translationId: TranslationSource['id']
  ): Promise<QuranAyah[]> {
    return [];
  }

  getAvailableTranslations() {
    return QURAN_TRANSLATIONS;
  }

  async isTranslationDownloaded(_translationId: string): Promise<boolean> {
    return false;
  }

  async downloadTranslation(_translationId: string): Promise<void> {
    // Phase 2: download Sahih International / Bayaan Foundation packs
  }
}

export const quranService = new QuranService();
