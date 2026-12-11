# Portofolio Adzi Setiaji

Website portofolio statis untuk siswa SMK jurusan TKJ. Dibuat dengan HTML5, CSS3, dan Vanilla JavaScript tanpa framework.

## Struktur Folder

```
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   └── profile.svg
│   ├── icons/
│   │   └── favicon.svg
│   └── CV-Adzi-Setiaji.pdf   (tambahkan sendiri)
├── vercel.json
└── README.md
```

## Fitur

- Navbar transparan dengan efek blur, sticky saat di-scroll, dan indikator menu animasi
- Mobile hamburger menu
- Dark / light mode, tersimpan di browser
- Hero dengan animasi masuk, Explore My Work, dan Download CV
- Skills, Projects, Experience timeline, dan Contact
- Contact form dengan validasi JavaScript
- Scroll reveal dengan Intersection Observer dan tombol back to top
- Responsif untuk desktop, tablet, dan smartphone

## Menjalankan di VS Code

1. Buka folder `portfolio` di VS Code (File > Open Folder).
2. Pasang extension **Live Server** (penulis: Ritwick Dey).
3. Klik kanan `index.html`, lalu pilih **Open with Live Server**.
4. Website terbuka di `http://127.0.0.1:5500`.

Koneksi internet dibutuhkan untuk memuat Google Fonts dan Lucide Icons.

## Cara Mengganti Data

| Yang diganti | Lokasi |
| --- | --- |
| Nama, sekolah, jurusan, deskripsi | `index.html` |
| Hard skills, soft skills, projects | `js/script.js` (bagian DATA) |
| Foto profil | `assets/images/profile.svg`, ganti dengan `profile.jpg` lalu ubah path di `index.html` |
| File CV | `assets/CV-Adzi-Setiaji.pdf` |
| Username GitHub | `index.html` (cari `ganti-username`) |
| Periode PKL | `index.html` (cari `[Isi periode PKL]`) |
| Warna | Variabel `:root` di `css/style.css` |

Konten project dan skill dalam file ini adalah data contoh. Sesuaikan dengan pengalaman dan kemampuanmu yang sebenarnya.

## Catatan Contact Form

Form hanya memvalidasi isian di browser. Pesan belum benar-benar terkirim. Untuk mengirim pesan sungguhan, hubungkan form ke layanan seperti Formspree, Google Apps Script, atau EmailJS.

## Deploy ke Vercel melalui GitHub

1. Buat repository baru di GitHub, lalu upload seluruh isi folder `portfolio` (bukan folder induknya).
2. Buka [vercel.com](https://vercel.com) dan login dengan akun GitHub.
3. Klik **Add New > Project**, pilih repository tersebut, lalu klik **Import**.
4. Pada pengaturan, pilih **Framework Preset: Other**. Biarkan Build Command dan Output Directory kosong.
5. Klik **Deploy**. Setelah selesai, Vercel memberi link seperti `https://nama-project.vercel.app`.
6. Setiap perubahan yang di-push ke GitHub akan otomatis di-deploy ulang.

`vercel.json` berisi `cleanUrls` agar URL tampil tanpa ekstensi. File ini opsional, tetapi sudah disertakan.
