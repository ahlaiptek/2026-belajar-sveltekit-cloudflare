agenda yang aku lakukan

1. Bisa deploy projek SvelteKit demo dari starterkit Vite dengan baik ✅
2. Lalu aku kembangkan ke ada fitur databasenya
3. Lalu ada fitur koneksi ke bucket Cloudflare

---

## Perbedaan Svelte Biasa vs SvelteKit di Cloudflare

Walaupun sama-sama memakai Svelte untuk UI, cara kerja **Svelte biasa (Vite SPA)** dan **SvelteKit** sangat berbeda saat di-deploy ke **Cloudflare Workers & Static Assets**.

### Ringkasan Perbandingan

| Aspek | Svelte Biasa (Vite SPA) | SvelteKit (`@sveltejs/adapter-cloudflare`) |
| --- | --- | --- |
| **Sifat aplikasi** | Murni frontend (Client-Side Rendering / SPA) | Full-stack (SSR, Prerendering, API Routes, Form Actions) |
| **Output build** | Hanya file statis (`dist/`: `index.html`, JS, CSS) | Aset statis client (`.svelte-kit/cloudflare/client`) + kode server Cloudflare Worker |
| **Adapter** | Tidak perlu adapter | Wajib memakai `@sveltejs/adapter-cloudflare` |
| **Konfigurasi `wrangler.jsonc`** | Perlu menunjuk folder aset secara manual (`assets.directory: "./dist"` + `not_found_handling: "single-page-application"`) | Entry Worker dan folder aset diatur otomatis oleh `@sveltejs/adapter-cloudflare` (`env.ASSETS`) |
| **Tempat kode berjalan** | 100% di browser user | Di **browser** (komponen interaktif) + di **Cloudflare Edge Worker** (`+page.server.ts`, `+server.ts`, `hooks.server.ts`) |
| **Akses D1 Database & R2 Bucket** | Tidak bisa langsung (harus buat API/Worker terpisah) | Bisa langsung dari server SvelteKit lewat `platform.env` |
| **Keamanan secret / API key** | Tidak aman disimpan di frontend (terekspos ke browser) | Aman di sisi server Worker (`platform.env` / Cloudflare Secrets) |
| **SEO & Initial Load** | Browser menerima `index.html` kosong lalu render lewat JS | Worker mengirim HTML yang sudah jadi (SSR / prerendered) |

---

### 1. Svelte Biasa (Vite + Svelte) di Cloudflare

Saat menggunakan Svelte biasa tanpa SvelteKit, proses `vite build` hanya menghasilkan kumpulan file statis di folder `dist/`.

- **Cara kerja di Cloudflare:**
  Cloudflare hanya berperan sebagai penyaji file statis (**Workers Static Assets**). Tidak ada logika backend yang berjalan di Worker.
- **Routing:**
  Semua perpindahan halaman diurus oleh JavaScript di browser. Karena itu `wrangler.jsonc` biasanya membutuhkan `"not_found_handling": "single-page-application"` agar saat user me-refresh URL tertentu, Cloudflare tetap mengembalikan `index.html`.
- **Keterbatasan untuk database & bucket:**
  Karena seluruh kode dikirim dan dijalankan di browser user, Svelte biasa **tidak bisa** terhubung langsung secara aman ke **Cloudflare D1 (database)** atau **Cloudflare R2 (bucket)**. Jika butuh database atau bucket, kamu harus membuat backend/API Worker secara terpisah.

---

### 2. SvelteKit di Cloudflare

SvelteKit adalah framework full-stack. Dengan `@sveltejs/adapter-cloudflare`, hasil build-nya terbagi menjadi dua bagian yang saling terhubung:

1. **Client Assets (`.svelte-kit/cloudflare/client`)**
   Berisi JS, CSS, gambar, font, dan halaman yang di-prerender. Disajikan secara otomatis lewat binding `env.ASSETS`.
2. **Cloudflare Worker (Server)**
   Menjalankan kode server SvelteKit di edge network Cloudflare setiap kali ada request ke halaman dinamis atau API endpoint.

- **Contoh nyata di project demo ini:**
  - Halaman `/` dan `/about` tidak butuh data server dinamis sehingga bisa di-**prerender** menjadi HTML statis yang sangat cepat.
  - Halaman `/sverdle` mempunyai file `+page.server.ts` yang memproses logika permainan, validasi kata, dan cookie di sisi server (Cloudflare Worker).
- **Kelebihan untuk agenda pengembangan selanjutnya (Database & Bucket):**
  Karena SvelteKit sudah berjalan di dalam Cloudflare Worker, kamu bisa langsung mengakses **Cloudflare Bindings** dari file server (`+page.server.ts` atau `+server.ts`) lewat parameter `platform.env`:
  - **Database (D1):** `platform.env.DB.prepare(...)`
  - **Bucket (R2):** `platform.env.MY_BUCKET.put(...)` / `.get(...)`
  - **Environment / Secret:** `platform.env.API_SECRET`

  Semua query database, upload/download file ke bucket, dan autentikasi berjalan aman di server Cloudflare tanpa perlu membuat project backend terpisah.

---

### Kesimpulan: Kapan Pakai yang Mana?

- **Pakai Svelte biasa (SPA)** jika aplikasimu murni tampilan frontend statis/interaktif, tidak butuh SEO SSR, dan tidak butuh backend (atau sudah punya backend terpisah).
- **Pakai SvelteKit** jika ingin membangun aplikasi full-stack dalam satu project di Cloudflare — termasuk kebutuhan **SSR/SEO**, **API routes**, serta integrasi langsung dengan **Cloudflare D1 (database)** dan **Cloudflare R2 (bucket)**.
