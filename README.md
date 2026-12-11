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

Di week ini ada dua pekerjaan: menulis unit test, dan membuat aplikasi lebih cepat dibuka. Dua-duanya hanya di sisi frontend.

- **Testing** — mengecek 3 fungsi otomatis pakai Vitest, total 10 test, semuanya lulus.
- **Optimisasi** — mengecilkan gambar dan memecah JavaScript. Skor performa mobile naik dari **84 ke 94**.

---

### Bagian 1 — Unit Test

**Apa itu unit test?** Kode yang tugasnya mengecek fungsi kita secara otomatis. Jadi kalau nanti fungsi diubah dan rusak, test langsung gagal sebelum aplikasi dipakai pengguna. Ini juga jadi pengaman waktu kita melakukan optimisasi di Bagian 2.

**Fungsi yang dipilih**

Ada tiga fungsi di `src/data/anakAsuh.js`. Ketiganya dipilih karena fungsi murni, artinya cuma menerima input lalu mengembalikan hasil, tanpa menampilkan apa pun ke layar. Jadi gampang dites dan hasilnya pasti.

| Fungsi | Gunanya di aplikasi | Harus terjadi | Tidak boleh terjadi |
|---|---|---|---|
| `formatTanggal` | Mengubah tanggal `2024-03-07` jadi `7 Maret 2024` untuk ditampilkan | `'2024-03-07'` jadi `'7 Maret 2024'`; tanggal kosong jadi `'-'` | Tidak boleh error; hasilnya tidak boleh `undefined`, `NaN`, atau `1 undefined 2024` |
| `hitungUsia` | Menghitung umur anak dari tanggal lahir | `'2010-05-01'` saat sekarang 2026-12-07 jadi `'16 Tahun'` | Tidak boleh menghasilkan umur minus; tanggal ngawur tidak boleh jadi angka aneh |
| `buatIdAnak` | Membuat id baru seperti `AA-2026-008` | Daftar kosong jadi `'AA-2026-001'`; id terakhir 007 jadi `'AA-2026-008'` | Tidak boleh ada nomor dobel; id rusak seperti `'abc'` tidak boleh jadi `NaN` |

**Cara menjalankan**

```bash
npm test
```

File test-nya ada di `src/data/anakAsuh.test.js`.

Setiap test ditulis dengan pola **Arrange – Act – Assert**, artinya: siapkan datanya, panggil fungsinya, lalu cek hasilnya. Khusus `hitungUsia` dan `buatIdAnak`, tanggal "hari ini" dikunci dulu pakai `vi.setSystemTime()` supaya hasilnya tetap sama walaupun dijalankan tahun depan.

**Hasil test**

Semua lulus, 10 test:

- `formatTanggal` — 4 test
- `hitungUsia` — 3 test
- `buatIdAnak` — 3 test

Screenshot hasilnya: `docs/ss/week 12/05-unit-test-hijau.png`

**Bug yang ketemu gara-gara testing ini**

Awalnya test cuma 9 dan semuanya hijau. Tapi waktu halaman Data Anak dibuka, tanggal masuk anak tampil aneh: **"Masuk: NaN September 2025"**.

Ternyata backend mengirim tanggal lengkap dengan jam, contohnya `"2025-09-09T00:00:00.000Z"`. Sedangkan `formatTanggal` cuma memotong di tanda `-`, jadi bagian `09T00:00:00.000Z` dianggap angka dan hasilnya `NaN`.

Perbaikannya: ambil dulu 10 karakter pertama (jadi `2025-09-09`), baru dipecah. Setelah itu ditambah 1 test baru untuk kasus ini, jadi totalnya 10 test.

---

### Bagian 2 — Optimisasi Performa

**Cara mengukur**

Pakai Chrome DevTools → tab **Lighthouse** → mode Navigation → kategori Performance, di halaman utama `/`.

Aplikasi dijalankan dari hasil build (`npm run build` lalu `npm run preview`), bukan dari `npm run dev`. Alasannya supaya yang diukur sama dengan yang nanti diterima pengguna. Kalau diukur dari dev server, hasilnya tidak akurat karena masih ada hot reload.

**Hasil sebelum optimisasi**

| Metrik | Mobile | Desktop |
|---|---|---|
| **Performance** | **84** | **99** |
| Accessibility | 93 | 93 |
| Best Practices | 100 | 100 |
| SEO | 83 | 83 |
| First Contentful Paint | 1.4 s | 0.4 s |
| Largest Contentful Paint | 4.3 s | 0.9 s |
| Total Blocking Time | 170 ms | 0 ms |
| Cumulative Layout Shift | 0 | 0 |
| Speed Index | 1.4 s | 0.4 s |

Yang paling bermasalah adalah **LCP (Largest Contentful Paint)** di mobile: **4.3 detik**. LCP itu waktu sampai elemen terbesar di halaman muncul. Batas yang dianggap bagus adalah 2.5 detik, jadi ini masih merah.

Artinya: gambar besar di halaman terlalu lama muncul, terutama di HP dengan internet lambat.

Rekomendasi teratas dari Lighthouse:

