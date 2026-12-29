# SIPANTI

Sistem Informasi Pengelolaan Panti Asuhan Amal Mulia Qurani. Aplikasi ini dipakai pengurus untuk mengelola data anak asuh, mulai dari melihat daftar, detail, menambah data, sampai edit dan hapus.

Project ini dibuat bertahap sebagai tugas Perancangan dan Pemrograman Web, mulai dari HTML/CSS, JavaScript, sampai React.

## Halaman yang ada

- `/` — homepage panti
- `/login` — form login pengurus
- `/dashboard` — ringkasan data panti
- `/data-anak` — daftar anak asuh, ada pencarian, filter, dan pagination
- `/data-anak/:id` — detail satu anak asuh
- `/tambah-anak` — form tambah anak asuh
- `/edit-anak/:id` — form edit anak asuh

## Week 6 — React Dasar

Pada week ini tampilan yang sebelumnya dibuat dengan HTML/CSS dipindahkan ke React.

- Routing pakai react-router-dom di `src/App.jsx`, tiap halaman punya route sendiri
- Data anak asuh disimpan di state pakai `useState` di `App.jsx`, lalu dikirim ke halaman daftar, detail, tambah, dan edit lewat props
- Menampilkan daftar pakai `.map()` dengan `key={anak.id}` di `DaftarAnak.jsx`
- Form tambah dan edit pakai controlled component, semua input punya `value` dan `onChange`, plus validasi field wajib sebelum disimpan (`FormAnak.jsx`)
- Conditional rendering di `DataAnak.jsx`, kalau datanya kosong muncul tulisan "Belum ada data Anak Asuh", kalau hasil filter kosong muncul pesan lain
- Bisa tambah, edit, dan hapus data. Untuk hapus dan logout ada dialog konfirmasi dulu, setelah itu muncul notifikasi
- CSS dipisah di folder `src/styles/`, jadi file komponen isinya hanya markup

Catatan: di week 6 datanya masih array statis di dalam kode, belum mengambil dari server.

## Week 7 — AJAX dan Konsumsi Mock API

Pada week ini data anak asuh tidak lagi ditulis langsung di dalam kode, tapi diambil dari mock API secara asinkron.

### Endpoint yang dipakai

Endpoint yang dipakai adalah /api/anak-asuh.json, yaitu file public/api/anak-asuh.json yang disajikan langsung oleh Vite. Mock API ini dipilih karena datanya sesuai dengan tema aplikasi (data anak asuh), tidak butuh database maupun API key, dan tidak bergantung pada layanan pihak lain sehingga tetap bisa dijalankan saat demo. Nanti di pekan 11 endpoint ini yang diganti dengan backend sungguhan.

### Cara pengambilan data

- Pengambilan data ada di fungsi ambilDaftarAnak() pada src/services/anakAsuhApi.js, memakai fetch()
- Setelah response diterima, status respon.ok diperiksa. Kalau gagal, fungsi melempar Error dengan pesan yang jelas, begitu juga kalau isi response bukan array
- Hasilnya berupa array data anak asuh yang siap dipakai halaman

### Penanganan loading, success, dan error

- src/App.jsx menyimpan state memuat, pesanError, dan percobaan
- useEffect memanggil ambilDaftarAnak(). Saat berhasil, data disimpan ke state daftarAnak; saat gagal, pesan error disimpan ke pesanError; setelah selesai, memuat diubah menjadi false
- Kondisi loading ditampilkan dengan SkeletonDaftar, kondisi error ditampilkan dengan PeringatanError beserta tombol "Coba Lagi"
- Tombol "Coba Lagi" memanggil muatUlang(), yang menaikkan nilai percobaan sehingga useEffect dijalankan ulang dan data diambil lagi
- Data hasil API ditampilkan sebagai list lewat DaftarAnak → KartuAnak dengan key={anak.id}
- Halaman detail dan edit juga menunggu data selesai dimuat, supaya tidak menampilkan "data anak asuh tidak ditemukan" saat data masih diambil

### Cara mengambil screenshot tiap kondisi

- Loading: nilai JEDA_MINIMAL di src/services/anakAsuhApi.js dinaikkan sementara (dari 700 ms), halaman di-refresh, lalu screenshot. Setelah itu nilainya dikembalikan
- Success: halaman daftar dibuka seperti biasa sampai data tampil
- Error: URL_DAFTAR_ANAK di src/services/anakAsuhApi.js diubah sementara ke alamat yang salah, halaman di-refresh sampai panel error dan tombol "Coba Lagi" muncul, lalu alamatnya dikembalikan seperti semula

Screenshot ketiga kondisi ada di docs/ss/week 7/.

Catatan: tambah, edit, dan hapus masih mengubah state di aplikasi, jadi perubahannya hilang saat halaman di-refresh.

