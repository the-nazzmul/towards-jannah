import { toHijri } from 'hijri-converter';
import { addDays, format } from 'date-fns';

export type HijriDateInfo = {
  day: number;
  month: number;
  monthName: string;
  year: number;
  formatted: string;
};

const HIJRI_MONTHS_EN = [
  'Muharram',
  'Safar',
  'Rabi al-Awwal',
  'Rabi al-Thani',
  'Jumada al-Awwal',
  'Jumada al-Thani',
  'Rajab',
  "Sha'ban",
  'Ramadan',
  'Shawwal',
  'Dhul Qadah',
  'Dhul Hijjah',
];

export function getHijriDate(date = new Date(), adjustment = 0): HijriDateInfo {
  const adjusted = addDays(date, adjustment);
  const hijri = toHijri(
    adjusted.getFullYear(),
    adjusted.getMonth() + 1,
    adjusted.getDate()
  );

  return {
    day: hijri.hd,
    month: hijri.hm,
    monthName: HIJRI_MONTHS_EN[hijri.hm - 1] ?? '',
    year: hijri.hy,
    formatted: `${hijri.hd} ${HIJRI_MONTHS_EN[hijri.hm - 1]} ${hijri.hy}`,
  };
}

export function getGregorianLabel(date = new Date(), locale = 'en'): string {
  return format(date, 'EEEE, d MMMM yyyy');
}
