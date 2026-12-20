# ALGORA — O'zbek tilida Python o'rganish ilovasi

Duolingo uslubida yaratilgan, gamifikatsiya qilingan **100% o'zbek tilidagi** Python o'quv ilovasi (Web/PWA).

## Asosiy imkoniyatlar
- **Brending va Maskot:** Boshiga milliy o'zbek do'ppisini kiygan vektorli (SVG) **qaldirg'och** (4 xil reaksiya: salomlashish, xursandchilik, dalda berish, oddiy holat).
- **Yo'nalish xaritasi (Skill Tree):** 5 ta bosqich, 20 ta real Python mashqlari (`print`, o'zgaruvchilar, `if/elif/else`, `for/while`, `list/def`).
- **Gamifikatsiya:** XP ballari, kunlik streak, 5 ta jon (Hearts), nishonlar va demo reyting.
- **Audio/Vizual effektlar:** Confetti, shake animatsiya va Web Audio API tovushlari.
- **Offline / PWA:** `manifest.json` va `service-worker.js` tayyor.
- **Dark / Light mode** va barcha progress `LocalStorage`da saqlanadi.

## Loyihani GitHub'ga yuklash
```bash
git init
git add .
git commit -m "ALGORA v1.0"
git branch -M main
git remote add origin https://github.com/USERNAME/algora.git
git push -u origin main
```

## Android APK formatiga o'girish (Capacitor orqali)
1. Node.js o'rnatilgan bo'lishi kerak.
2. Loyiha papkasida quyidagi buyruqlarni bajaring:
```bash
npm init -y
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init ALGORA uz.algora.app --web-dir .
npx cap add android
npx cap sync
```
3. Android Studio'da ochish va APK yig'ish:
```bash
npx cap open android
```
Android Studio'da: **Build → Build Bundle(s) / APK(s) → Build APK(s)**.