## Week 12 — Testing dan Optimisasi Performa

Pada week ini diterapkan unit test memakai Vitest dan dua optimasi performa pada frontend.

### Fungsi yang diuji

Ada tiga fungsi murni (bukan komponen visual) di `src/data/anakAsuh.js` yang dipilih karena punya logika penting dan dipakai banyak halaman.

| Fungsi | Yang seharusnya terjadi | Yang tidak boleh terjadi |
|---|---|---|
| `formatTanggal(tanggal)` | `'2024-03-07'` menjadi `'7 Maret 2024'`; tanggal kosong mengembalikan `'-'` | tidak boleh melempar error; tidak boleh menghasilkan `'undefined'`, `'NaN'`, atau `'1 undefined 2024'` |
| `hitungUsia(tanggalLahir)` | `'2010-05-01'` saat tanggal sistem 2026-12-07 menghasilkan `'16 Tahun'` | tidak boleh menghasilkan usia negatif; tanggal lahir di masa depan atau tidak valid tidak boleh jadi angka aneh |
| `buatIdAnak(daftar)` | daftar kosong menghasilkan `'AA-2026-001'`; id terakhir `AA-2026-007` dilanjutkan jadi `'AA-2026-008'` | tidak boleh membuat nomor duplikat; id rusak seperti `'abc'` atau `null` tidak boleh menghasilkan `NaN` |

### Cara menjalankan test

```bash
npm test
```

Konfigurasi ada di `package.json` (script `test` dan `test:watch`). File test ada di `src/data/anakAsuh.test.js`.

Setiap test memakai pola Arrange-Act-Assert. Karena `hitungUsia` dan `buatIdAnak` membaca tanggal hari ini, test memakai `vi.useFakeTimers()` dan `vi.setSystemTime()` supaya hasilnya tetap sama kapan pun dijalankan.

### Hasil test

Sepuluh test lulus (`Test Files 1 passed`, `Tests 10 passed`):

- `formatTanggal` — 4 test
- `hitungUsia` — 3 test
- `buatIdAnak` — 3 test

Screenshot hasil test ada di `docs/ss/week 12/05-unit-test-hijau.png`.

### Bug yang ditemukan saat testing

Test awalnya berjumlah sembilan dan semuanya hijau. Tapi saat halaman data anak dijalankan, kartu anak menampilkan `"Masuk: NaN September 2025"`.

Penyebabnya, backend mengirim tanggal dalam format ISO datetime (`"2025-09-09T00:00:00.000Z"`), sedangkan `formatTanggal` hanya memotong berdasarkan tanda `-`. Akibatnya `Number("09T00:00:00.000Z")` menghasilkan `NaN`.

Perbaikannya, string tanggal dipotong dulu 10 karakter sebelum dipecah, sehingga format `YYYY-MM-DD` maupun ISO datetime sama-sama terbaca. Setelah itu ditambahkan satu test baru untuk kasus ini, jadi totalnya menjadi sepuluh test.

### Audit performa sebelum optimisasi

Audit dilakukan di Chrome DevTools tab Lighthouse, mode Navigation, kategori Performance, pada halaman utama `/` yang dijalankan lewat `npm run build` lalu `npm run preview`.

| Metrik | Mobile | Desktop |
|---|---|---|
| Performance | 84 | 99 |
| Accessibility | 93 | 93 |
| Best Practices | 100 | 100 |
| SEO | 83 | 83 |
| First Contentful Paint | 1.4 s | 0.4 s |
| Largest Contentful Paint | 4.3 s | 0.9 s |
| Total Blocking Time | 170 ms | 0 ms |
| Cumulative Layout Shift | 0 | 0 |
| Speed Index | 1.4 s | 0.4 s |

Masalah utamanya ada di LCP mobile 4.3 s, jauh di atas batas baik 2.5 s. Rekomendasi teratas dari Lighthouse:

1. Improve image delivery — estimasi hemat 426 KiB
2. Reduce unused JavaScript — estimasi hemat 55 KiB
3. Avoid long main-thread tasks — ditemukan 3 long task

Screenshot skor sebelum ada di `docs/ss/week 12/01-lighthouse-sebelum-mobile.png` dan `02-lighthouse-sebelum-desktop.png`.

### Optimisasi yang diterapkan

#### 1. Optimisasi gambar

Lima gambar dikonversi ke WebP dan diperkecil sesuai ukuran tampilannya memakai `scripts/optimasi-gambar.py` (butuh Pillow).

| Gambar | Sebelum | Sesudah |
|---|---|---|
| `logo-panti.png` | 423.4 KB | 10.5 KB |
| `foto-anak-asuh.jpeg` | 90.6 KB | 74.9 KB |
| `andi-prasetyo.png` | 934.4 KB | 6.4 KB |
| `dina-april.png` | 1898.5 KB | 10.6 KB |
| `farendra-alfiansyah.png` | 933.6 KB | 7.2 KB |

