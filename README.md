# Australian Grant Calendar

Direktori grant dan peluang pendanaan Australia.
Setiap grant menampilkan nama resmi, penyedia, tujuan, jenis program, bidang studi (bila ada),
manfaat, persyaratan (umum, akademik & bahasa, dokumen), catatan penting, tanggal pendaftaran
beserta hitung mundur, dan tautan resmi.

## Menjalankan

Tidak ada proses build dan tidak ada dependensi paket. Cukup sajikan folder ini sebagai situs statis,
misalnya:

```powershell
python -m http.server 8000
```

Lalu buka `http://localhost:8000`. Membuka `index.html` langsung dari berkas (`file://`) juga berfungsi
karena data dimuat lewat tag `<script>`, bukan `fetch`.

## Struktur

```
index.html          Beranda: satu baris ringkas per grant (judul, penyedia, info singkat,
                    deadline/status) dengan tautan ke halaman detail
detail.html?id=…    Halaman detail penuh satu grant: ringkasan, tabel metadata, manfaat,
                    persyaratan lengkap, linimasa, catatan penting, tautan resmi, dan grant lain
assets/favicon.svg  Favicon huruf "A" polos di atas navy
assets/icons/       Ikon aplikasi PWA 192/512/maskable + Apple touch icon 180
                    (huruf "A" polos di atas navy, tanpa lambang instansi apa pun)
manifest.webmanifest Konfigurasi aplikasi mobile (standalone, theme navy #1B3A6B)
assets/styles.css   Desain (token dari DESIGN.md)
assets/app.js       Render beranda & detail, pencarian/filter/sortir, status & hitung mundur,
                    koleksi tersimpan (localStorage), unduh .ics
data/grants.js      DATA GRANT — satu-satunya berkas yang perlu diubah admin
DESIGN.md           Kontrak desain
```

## Memperbarui data (admin)

Semua data ada di `data/grants.js` pada array `AUSTRALIAN_GRANTS`. Untuk mengubah tanggal atau menambah
grant, cukup edit entri tersebut lalu simpan:

- `dates.opensAt`, `dates.deadline`, `dates.announcement`, `dates.studyStart` — format ISO
  `YYYY-MM-DD`, atau `null` bila belum diumumkan penyedia.
- `callStatus` — `"open"`, `"closed"`, `"rolling"` (portal berjalan),
  `"per-course"` (tanggal berbeda per kursus), `"unknown"`, atau `"computed"` untuk mengikuti tanggal.
- `sourceCheckedAt` — tanggal terakhir data diverifikasi ke situs resmi (`YYYY-MM-DD`).
- Field yang kosong disembunyikan dari tampilan; pengecualian: Dibuka/Deadline menampilkan
  "Belum diumumkan". Jangan mengisi tanggal, skor IELTS/IPK, atau batas usia dengan perkiraan —
  tulis `null` bila penyedia belum mengumumkannya.

Status (Sedang dibuka / Belum dibuka / Tutup ≤30 hari / Sudah ditutup / Tanggal belum diumumkan)
dan hitung mundur selalu dihitung dari tanggal di data dibandingkan hari ini; tidak ada teks
hitung mundur yang ditulis tangan.

## Sumber data awal

Daftar nama grant dan tautan resmi berasal dari berkas "AUSTRALIA GRANT CALENDAR.docx",
dilengkapi dari halaman resmi masing-masing penyedia (DFAT/AII, Australia Awards in Indonesia,
Konsulat Jenderal Australia Surabaya, ASEAN Australia Centre, KONEKSI, ANU Indonesia Project–SMERU,
GrantConnect) dan diperiksa pada 16 Desember 2026. Halaman DFAT (AII) dan ASEAN Australia Centre
tidak dapat diakses otomatis saat pemeriksaan, sedangkan daftar peluang KONEKSI dimuat dinamis —
untuk grant-grant itu tanggal dan persyaratan spesifik ditandai mengikuti panduan resmi
penyedia, bukan diisi perkiraan.

## Catatan desain

Desain mengikuti `DESIGN.md`: palet navy `#1B3A6B` dengan aksen hijau `#0E8A5F`, dan huruf
Public Sans — direktori pengumuman beasiswa yang bersih dan profesional, dengan satu baris
ringkas per grant di beranda dan halaman detail penuh per grant. Brand hanya ditampilkan
sebagai teks "Australian Grant Calendar" — tanpa gambar dan tanpa lambang instansi apa pun.