1. **Improve image delivery** — bisa hemat sekitar 426 KiB
2. **Reduce unused JavaScript** — bisa hemat sekitar 55 KiB
3. **Avoid long main-thread tasks** — ada 3 long task

Screenshot skor sebelum: `docs/ss/week 12/01-lighthouse-sebelum-mobile.png` dan `02-lighthouse-sebelum-desktop.png`

---

#### Optimisasi 1 — Gambar dikecilkan

Lima gambar diubah ke format **WebP** (format gambar modern yang ukurannya lebih kecil) dan diperkecil sesuai ukuran tampilannya. Prosesnya pakai script `scripts/optimasi-gambar.py`.

| Gambar | Sebelum | Sesudah |
|---|---|---|
| `logo-panti.png` | 423.4 KB | 10.5 KB |
| `foto-anak-asuh.jpeg` | 90.6 KB | 74.9 KB |
| `andi-prasetyo.png` | 934.4 KB | 6.4 KB |
| `dina-april.png` | 1898.5 KB | 10.6 KB |
| `farendra-alfiansyah.png` | 933.6 KB | 7.2 KB |

Contoh yang paling kelihatan: **logo 423 KB padahal di header cuma tampil kecil**. Setelah jadi WebP tinggal 10.5 KB.

Selain itu, gambar hero di homepage dikasih `width` dan `height`. Tujuannya supaya browser sudah tahu ukuran gambarnya sebelum gambar selesai diunduh, jadi teks di bawahnya tidak "melompat" saat gambar muncul.

Ada satu hal yang sengaja **tidak** dipakai: `loading="lazy"` pada gambar hero. Walaupun biasanya lazy loading itu bagus, untuk gambar hero justru bikin lambat, karena gambar itulah yang jadi LCP. Kalau ditunda, LCP malah makin buruk.

#### Optimisasi 2 — JavaScript dipecah (code splitting)

Sebelumnya semua halaman digabung jadi **satu file JavaScript 327 KB**. Jadi waktu orang membuka homepage, mereka ikut mengunduh kode untuk Dashboard, Data Anak, dan form — padahal belum tentu halaman itu dibuka.

Sekarang halaman Dashboard, Data Anak, Detail Anak, Tambah Anak, dan Edit Anak baru diambil **saat halamannya dibuka** (`React.lazy` + `Suspense`). Homepage dan Login tetap dimuat langsung supaya tidak lambat.

Hasil build:

- Sebelum: 1 file JavaScript **327.24 KB** (gzip 99.27 KB)
- Sesudah: file utama **281.18 KB** (gzip 89.16 KB), sisanya jadi file-file kecil per halaman

---

### Hasil sesudah optimisasi

| Metrik | Mobile sebelum | Mobile sesudah | Desktop sebelum | Desktop sesudah |
|---|---|---|---|---|
| **Performance** | **84** | **94** | **99** | **100** |
| First Contentful Paint | 1.4 s | 1.5 s | 0.4 s | 0.4 s |
| Largest Contentful Paint | 4.3 s | **2.4 s** | 0.9 s | **0.5 s** |
| Total Blocking Time | 170 ms | 200 ms | 0 ms | 0 ms |
| Cumulative Layout Shift | 0 | 0 | 0 | 0 |
| Speed Index | 1.4 s | 1.5 s | 0.4 s | 1.1 s |

Screenshot skor sesudah: `docs/ss/week 12/07-lighthouse-sesudah-mobile.png` dan `08-lighthouse-sesudah-desktop.png`

### Kenapa skornya bisa naik

- **LCP mobile dari 4.3 detik jadi 2.4 detik.** Penyebabnya gambar logo yang tadinya 423 KB. Setelah jadi WebP 10.5 KB, browser jauh lebih cepat selesai mengunduh elemen terbesar di halaman. Sekarang sudah masuk batas bagus (di bawah 2.5 detik).
- **JavaScript awal dari 327 KB jadi 281 KB.** Homepage tidak lagi ikut mengunduh kode halaman lain, jadi lebih ringan di awal.
- **CLS tetap 0** karena gambar hero sudah punya ukuran yang jelas, jadi tata letak tidak bergeser.
- **Desktop cuma naik dari 99 ke 100.** Di desktop gambar 90 KB memang sudah muncul hampir seketika, jadi tidak banyak yang bisa diperbaiki lagi.

Catatan: angka TBT dan Speed Index bisa beda sedikit tiap kali dijalankan. Itu normal, karena Lighthouse cuma memberi estimasi dan memakai simulasi jaringan lambat.

## Screenshot

Bukti tampilan tiap tahap ada di `docs/ss/week 6/`, `docs/ss/week 7/`, dan `docs/ss/week 12/`.

Pada `docs/ss/week 12/` isinya:

- `01-lighthouse-sebelum-mobile.png`, `02-lighthouse-sebelum-desktop.png` — skor sebelum optimisasi
- `05-unit-test-hijau.png` — hasil `npm test` (10 test lulus)
- `06-cek foto yang dikecilkan*.png` — bukti gambar WebP tetap tampil normal
- `07-lighthouse-sesudah-mobile.png`, `08-lighthouse-sesudah-desktop.png` — skor sesudah optimisasi
- `09-desktop.png`, `10-mobile.png` — tampilan homepage di desktop dan mobile
