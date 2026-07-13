import type { ContentLanguage, QuranTranslationId, TafsirId } from './prayer';

/** Framework types for content modules — populated in later phases */

export type QuranAyah = {
  surahNumber: number;
  ayahNumber: number;
  textArabic: string;
  translation?: string;
};

export type QuranSurahMeta = {
  number: number;
  nameArabic: string;
  nameTransliterated: string;
  nameTranslated: string;
  ayahCount: number;
  revelationType: 'meccan' | 'medinan';
};

export type TranslationSource = {
  id: QuranTranslationId;
  language: ContentLanguage;
  name: string;
  translator: string;
};

export type TafsirSource = {
  id: TafsirId;
  language: ContentLanguage;
  name: string;
  author: string;
};

export const QURAN_TRANSLATIONS: TranslationSource[] = [
  {
    id: 'sahih-international',
    language: 'en',
    name: 'Sahih International',
    translator: 'Saheeh International',
  },
  {
    id: 'bayaan-foundation',
    language: 'bn',
    name: 'Bayaan Foundation',
    translator: 'Bayaan Foundation',
  },
];

export const TAFSIR_SOURCES: TafsirSource[] = [
  {
    id: 'ibn-kathir-en',
    language: 'en',
    name: 'Tafsir Ibn Kathir',
    author: 'Ibn Kathir',
  },
  {
    id: 'abu-bakr-zakaria-bn',
    language: 'bn',
    name: 'Abu Bakr Zakaria',
    author: 'Abu Bakr Zakaria',
  },
];

export type HisnulMuslimCategory = {
  id: string;
  titleKey: string;
  itemCount: number;
};

export type HisnulMuslimItem = {
  id: string;
  categoryId: string;
  titleKey: string;
  arabic: string;
  transliteration?: string;
  translationKey: string;
};

/** Fatwa framework — content skipped in v1, structure ready for phase 4 */
export type FatwaCategory = {
  id: string;
  titleKey: string;
};

export type FatwaEntry = {
  id: string;
  categoryId: string;
  questionKey: string;
  answerKey: string;
  source?: string;
  scholar?: string;
};

export type RecitationSource = {
  id: string;
  reciterName: string;
  style: string;
  language: string;
};
