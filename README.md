# Dashboard IEU CEPA

Dashboard interaktif tentang tarif, Rules of Origin, dan perdagangan dalam **Indonesia–EU Comprehensive Economic Partnership Agreement (IEU CEPA)**. Dua bahasa (ID/EN), tema gelap/terang, dan cukup satu file HTML yang bisa dibuka tanpa internet.

**Buka dashboard:** [`IEU_CEPA_Dashboard.html`](IEU_CEPA_Dashboard.html). Kalau GitHub Pages aktif, `index.html` langsung mengarahkan ke dashboard.

## Isi

- **Ringkasan Eksekutif**: gambaran dua arah, yaitu perdagangan, akses pasar, perbandingan komitmen tarif, dan produk terbesar.
- **Akses ke EU**: tarif EU (Appendix 2-A-1) atas barang asal Indonesia, dengan nilai ekspor Indonesia ke EU.
- **Akses ke ID**: tarif Indonesia (Appendix 2-A-2) atas barang asal EU, dengan nilai impor Indonesia dari EU.
- **Generate PPT**: membuat file PowerPoint per topik, langsung di browser.

Masing-masing sisi berisi ringkasan, pencarian produk, simulasi tahun, komoditas unggulan, Rules of Origin, navigator teks, dan catatan metodologi.

## Sumber data

| Data | Sumber |
|---|---|
| Jadwal tarif EU | IEU CEPA, Chapter 2, Appendix 2-A-1 (CN 2023) → `sumber/EU_Tariff_Schedule_Chapter_2_Appendix_2-A-1.xlsx` |
| Jadwal tarif Indonesia | IEU CEPA, Chapter 2, Appendix 2-A-2 (BTKI 2022), diekstrak dari teks PDF → `sumber/ID_Tariff_Schedule_Chapter_2_Appendix_2-A-2.xlsx` |
| Modalitas staging & TRQ | IEU CEPA, Chapter 2, Annex 2-A |
| Rules of Origin | IEU CEPA, Chapter 3, Annex 3-B → `sumber/Annex 3-B - Product-Specific Rules of Origin (EU-Indonesia CEPA).xlsx` |
| Perdagangan | Eurostat Comext, dataset DS-045409 (EU27–Indonesia, CN8, EUR) |
| Teks perjanjian | [European Commission, DG Trade: EU-Indonesia agreements, Text of the agreements](https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/indonesia/eu-indonesia-agreements/text-agreements_en) |

Teks perjanjian yang dipakai adalah versi yang dipublikasikan Komisi Eropa untuk informasi, sebelum *legal scrubbing* dan penandatanganan. Estimasi bea dibandingkan dengan tarif MFN, dengan asumsi utilisasi 100% dan ROO terpenuhi. Dashboard ini alat bantu analisis, bukan teks hukum. Metode dan batasannya ada di tab *Catatan Metodologi*.

## Membangun ulang

Butuh [Node.js](https://nodejs.org) 18 ke atas. Excel tidak diperlukan.

```powershell
powershell -ExecutionPolicy Bypass -File _build\update_dashboard.ps1            # pakai data Eurostat tersimpan
powershell -ExecutionPolicy Bypass -File _build\update_dashboard.ps1 -Eurostat  # unduh ulang data Eurostat dulu
```

Hasilnya `IEU_CEPA_Dashboard.html`. Build membaca Excel dari `sumber/`. Kalau folder ini berada di dalam folder kerja `FULL TEXT IEU CEPA`, Excel terbaru dari folder itu otomatis disalin ke `sumber/` dulu.

- `sumber/`: 3 Excel sumber (tarif EU, tarif Indonesia, PSR).
- `_build/`: skrip build, template, data Eurostat (`data/`), daftar dokumen (`data/docs.json`), dan skrip ekstraksi Appendix 2-A-2 (`id/`).
- `_build/vendor/`: [PptxGenJS](https://github.com/gitbrent/PptxGenJS) 3.12.0 (lisensi MIT), disematkan ke HTML untuk fitur Generate PPT.

---

Produksi oleh / Production by **Wahyu Panji Sugiantoro**
