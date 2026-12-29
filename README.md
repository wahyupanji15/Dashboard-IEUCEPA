# Dashboard IEU CEPA

Dashboard interaktif tentang tarif, Rules of Origin, dan perdagangan dalam **Indonesia–EU Comprehensive Economic Partnership Agreement (IEU CEPA)**. Dua bahasa (ID/EN), tema gelap/terang, dan cukup satu file HTML yang bisa dibuka tanpa internet.

**Buka dashboard:** [`IEU_CEPA_Dashboard.html`](IEU_CEPA_Dashboard.html). Kalau GitHub Pages aktif, `index.html` langsung mengarahkan ke dashboard.

## Isi

- **Ringkasan Eksekutif**: gambaran dua arah, yaitu perdagangan, akses pasar, perbandingan komitmen tarif, dan produk terbesar.
- **Akses ke EU**: tarif EU (Appendix 2-A-1) atas barang asal Indonesia, dengan nilai ekspor Indonesia ke EU. Termasuk tab **Proyeksi Ekspor**: ekspor dengan dan tanpa CEPA dalam tiga skenario elastisitas, serta tab **Hambatan Non-Tarif**: nilai ekspor yang kena EUDR, CBAM, bea antidumping/antisubsidi, dan kuota baja, ditambah panduan mengklaim tarif 0%.
- **Akses ke ID**: tarif Indonesia (Appendix 2-A-2) atas barang asal EU, dengan nilai impor Indonesia dari EU.
- **Generate PPT**: membuat file PowerPoint per topik, langsung di browser.

Masing-masing sisi berisi ringkasan, pencarian produk, simulasi tahun, komoditas unggulan, Rules of Origin, navigator teks, dan catatan metodologi.

## Sumber data

| Data | Sumber |
|---|---|
| Jadwal tarif EU | [IEU CEPA, Appendix 2-A-1, OJ L, 2026/2586](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ:L_202602586#page=252) (CN 2023) → `sumber/EU_Tariff_Schedule_Chapter_2_Appendix_2-A-1.xlsx` + `_build/official_oj.js` |
| Jadwal tarif Indonesia | [IEU CEPA, Appendix 2-A-2, OJ L, 2026/2586](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ:L_202602586#page=1489) (BTKI 2022) → `sumber/ID_Tariff_Schedule_Chapter_2_Appendix_2-A-2.xlsx` + `_build/official_oj.js` |
| Modalitas staging & TRQ | [IEU CEPA, Annex 2-A, OJ L, 2026/2586](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ:L_202602586#page=245) → `_build/official_oj.js` |
| Rules of Origin | [IEU CEPA, Annex 3-B, OJ L, 2026/2586](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ:L_202602586#page=2384) → `sumber/Annex 3-B - Product-Specific Rules of Origin (EU-Indonesia CEPA).xlsx` + `_build/official_oj.js` |
| Perdagangan | Eurostat Comext, dataset DS-045409 (EU27–Indonesia, CN8, EUR) |
| Tarif GSP | Regulation (EU) No 978/2012, Art. 7 dan Annex V → `_build/data/gsp_annexV.json`; pemanfaatan dari GSP Hub (2024) |
| Elastisitas | [CEPII ProTEE 0.1](https://www.cepii.fr/CEPII/en/bdd_modele/bdd_modele_item.asp?id=35), Fontagné, Guimbard & Orefice (2022), lisensi Etalab 2.0 → `_build/data/ProTEE_0_1.csv`; juga Boehm dkk. (2023) dan Head & Mayer (2014) |
| Metode proyeksi | [Laird & Yeats (1986)](https://wits.worldbank.org/data/public/SMARTMethodology.pdf), dasar model SMART |
| Hambatan non-tarif | EUR-Lex, dicek 29 Desember 2026: Reg. (EU) 2023/1115 (EUDR), 2023/956 (CBAM), 2026/1384 dan 2026/2819 (kuota baja), serta regulasi antidumping/antisubsidi per produk → `_build/ntb_data.js` dan `_build/data/ntb.json` |
| Klaim tarif | [IEU CEPA, Bab 3 dan Annex 3-C, OJ L, 2026/2586](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ:L_202602586#page=14) |
| Teks perjanjian | EUR-Lex: [IEU CEPA, OJ L, 2026/2586, 23.12.2026](http://data.europa.eu/eli/agree_internation/2026/2586/oj) dan [Investment Protection Agreement, OJ L, 2026/2588, 23.12.2026](http://data.europa.eu/eli/agree_internation/2026/2588/oj) |

Tarif, modalitas, dan ROO mengikuti teks yang ditandatangani pada 21 November 2026 dan terbit di Official Journal (OJ L, 2026/2586), yang diterapkan sementara mulai 1 Januari 2027. Excel di `sumber/` disalin dari teks 2025; semua selisihnya terhadap teks OJ dibetulkan saat build oleh `_build/official_oj.js` (dicek 29 Desember 2026). Estimasi bea dibandingkan dengan tarif MFN, dengan asumsi utilisasi 100% dan ROO terpenuhi. Dashboard ini alat bantu analisis, bukan teks hukum. Metode dan batasannya ada di tab *Catatan Metodologi*.

## Membangun ulang

Butuh [Node.js](https://nodejs.org) 18 ke atas. Excel tidak diperlukan.

```powershell
powershell -ExecutionPolicy Bypass -File _build\update_dashboard.ps1            # pakai data Eurostat tersimpan
powershell -ExecutionPolicy Bypass -File _build\update_dashboard.ps1 -Eurostat  # unduh ulang data Eurostat dulu
```

Hasilnya `IEU_CEPA_Dashboard.html`. Build membaca Excel dari `sumber/`. Kalau folder ini berada di dalam folder kerja `FULL TEXT IEU CEPA`, Excel terbaru dari folder itu otomatis disalin ke `sumber/` dulu.

- `sumber/`: 3 Excel sumber (tarif EU, tarif Indonesia, PSR).
- `_build/`: skrip build, template, data Eurostat (`data/`), dan skrip ekstraksi Appendix 2-A-2 (`id/`).
- `_build/official_oj.js`: koreksi data Excel ke teks resmi OJ, bunyi modalitas, dan daftar isi dengan nomor halaman PDF.
- `_build/art.js`: bendera, ilustrasi, dan ikon komoditas (SVG yang ditanam di file, tanpa gambar dari luar).
- `_build/proj.js` dan `_build/gsp/`: tarif GSP dan elastisitas per pos CN untuk tab Proyeksi Ekspor.
- `_build/ntb_data.js` dan `_build/ntb.js`: daftar kode hambatan non-tarif dan pencocokannya ke CN 2023. Daftar ini **tidak** diperbarui otomatis; ubah `ntb_data.js`, jalankan `node ntb_data.js`, lalu build ulang.
- `_build/vendor/`: [PptxGenJS](https://github.com/gitbrent/PptxGenJS) 3.12.0 (lisensi MIT), disematkan ke HTML untuk fitur Generate PPT.

---

Produksi oleh / Production by **Wahyu Panji Sugiantoro**
