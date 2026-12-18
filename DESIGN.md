---
version: alpha
name: Australian Grant Calendar
description: Direktori pengumuman beasiswa Australia; setiap grant menampilkan tanggal, penyedia, manfaat, persyaratan, catatan penting, dan tautan resmi.
colors:
  ground: "#FFFFFF"
  ink: "#142A44"
  muted: "#4A6178"
  signal: "#1B3A6B"
  accent: "#0E8A5F"
  amber: "#9A6B00"
  alert: "#B3372A"
  line: "#D9E1EA"
typography:
  display:
    fontFamily: "Public Sans"
    fontSize: "30px"
    fontWeight: "600"
  body:
    fontFamily: "Public Sans"
    fontSize: "16px"
    lineHeight: "1.6"
rounded:
  sm: "6px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "32px"
components:
  button-primary:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ground}"
    rounded: "{rounded.sm}"
    padding: "10px 18px"
---

## Overview

Halaman direktori pengumuman beasiswa. Sumber tampilan: laman pengumuman beasiswa resmi dan prospektus universitas cetak — tipografi, tabel metadata, daftar persyaratan, dan garis aturan tipis. Kalender hanya judul produk, bukan motif visual.

## Colors

- Ground #FFFFFF: kertas formulir bersih.
- Ink #142A44: biru-hitam untuk teks utama, kontras AA+ di atas ground.
- Muted #4A6178: teks sekunder kebiruan, tetap >=4.5:1 di atas ground.
- Signal #1B3A6B: navy utama, satu tugas — aksi, tautan aktif, dan penanda aktif.
- Accent #0E8A5F: hijau aksen, dipakai hemat (mis. penanda jumlah koleksi). Tidak ada gradasi pada elemen UI.
- Amber #9A6B00: hanya urgensi deadline <=30 hari.
- Alert #B3372A: hanya urgensi deadline <=7 hari.
- Line #D9E1EA: pemisah kebiruan ala formulir.

## Typography

Public Sans untuk seluruh halaman — sans humanis yang tegas. Brand "Australian Grant Calendar" hanya teks (tanpa gambar/lambang) dengan bobot 700. Judul halaman dan nama skema memakai bobot 600–700 dengan tracking rapat; isi, metadata, dan tombol memakai bobot reguler/sedang. Angka tanggal dan hitung mundur memakai tabular-nums. Label memakai sentence case; tidak ada label mono all-caps di mana-mana.

## Layout

Satu kolom daftar vertikal, kontainer sekitar 880–920px rata kiri. Setiap grant satu <article> dengan struktur: kepala (penyedia, nama skema, blok deadline di kanan) → baris info jenjang/pendanaan/tujuan → tabel metadata 3 kolom → ringkasan → Manfaat utama → Persyaratan utama → baris aksi → ekspansi persyaratan lengkap. Tidak ada grid kartu 2–3 kolom dan tidak ada grid kalender bulan.

## Elevation & Depth

Rata semua. Tanpa shadow; kedalaman hanya dari hierarki tipografi dan garis aturan.

## Shapes

Radius 6px hanya pada tombol dan input. Entri grant tanpa radius dan tanpa latar kartu.

## Components

Header dengan brand teks "Australian Grant Calendar" (tanpa gambar), penanda negara Australia (satu-satunya negara pada v1), judul halaman rata kiri, panel filter, kartu grant ringkas di beranda yang menaut ke halaman detail penuh, tombol primer navy "Kunjungi situs resmi" dengan tombol outline untuk panduan/simpan/tambah ke kalender, dan footer disclaimer verifikasi sumber. Semua layar memakai komponen dan token yang sama persis.

## Do's and Don'ts

- Do: tampilkan info lengkap per grant — nama resmi, penyedia, tujuan, jenjang, jenis pendanaan, tanggal dibuka & deadline + hitung mundur, manfaat, persyaratan, catatan penting, tautan resmi terpisah, dan tanggal terakhir diperiksa.
- Do: sembunyikan field kosong, kecuali Dibuka/Deadline menampilkan "Belum diumumkan".
- Do: hitung status dan hitung mundur dari data; jangan hardcode.
- Don't change: token warna, font, dan struktur entri di atas adalah kontrak untuk semua layar.
- Don't use: gradasi apa pun (termasuk ungu/indigo dan teks gradasi), font Inter/Space Grotesk/Geist/Fraunces/Instrument Serif, hero terpusat + pill badge + tiga kartu, glass/blur, rounded-2xl + shadow menyeluruh, penomoran dekoratif 01/02/03, satu kata headline berwarna, label mono all-caps, copy "Elevate/Seamless/Get Started", grid kalender bulan, kartu grant 2–3 kolom, ilustrasi/foto stok dekoratif.
