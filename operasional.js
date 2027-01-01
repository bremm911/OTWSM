// Modul Operasional.
(window.MODUL = window.MODUL || []).push({
  id: "operasional",
  nama: "Operasional",
  judul: "Manajemen Operasional",
  warna: "#6a4c93",
  ringkas: "Persediaan, EOQ, value chain, supply chain, lokasi, layout, TQM, Six Sigma.",
  topik: [
    {
      id: "pengertian",
      judul: "Pengertian, tujuan, dan pentingnya",
      inti: "Mengelola faktor produksi untuk mengubah input jadi barang atau jasa: tepat waktu, tepat jumlah, tepat mutu, biaya efisien.",
      poin: [
        "**Definisi:** kegiatan yang fokus pada proses produksi dan penggunaan faktor produksi (bahan, mesin, peralatan, SDM) untuk mengubahnya menjadi barang atau jasa secara efektif dan efisien.",
        "**Tujuan:** efisiensi, produktivitas, ekonomi (hemat biaya), kualitas, dan waktu proses lebih singkat.",
        "**Sistem produksi:** input (sumber daya), proses transformasi, output (barang jadi, setengah jadi, atau jasa).",
        "**Kenapa penting:** terkait langsung dengan tujuan perusahaan yaitu profit dan keberlangsungan usaha. Operasional menyentuh hampir semua aspek, jadi tanpa operasional yang baik perusahaan sulit untung.",
        "**Karakteristik (Zulian Yamit):** punya tujuan menghasilkan barang atau jasa, ada kegiatan transformasi, ada mekanisme yang mengendalikan proses."
      ]
    },
    {
      id: "lingkup",
      judul: "Ruang lingkup dan tugas manajer operasional",
      inti: "Perencanaan sistem produksi, pengendalian produksi, dan informasi produksi.",
      poin: [
        "**Perencanaan sistem produksi:** perencanaan produk, lokasi pabrik, layout, lingkungan kerja, standar produksi.",
        "**Pengendalian produksi:** pengendalian proses, bahan, tenaga kerja, biaya, kualitas, pemeliharaan.",
        "**Informasi produksi:** internal (struktur organisasi), pelanggan (produk pesanan), pasar.",
        "**Tugas manajer operasional:** merencanakan kualitas dan kuantitas bahan baku, mengatur layout pabrik, mengatur lokasi gudang dan mesin, memelihara peralatan, menciptakan strategi produk yang unik dengan biaya efektif, menyusun jadwal kerja efisien, bertanggung jawab atas kualitas dan kuantitas hasil produksi.",
        "**Kegiatan manajerial MO:** pemilihan proses, perancangan metode, pengoperasian (jadwal dan alokasi), pengawasan (tindakan korektif), pembaharuan."
      ]
    },
    {
      id: "keputusan",
      judul: "10 keputusan manajemen operasional",
      inti: "Menurut Jay Heizer dan Barry Render (2011).",
      poin: [
        "1) Perancangan barang dan jasa.",
        "2) Pengelolaan kualitas.",
        "3) Perancangan proses dan kapasitas.",
        "4) Strategi lokasi.",
        "5) Strategi tata letak.",
        "6) SDM dan rancangan pekerjaan.",
        "7) Manajemen rantai pasokan (apa yang dibuat, apa yang dibeli).",
        "8) Persediaan, perencanaan kebutuhan bahan, dan JIT.",
        "9) Penjadwalan jangka menengah dan pendek.",
        "10) Perawatan (maintenance)."
      ]
    },
    {
      id: "persediaan",
      judul: "Manajemen persediaan: JIT dan MRP",
      inti: "JIT membeli persediaan hanya saat dibutuhkan. MRP merencanakan agar bahan selalu tersedia tepat waktu.",
      poin: [
        "**JIT (Just in Time):** memenuhi kebutuhan pelanggan tepat waktu dan tepat jumlah; beli persediaan hanya saat dibutuhkan. Tujuannya menghindari overproduction, persediaan berlebih, dan waktu tunggu.",
        "**Kelebihan JIT:** persediaan rendah sehingga biaya gudang, sewa, dan asuransi hemat; produk rusak lebih sedikit; tidak menumpuk barang yang tidak laku.",
        "**Kekurangan JIT:** nol toleransi kesalahan; sangat bergantung pada pemasok.",
        "**MRP (Material Requirement Planning):** metode perencanaan dan pengendalian persediaan agar bahan baku selalu tersedia pada jumlah, waktu, dan tempat yang tepat.",
        "**Tujuan MRP:** memperbaiki layanan pelanggan, meminimalkan investasi persediaan, memaksimalkan efisiensi operasi."
      ]
    },
    {
      id: "eoq",
      judul: "EOQ dan ROP",
      inti: "EOQ menghitung jumlah pesan paling ekonomis. ROP menentukan kapan harus pesan lagi.",
      poin: [
        "**EOQ:** jumlah pemesanan yang menyeimbangkan biaya pemesanan dan biaya penyimpanan, supaya persediaan tidak menumpuk.",
        "**Rumus EOQ:** √(2 × D × S / H), dengan D = kebutuhan per tahun, S = biaya sekali pesan, H = biaya simpan per unit per tahun.",
        "**Biaya pemesanan:** persiapan, pengiriman, penerimaan barang, penyelesaian pembayaran.",
        "**Biaya penyimpanan:** asuransi, pajak, bunga, sewa gudang, listrik, kerusakan.",
        "**Syarat EOQ:** kebutuhan stabil, bahan tersedia di pasar, harga konstan, bahan tidak terkait barang lain.",
        "**Manfaat:** tahu berapa banyak disimpan, berapa banyak dipesan, dan seberapa sering pesan ulang.",
        "**ROP (Reorder point):** titik ketika barang harus dipesan lagi sebelum habis. ROP = safety stock + (lead time × pemakaian rata-rata).",
        "**Lead time:** waktu tunggu dari pesan sampai barang datang. **Safety stock:** persediaan minimal pengaman."
      ]
    },
    {
      id: "rantai",
      judul: "Value chain dan supply chain",
      inti: "Value chain: kegiatan internal yang menciptakan nilai. Supply chain: jaringan perusahaan dari pemasok sampai konsumen akhir.",
      poin: [
        "**Value chain (rantai nilai):** rangkaian kegiatan perusahaan untuk menghasilkan produk atau jasa dan menciptakan nilai bagi pelanggan.",
        "**Kegiatan primer:** logistik ke dalam, operasi, logistik ke luar, pemasaran dan penjualan, layanan.",
        "**Kegiatan pendukung:** pengadaan, MSDM, pengembangan teknologi, infrastruktur perusahaan.",
        "**Supply chain (rantai pasokan):** jaringan terkoordinasi perusahaan yang bersama-sama menciptakan dan mengantar produk ke konsumen akhir.",
        "**Tiga aliran:** barang (fisik), informasi, dan keuangan (kredit, jadwal bayar).",
        "**Mata rantai:** supplier, manufaktur, distributor, retail, konsumen.",
        "**Bedanya:** value chain melihat ke dalam satu perusahaan; supply chain melihat hubungan antar perusahaan dari hulu ke hilir."
      ]
    },
    {
      id: "lokasi",
      judul: "Perencanaan lokasi",
      inti: "Lokasi yang strategis menekan biaya produksi dan memperluas pasar.",
      poin: [
        "**Inti:** memperbesar keuntungan dengan menekan biaya (transportasi, produksi, distribusi, pajak, upah, sewa) dan meraih pasar lebih luas.",
        "**Faktor primer:** dekat bahan baku, dekat pasar, fasilitas transportasi, tenaga kerja, pembangkit tenaga.",
        "**Faktor sekunder:** rencana masa depan pabrik, kemungkinan perluasan perusahaan dan kota, fasilitas servis mesin, perumahan, biaya tanah, peraturan daerah, sikap masyarakat, iklim, keadaan tanah dan lingkungan.",
        "Prioritaskan faktor primer dulu."
      ]
    },
    {
      id: "layout",
      judul: "Tata letak (layout)",
      inti: "Susunan fasilitas dan mesin yang paling optimal agar produksi lancar dan efisien.",
      poin: [
        "**Layout proses/fungsional:** mesin dengan fungsi sama dikelompokkan. Cocok untuk produksi pesanan yang beragam.",
        "**Layout produk/garis:** mesin disusun sesuai urutan proses produksi satu produk. Cocok untuk volume tinggi dan variasi rendah (lini fabrikasi dan lini perakitan).",
        "**Layout kelompok:** mesin dikelompokkan untuk memproses komponen yang sama.",
        "**Layout posisi tetap:** produk diam di tempat, mesin dan pekerja yang mendatangi (misalnya kapal atau gedung).",
        "**Layout bentuk U:** pintu masuk bahan dan keluar produk jadi di posisi yang sama.",
        "**Manfaat:** produksi naik, waktu tunggu berkurang, hemat ruang, fasilitas lebih efisien."
      ]
    },
    {
      id: "kualitas",
      judul: "Kualitas dan 7 alat pengendalian",
      inti: "Kualitas produk adalah kemampuan produk menjalankan fungsinya (Kotler dan Armstrong).",
      poin: [
        "**7 alat pengendali kualitas:** check sheet, diagram pareto, diagram sebab akibat (fishbone), histogram, control chart, scatter diagram, stratifikasi.",
        "**Cara mengurangi cacat:** periksa bahan baku dan mesin sebelum produksi, inspeksi dengan sampel acak saat produksi, uji produk setelah produksi.",
        "**Manajemen perawatan:** menjaga fasilitas tetap standar, secara preventif dan korektif, agar usia aset panjang dan operasional aman."
      ]
    },
    {
      id: "tqm",
      judul: "TQM (Total Quality Management)",
      inti: "Perbaikan mutu berkesinambungan yang melibatkan semua anggota dan berfokus pada kepuasan pelanggan.",
      poin: [
        "**Definisi:** pendekatan manajemen untuk sukses jangka panjang lewat kepuasan pelanggan, dengan perbaikan kualitas terus-menerus oleh seluruh anggota organisasi.",
        "**Total** = keseluruhan (proses, produk, layanan, organisasi). **Quality** = tingkat keunggulan. **Management** = cara mengendalikan dan mengarahkan.",
        "Logikanya: kualitas naik, konsumen senang, perusahaan sukses.",
        "**10 unsur TQM:** fokus pelanggan, obsesi kualitas, pendekatan ilmiah, komitmen jangka panjang, kerja sama tim, perbaikan berkesinambungan, pendidikan dan pelatihan, kebebasan terkendali, kesatuan tujuan, keterlibatan dan pemberdayaan karyawan."
      ],
      plus: [
        "**Contoh perusahaan:** Toyota dengan Toyota Production System dan budaya kaizen (perbaikan kecil terus-menerus oleh semua karyawan) sering dipakai sebagai contoh penerapan TQM."
      ]
    },
    {
      id: "sixsigma",
      judul: "Six Sigma dan bedanya dengan TQM",
      inti: "Six Sigma menghilangkan cacat dengan data dan statistik lewat DMAIC.",
      poin: [
        "**Six Sigma:** alat manajemen yang fokus pada pengendalian kualitas untuk menghilangkan cacat, memangkas waktu, dan mengurangi biaya.",
        "**DMAIC:** Define (tentukan masalah dan tim), Measure (kumpulkan data), Analyze (cari akar masalah), Improve (cari solusi), Control (pantau dan buat control plan).",
        "**Keunggulan:** bisa di semua bidang, fokus pada produk, proses, dan orang, berbasis data statistik.",
        "**Beda dengan TQM:** TQM mempertahankan standar kualitas lewat perbaikan kebijakan dan prosedur; Six Sigma membuat perubahan yang diperlukan untuk meminimalkan cacat.",
        "TQM tidak butuh pelatihan ekstensif; Six Sigma melibatkan orang yang terlatih khusus.",
        "Six Sigma berbasis umpan balik pelanggan, lebih akurat, dan berorientasi hasil.",
        "**Persamaan:** keduanya alat untuk meningkatkan kualitas produk atau layanan."
      ]
    },
    {
      id: "bep",
      judul: "BEP dan masalah penugasan",
      inti: "BEP adalah titik impas: pendapatan sama dengan biaya.",
      poin: [
        "**BEP:** titik di mana tidak untung dan tidak rugi; dipakai untuk tahu jumlah penjualan minimum.",
        "**BEP unit** = biaya tetap / (harga − biaya variabel per unit).",
        "**BEP rupiah** = biaya tetap / (1 − biaya variabel / penjualan).",
        "**Biaya tetap:** tidak berubah oleh volume (gaji, sewa, bunga). **Biaya variabel:** berubah sesuai output (bahan baku, lembur, pengiriman).",
        "**Fungsi BEP:** menjaga penjualan tidak di bawah titik impas, alat perencanaan laba, dasar menentukan harga.",
        "**Assignment problem:** menentukan siapa mengerjakan tugas apa agar paling efisien; tiap pekerja satu tugas; tujuannya maksimasi keuntungan atau minimasi biaya."
      ]
    }
  ],
  kartu: [
    ["Definisi manajemen operasional", "Mengelola faktor produksi untuk mengubah input jadi barang atau jasa secara efektif dan efisien."],
    ["Sistem produksi", "Input, proses transformasi, output."],
    ["JIT", "Membeli dan memproduksi hanya saat dibutuhkan, tepat waktu dan tepat jumlah."],
    ["Kekurangan JIT", "Nol toleransi kesalahan dan sangat bergantung pada pemasok."],
    ["MRP", "Perencanaan persediaan agar bahan tersedia pada jumlah, waktu, dan tempat yang tepat."],
    ["Rumus EOQ", "√(2DS / H)."],
    ["Rumus ROP", "Safety stock + (lead time × pemakaian rata-rata)."],
    ["Syarat EOQ", "Kebutuhan stabil, bahan tersedia, harga konstan, tidak terkait barang lain."],
    ["Kegiatan primer value chain", "Logistik masuk, operasi, logistik keluar, pemasaran dan penjualan, layanan."],
    ["Kegiatan pendukung value chain", "Pengadaan, MSDM, pengembangan teknologi, infrastruktur."],
    ["3 aliran supply chain", "Barang, informasi, keuangan."],
    ["Layout produk", "Mesin disusun sesuai urutan proses; volume tinggi, variasi rendah."],
    ["Layout proses", "Mesin sejenis dikelompokkan; cocok untuk pesanan beragam."],
    ["DMAIC", "Define, Measure, Analyze, Improve, Control."],
    ["TQM vs Six Sigma", "TQM: pertahankan standar lewat kebijakan dan prosedur. Six Sigma: hilangkan cacat berbasis data dengan orang terlatih."],
    ["7 alat pengendali kualitas", "Check sheet, pareto, fishbone, histogram, control chart, scatter, stratifikasi."],
    ["BEP unit", "Biaya tetap / (harga − biaya variabel per unit)."],
    ["Faktor primer lokasi", "Dekat bahan baku, dekat pasar, transportasi, tenaga kerja, pembangkit tenaga."]
  ],
  kuis: [
    { t: "Sistem yang membeli persediaan hanya saat dibutuhkan disebut…", o: ["Just in Time", "MRP", "EOQ", "Safety stock"], j: 0, p: "JIT menghindari persediaan berlebih dengan membeli tepat saat dibutuhkan." },
    { t: "Kelemahan utama JIT adalah…", o: ["Sangat bergantung pada pemasok", "Biaya gudang sangat tinggi", "Persediaan menumpuk", "Produk rusak meningkat"], j: 0, p: "JIT minim persediaan, jadi gangguan pemasok langsung menghentikan produksi." },
    { t: "Kebutuhan 1.000 unit per tahun, biaya pesan Rp50.000, biaya simpan Rp1.000 per unit per tahun. EOQ-nya…", o: ["316 unit", "100 unit", "1.000 unit", "50 unit"], j: 0, p: "√(2 × 1.000 × 50.000 / 1.000) = √100.000 ≈ 316 unit." },
    { t: "Pemakaian 20 unit per hari, lead time 5 hari, safety stock 30 unit. ROP-nya…", o: ["130 unit", "100 unit", "150 unit", "55 unit"], j: 0, p: "ROP = 30 + (5 × 20) = 130 unit." },
    { t: "Yang termasuk kegiatan pendukung dalam value chain adalah…", o: ["Pengembangan teknologi", "Logistik ke dalam", "Operasi", "Layanan purna jual"], j: 0, p: "Pendukung: pengadaan, MSDM, teknologi, infrastruktur. Tiga lainnya kegiatan primer." },
    { t: "Layout yang mengelompokkan mesin dengan fungsi sama cocok untuk…", o: ["Produksi pesanan yang beragam", "Produksi massal satu produk", "Pembangunan kapal", "Lini perakitan mobil"], j: 0, p: "Itu layout proses/fungsional, pas untuk job order yang bervariasi." },
    { t: "Urutan tahapan Six Sigma yang benar adalah…", o: ["Define, Measure, Analyze, Improve, Control", "Plan, Do, Check, Act", "Measure, Define, Improve, Analyze, Control", "Define, Analyze, Measure, Control, Improve"], j: 0, p: "DMAIC. PDCA adalah siklus lain (Deming)." },
    { t: "Alat kualitas untuk mencari akar penyebab masalah adalah…", o: ["Diagram sebab akibat (fishbone)", "Histogram", "Check sheet", "Control chart"], j: 0, p: "Cause and effect diagram menunjukkan hubungan sebab dan akibat." },
    { t: "Biaya tetap Rp10 juta, harga Rp50.000, biaya variabel Rp30.000 per unit. BEP unitnya…", o: ["500 unit", "200 unit", "333 unit", "1.000 unit"], j: 0, p: "10.000.000 / (50.000 − 30.000) = 500 unit." },
    { t: "Yang membedakan Six Sigma dari TQM adalah…", o: ["Six Sigma melibatkan individu terlatih khusus dan berbasis data", "Six Sigma tidak peduli pelanggan", "TQM selalu memakai DMAIC", "TQM hanya untuk jasa"], j: 0, p: "TQM tidak butuh pelatihan ekstensif; Six Sigma memakai orang terlatih dan statistik." },
    { t: "Keputusan apa yang dibuat dan apa yang dibeli termasuk keputusan…", o: ["Manajemen rantai pasokan", "Strategi lokasi", "Penjadwalan", "Perawatan"], j: 0, p: "Salah satu dari 10 keputusan MO (Heizer dan Render)." },
    { t: "Faktor berikut termasuk faktor primer pemilihan lokasi, KECUALI…", o: ["Iklim", "Dekat bahan baku", "Dekat pasar", "Ketersediaan tenaga kerja"], j: 0, p: "Iklim termasuk faktor sekunder." }
  ],
  sidang: [
    { t: "Apa yang anda ketahui tentang manajemen operasional?", poin: ["Mengelola faktor produksi jadi barang atau jasa", "Input, proses, output", "Tepat waktu, tepat jumlah, tepat mutu, biaya efisien"] },
    { t: "Jelaskan tentang manajemen persediaan!", poin: ["JIT: beli saat dibutuhkan, plus dan minus", "MRP: bahan tersedia tepat waktu", "EOQ dan ROP, sebut rumusnya"] },
    { t: "Jelaskan value chain dan supply chain, apa bedanya?", poin: ["Value chain: kegiatan primer dan pendukung di dalam perusahaan", "Supply chain: jaringan dari supplier sampai konsumen", "Tiga aliran: barang, informasi, keuangan"] },
    { t: "Faktor apa saja yang dipertimbangkan dalam location planning?", poin: ["Faktor primer: bahan baku, pasar, transportasi, tenaga kerja, energi", "Faktor sekunder: perluasan, peraturan daerah, masyarakat, iklim", "Tujuannya menekan biaya dan memperluas pasar"] },
    { t: "Sebutkan jenis-jenis layout dan kapan dipakai!", poin: ["Proses: pesanan beragam", "Produk/garis: volume tinggi, variasi rendah", "Kelompok, posisi tetap, bentuk U"] },
    { t: "Jelaskan mengenai TQM beserta contoh perusahaannya!", poin: ["Perbaikan mutu berkesinambungan oleh semua anggota", "Fokus kepuasan pelanggan", "Sebut beberapa unsur TQM", "Contoh: Toyota dengan kaizen"] },
    { t: "Apa perbedaan TQM dengan Six Sigma?", poin: ["TQM: pertahankan standar lewat kebijakan dan prosedur", "Six Sigma: hilangkan cacat berbasis data, DMAIC", "Six Sigma butuh orang terlatih khusus", "Persamaan: sama-sama meningkatkan kualitas"] },
    { t: "Apa peran seorang manajer operasional?", poin: ["Rencanakan bahan baku dan layout", "Pelihara peralatan", "Susun jadwal kerja efisien", "Tanggung jawab atas kualitas dan kuantitas produksi"] },
    { t: "Jelaskan BEP dan gunanya!", poin: ["Titik impas: pendapatan = biaya", "Rumus BEP unit dan rupiah", "Untuk tahu penjualan minimum dan menentukan harga"] }
  ]
});
