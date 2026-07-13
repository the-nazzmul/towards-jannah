# Towards Jannah

An all-in-one Muslim lifestyle app built with **Expo (React Native)**. Congregation (jama'ah) alerts are the core feature — reliable, GPS-based reminders so you never miss prayer at your local masjid.

## Run on your iPhone (no Android device needed)

1. Install [Expo Go](https://expo.dev/go) from the App Store on your iPhone.
2. On your Mac, clone this repo and run:

```bash
npm install
npx expo start
```

3. Scan the QR code with your iPhone camera — the app opens in Expo Go.

For a standalone build you can install without Expo Go (TestFlight / App Store later):

```bash
npx eas build --platform ios
```

## Features in this build

| Feature | Status |
|---------|--------|
| **Congregation alerts** (per-prayer iqamah offsets, advance warnings) | ✅ Core |
| GPS prayer times (Umm al-Qura, standard madhab) | ✅ |
| Home dashboard with next congregation countdown | ✅ |
| Hijri calendar with ±2 day adjustment | ✅ |
| Qibla compass | ✅ |
| Multi-language (EN, AR, BN, HI, UR) + RTL | ✅ |
| Quran + Tafsir + Hisnul Muslim + Fatwa frameworks | 🔜 Phase 2–4 |

## Congregation alerts — how they work

1. **GPS** calculates exact adhan times for your location.
2. You set **iqamah offset** per prayer (e.g. Fajr +20 min after adhan) or a **fixed time** (e.g. `14:30`).
3. The app schedules **two notifications** per prayer:
   - **Advance warning** — "Get ready" (default 5–10 min before jama'ah)
   - **At iqamah** — "Congregation now"
4. Notifications reschedule automatically when location or settings change.

Open the **Congregation** tab to configure each prayer.

## Configuration defaults

- Prayer calculation: **Umm al-Qura**, standard (Shafi) madhab
- Quran translation (planned): Sahih International (EN), Bayaan Foundation (BN)
- Tafsir (planned): Ibn Kathir (EN), Abu Bakr Zakaria (BN)

## Project structure

```
app/                  # Expo Router screens
src/
  features/           # congregation, prayer UI
  services/           # prayer, congregation scheduler, notifications
  theme/              # Color palette (all colors in variables)
  i18n/               # Translations
  types/              # Domain models
```

## App Store readiness

- Bundle ID: `com.towardsjannah.app`
- Location & notification permission strings configured
- Android exact-alarm permissions declared for reliable congregation alerts
- TypeScript strict mode enabled

## Scripts

```bash
npm start          # Dev server
npm run typecheck  # TypeScript check
```

## License

See [LICENSE](LICENSE).
