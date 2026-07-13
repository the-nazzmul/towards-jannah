import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';
import { I18nManager } from 'react-native';
import type { SupportedLanguage } from '@/types/prayer';

import en from './locales/en.json';
import ar from './locales/ar.json';
import bn from './locales/bn.json';
import hi from './locales/hi.json';
import ur from './locales/ur.json';

const RTL_LANGUAGES: SupportedLanguage[] = ['ar', 'ur'];

export const SUPPORTED_LANGUAGES: {
  code: SupportedLanguage;
  label: string;
  nativeLabel: string;
}[] = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'ar', label: 'Arabic', nativeLabel: 'العربية' },
  { code: 'bn', label: 'Bengali', nativeLabel: 'বাংলা' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी' },
  { code: 'ur', label: 'Urdu', nativeLabel: 'اردو' },
];

function getDeviceLanguage(): SupportedLanguage {
  const deviceLang = Localization.getLocales()[0]?.languageCode ?? 'en';
  const supported: SupportedLanguage[] = ['en', 'ar', 'bn', 'hi', 'ur'];
  return supported.includes(deviceLang as SupportedLanguage)
    ? (deviceLang as SupportedLanguage)
    : 'en';
}

export async function applyRtlForLanguage(language: SupportedLanguage): Promise<void> {
  const shouldBeRtl = RTL_LANGUAGES.includes(language);
  if (I18nManager.isRTL !== shouldBeRtl) {
    I18nManager.allowRTL(shouldBeRtl);
    I18nManager.forceRTL(shouldBeRtl);
  }
}

export function initI18n(initialLanguage?: SupportedLanguage) {
  const lng = initialLanguage ?? getDeviceLanguage();

  if (!i18n.isInitialized) {
    i18n.use(initReactI18next).init({
      compatibilityJSON: 'v4',
      resources: {
        en: { translation: en },
        ar: { translation: ar },
        bn: { translation: bn },
        hi: { translation: hi },
        ur: { translation: ur },
      },
      lng,
      fallbackLng: 'en',
      interpolation: { escapeValue: false },
    });
  } else {
    i18n.changeLanguage(lng);
  }

  void applyRtlForLanguage(lng);
  return i18n;
}

export default i18n;
