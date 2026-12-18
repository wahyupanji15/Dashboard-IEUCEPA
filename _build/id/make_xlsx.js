// node make_xlsx.js <clean.json> <out.xlsx>
const fs = require('fs'), path = require('path'), { writeXlsx } = require(path.join(__dirname, '..', 'xlsxwrite.js'));
const J = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), R = J.rows;
const fmt = c => c.replace(/^(\d{4})(\d{2})(\d{2})$/, '$1.$2.$3');
const cnt = {}; R.forEach(r => cnt[r.stg] = (cnt[r.stg] || 0) + 1);
const MOD = [
  ['A', 'Bebas bea saat perjanjian berlaku.', "Annex 2-A Sec. A para 1(a): duty free upon the entry into force of the Agreement."],
  ['B3', 'Dihapus dalam 4 tahap tahunan yang sama; 0% pada 1 Januari Tahun 3.', "Para 1(b): eliminated in four equal annual stages ... duty-free on 1 January of Year 3."],
  ['B5', 'Dihapus dalam 6 tahap tahunan yang sama; 0% pada 1 Januari Tahun 5.', "Para 1(d): eliminated in six equal annual stages ... duty-free on 1 January of Year 5."],
  ['B5_a', 'Ditulis "B5_a" di jadwal; kemungkinan sama dengan "B5 50" di Annex 2-A: dipotong 50% saat berlaku sampai Tahun 4, 0% pada 1 Januari Tahun 5. Perlu konfirmasi.', "Para 1(e) (\"B5 50\"): reduced by 50 % at the entry into force ... until Year 4, ... duty-free on 1 January of Year 5."],
  ['B7', 'Dihapus dalam 8 tahap tahunan yang sama; 0% pada 1 Januari Tahun 7.', "Para 1(f): eliminated in eight equal annual stages ... duty-free on 1 January of Year 7."],
  ['C', 'Dihapus dalam 11 tahap tahunan yang sama; 0% pada 1 Januari Tahun 10.', "Para 1(g): eliminated in eleven equal annual stages ... duty-free on 1 January of Year 10."],
  ['D', 'Dihapus dalam 16 tahap tahunan yang sama; 0% pada 1 Januari Tahun 15.', "Para 1(i): eliminated in sixteen equal annual stages ... duty-free on 1 January of Year 15."],
  ['MOP 50', 'Tetap tarif dasar saat berlaku, lalu dipotong 50% dari tarif dasar mulai 1 Januari Tahun [kosong di draf]. Tidak menjadi 0%.', "Para 1(j): shall remain as the Base Rate ... and ... reduced by 50 % from the Base Rate on 1 January of Year [tidak disebut]."],
  ['X', 'Dikecualikan dari komitmen penghapusan tarif (tetap MFN).', "Para 1(k): excluded from tariff elimination commitments."],
  ['TRQ-WI', 'Kuota tarif anggur (HS 2204): bea dalam kuota 5,0%, volume 1.985 ton/tahun sejak berlaku; di luar kuota tarif dasar.', 'Annex 2-A Sec. C para 29.'],
  ['TRQ-SP', 'Kuota tarif minuman beralkohol/spirits (HS 2208): bea dalam kuota 5,0%, volume 400 ton/tahun; di luar kuota tarif dasar.', 'Annex 2-A Sec. C para 30.'],
];
const sh1 = [['No', 'HS Code (BTKI 2022)', 'Kode 8 digit', 'Description', 'Base rate', 'Base rate (%)', 'Staging category', 'Tanda (*)', 'Halaman PDF'],
  ...R.map((r, i) => [i + 1, fmt(r.code), r.code, r.desc, r.base, r.num, r.stg, r.note, r.page])];
const sh2 = [['Kategori', 'Jumlah pos', 'Penjelasan (ringkas, Bahasa Indonesia)', 'Rujukan teks Annex 2-A'], ...MOD.map(m => [m[0], cnt[m[0]] || 0, m[1], m[2]]),
  [], ['(*)', R.filter(r => r.note === '*').length, 'Pos bertanda bintang: paragraf 8 dan 9 Annex 2-A (izin impor wajib diputus dalam 30 hari dan tidak boleh membatasi jumlah) TIDAK berlaku. Kolom jadwal menyebut "paragraph 11", tetapi di teks Annex 2-A ketentuannya ada di paragraf 10.', 'Annex 2-A Sec. A para 10.']];
const sh3 = [['Catatan ekstraksi'], ['Sumber: IEU CEPA, Chapter 2, Appendix 2-A-2 "Tariff Schedule of Indonesia" (PDF, 474 halaman), file "Chapter 2 - Appendix 2-A-2 - tariff schedule of INDONESIA.pdf". Teks yang diterbitkan Komisi Eropa setelah pengumuman tingkat menteri 23 September 2025; dapat berubah setelah legal scrubbing.'],
  ['Metode: teks PDF dibaca per posisi (pdf.js), baris uraian yang terbelah digabung kembali per pos. Tidak ada OCR; PDF-nya berbasis teks.'],
  [`Hasil: ${R.length} pos tarif BTKI 2022 (8 digit), 97 bab, tanpa kode ganda. Tarif dasar = MFN 1 Januari 2023.`],
  [`Pemeriksaan internal: ${R.length} pos, tanpa kode ganda, kode berurutan naik, 97 bab tercakup, setiap pos punya uraian, tarif dasar, dan kategori staging. Satu-satunya acuan adalah teks PDF Appendix 2-A-2.`],
  ['Perbaikan otomatis: TRQ yang terbelah ke dua kolom digabung (36 pos), "MOP" + "50" digabung (7 pos), dan tarif spesifik Rp yang terpotong di kolom uraian dipindah ke kolom tarif dasar (30 pos).'],
  ['Hal yang perlu dicek manual: (1) kategori "B5_a" vs "B5 50"; (2) tahun pengurangan 50% untuk "MOP 50" tidak tercantum di draf Annex 2-A; (3) rujukan "paragraph 11" vs paragraf 10 untuk tanda (*); (4) uraian panjang sebaiknya dicek sampel terhadap PDF.'],
  ['Dibuat untuk dashboard IEU CEPA. Production by Wahyu Panji Sugiantoro.']];
writeXlsx(process.argv[3], [
  { name: 'Tariff Schedule ID', rows: sh1, widths: [7, 14, 11, 70, 14, 11, 12, 9, 9], freeze: 1, filter: 1 },
  { name: 'Modality', rows: sh2, widths: [11, 10, 70, 70], freeze: 1 },
  { name: 'Catatan ekstraksi', rows: sh3, widths: [140] },
]);
console.log('written', process.argv[3]);