Selain itu, gambar hero di homepage diberi atribut `width` dan `height` supaya browser tahu ukurannya sebelum gambar selesai diunduh, sehingga tata letak tidak bergeser.

Sengaja tidak memakai `loading="lazy"` pada gambar hero, karena gambar tersebut justru elemen LCP dan menundanya akan memperlambat pemuatan.

#### 2. Code splitting

Di `src/App.jsx`, halaman Dashboard, Data Anak, Detail Anak, Tambah Anak, dan Edit Anak diubah menjadi `React.lazy` dan dibungkus `<Suspense>`. Halaman Homepage dan Login tetap diimpor biasa supaya LCP tidak mundur.

Hasil build:

- Sebelum: satu file JavaScript 327.24 KB (gzip 99.27 KB)
- Sesudah: file utama 281.18 KB (gzip 89.16 KB), ditambah chunk terpisah per halaman yang baru diunduh saat halamannya dibuka

### Audit performa sesudah optimisasi

| Metrik | Mobile sebelum | Mobile sesudah | Desktop sebelum | Desktop sesudah |
|---|---|---|---|---|
| Performance | 84 | 94 | 99 | 100 |
| First Contentful Paint | 1.4 s | 1.5 s | 0.4 s | 0.4 s |
| Largest Contentful Paint | 4.3 s | 2.4 s | 0.9 s | 0.5 s |
| Total Blocking Time | 170 ms | 200 ms | 0 ms | 0 ms |
| Cumulative Layout Shift | 0 | 0 | 0 | 0 |
| Speed Index | 1.4 s | 1.5 s | 0.4 s | 1.1 s |

Screenshot skor sesudah ada di `docs/ss/week 12/07-lighthouse-sesudah-mobile.png` dan `08-lighthouse-sesudah-desktop.png`.

### Kenapa perubahannya berdampak

- **LCP mobile turun dari 4.3 s ke 2.4 s.** Penyebab utamanya gambar logo berukuran 423 KB yang tampil kecil di header. Setelah dikonversi ke WebP dan diperkecil, ukurannya tinggal 10.5 KB. Karena browser lebih cepat selesai mengunduh elemen terbesar, LCP ikut turun dan melewati batas baik 2.5 s.
- **Ukuran JavaScript awal turun dari 327 KB ke 281 KB.** Sebelumnya semua halaman dibundel jadi satu, jadi halaman homepage ikut mengunduh kode Dashboard, Data Anak, dan form. Setelah dipecah, kode halaman lain baru diambil saat halaman itu dibuka.
- **CLS tetap 0** karena atribut `width` dan `height` pada gambar hero menjaga ruangnya sejak awal.
- **Skor desktop hanya naik 99 ke 100** karena di desktop gambar 90 KB memang sudah selesai dimuat hampir seketika, jadi ruang perbaikan tinggal sedikit.

Catatan: nilai TBT dan Speed Index bisa berbeda beberapa milidetik antar run, karena Lighthouse memakai estimasi dan throttling simulasi.

## Week 13 — Integrasi AI dengan Human-in-the-Loop

Pada week 13 ditambahkan panel Isi Cepat dengan AI di halaman Tambah Anak Asuh. Pengguna mengisi catatan anak asuh, lalu backend memanggil Groq dan mengembalikan draf data form. Draf tidak langsung disimpan: pengguna harus menekan Terapkan ke Form, memeriksa dan mengedit data, lalu menekan Tambah Anak untuk menyimpan.

Service pemanggil endpoint ada di `src/services/aiApi.js` dan hanya mengirim token JWT pengguna. API key AI tetap disimpan di `.env` backend.

Laporan lengkap, diagram, dan screenshot ada di [docs/ss/week 13 pada repository backend](https://github.com/Dwiriz12/SIPANTI-BACKEND/tree/main/docs/ss/week%2013).

## Screenshot

Bukti tampilan tiap tahap ada di `docs/ss/week 6/`, `docs/ss/week 7/`, dan `docs/ss/week 12/`.

Pada `docs/ss/week 12/` isinya:

- `01-lighthouse-sebelum-mobile.png`, `02-lighthouse-sebelum-desktop.png` — skor sebelum optimisasi
- `05-unit-test-hijau.png` — hasil `npm test` (10 test lulus)
- `06-cek foto yang dikecilkan*.png` — bukti gambar WebP tetap tampil normal
- `07-lighthouse-sesudah-mobile.png`, `08-lighthouse-sesudah-desktop.png` — skor sesudah optimisasi
- `09-desktop.png`, `10-mobile.png` — tampilan homepage di desktop dan mobile
