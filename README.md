# Modul 6 - Push Notification (Expo)

## Jalankan
```bash
npm install
npx expo install --fix   # opsional, samain versi paket dgn SDK
npx expo start --go
```

## Struktur
- `app/_layout.tsx`  : handler foreground, cold start, response listener, `routeToMissionScreen` (Codelab 3)
- `app/index.tsx`    : menu
- `app/local.tsx`    : notifikasi lokal & terjadwal
- `app/push.tsx`     : token push + salin token
- `lib/notificationService.ts` : cek device, channel Android, izin, token
- `module6/code1.ts` : Codelab 1 (DAILY trigger jam 12:00)
- `module6/code2.ts` : Codelab 2 (cancelScheduledNotificationAsync)

## Tes Codelab 3
Kirim dari https://expo.dev/notifications dengan data `{"screen": "/local"}`,
lalu coba saat app terbuka, di background, dan di-kill. Data kosong -> balik ke Home.

Catatan: remote push di Android tidak jalan di Expo Go (SDK 53+), butuh development build.
Notifikasi lokal tetap jalan di Expo Go.
