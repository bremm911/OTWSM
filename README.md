# Siap Pendadaran Manajemen

Web belajar interaktif untuk ujian pendadaran jurusan manajemen: ringkasan materi, flashcard, kuis, simulasi sidang, dan checklist berkas.

## Struktur
- `index.html` : kerangka halaman
- `style.css`  : tampilan (otomatis mode gelap mengikuti pengaturan HP/laptop)
- `app.js`     : logika (materi, flashcard, kuis, simulasi, checklist, progres di localStorage)
- `data/sdm.js`, `data/keuangan.js`, `data/operasional.js`, `data/pemasaran.js` : materi per bidang
- `data/umum.js` : checklist 15 berkas dan daftar sumber

## Menambah materi
Buka file bidangnya di folder `data/`, lalu tambahkan:
- topik baru ke array `topik` (id unik, judul, inti, poin; opsional `plus` dan `contoh`)
- kartu baru di akhir array `kartu` sebagai `["depan", "belakang"]` (tambahkan di akhir supaya progres hafalan lama tidak bergeser)
- soal kuis ke `kuis`: `{ t: "soal", o: [4 pilihan], j: indeks jawaban benar, p: "penjelasan" }`
- pertanyaan sidang ke `sidang`: `{ t: "pertanyaan", poin: ["poin jawaban", ...] }`
Untuk bidang baru, salin salah satu file, ganti `id`, lalu tambahkan `<script src="data/namafile.js">` di index.html sebelum `app.js`.

## Hosting gratis
- **Netlify:** buka app.netlify.com/drop lalu seret folder ini.
- **GitHub Pages:** unggah isi folder ke repository, lalu aktifkan Pages di Settings > Pages (branch main, folder root).
Tidak perlu build. Bisa juga dibuka langsung dengan mengklik index.html.
