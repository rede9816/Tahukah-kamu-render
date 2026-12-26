# tahukah-kamu-render

Render video Tahukah Kamu & MaLiclips (Remotion, komposisi `StyleBaru`
1080x1920 30fps) lewat GitHub Actions. Repo publik supaya menit Actions
tidak kena kuota repo privat. Jangan taruh secret/API key/file pribadi di sini.

## Cara render

1. Taruh props JSON baru di `props/<nama>.json`
   (format sama seperti `props/test-kuota.json`).
2. Audio narasi: encode base64 ke
   `assets-b64/<audioDir>/narration.mp3.b64`
   (`audioDir` di props, mis. `style-baru/<slug>`).
   Musik/SFX bersama ada di `assets-b64/hapus-foto/`.
3. Push ke `main` — workflow `Render video` jalan otomatis, atau jalankan
   manual lewat tab Actions > Render video > Run workflow
   (isi composition, props, output).
4. Hasil: artifact `render-output` di run Actions, dan file mp4 di
   Releases dengan tag `render-<nomor run>` (bisa diunduh tanpa login).

Render selalu di GitHub, bukan di sistem Muse.
