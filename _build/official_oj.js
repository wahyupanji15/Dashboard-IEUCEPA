// Penyesuaian data ke teks resmi IEU CEPA: OJ L, 2026/2586, 23.12.2026 (CELEX 22026A02586).
// Excel di ../sumber disalin dari teks 2025 (sebelum legal scrubbing). File ini memuat SEMUA selisihnya terhadap teks OJ,
// diterapkan oleh build.js setelah Excel dibaca, jadi Excel tidak perlu diubah dan update_dashboard.ps1 tidak menimpanya.
// Kalau Excel nanti sudah dibetulkan, koreksi yang tidak cocok lagi dilewati dan dilaporkan di log build.
const ELI = 'http://data.europa.eu/eli/agree_internation/2026/2586/oj';
const PDF = 'https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ:L_202602586';

/* ---------- Appendix 2-A-1 (EU) ---------- */
const EU_ADD = [['01012100', 'Pure-bred breeding horses', '0', 'A']];   // tidak ada di Excel
const WATCH = '4.5 MIN 0.3 EUR/p/st MAX 0.8 EUR/p/st', TOB = '11.2 MIN 22 EUR MAX 56 EUR/100 kg';
const EU_BASE = {   // bunyi bea yang terpotong di Excel
  '07115100': '9.6 + 191 EUR/100 kg net eda',
  '17049030': '9.1 + 45.1 EUR/100 kg MAX 18.9 + 16.5 EUR/100 kg',
  '21050010': '(8.6 + 20.2 EUR/100 kg) MAX (19.4 + 9.4 EUR/100 kg)',
  '21050091': '(8 + 38.5 EUR/100 kg) MAX (18.1 + 7 EUR/100 kg)',
  '21050099': '(7.9 + 54 EUR/100 kg) MAX (17.8 + 6.9 EUR/100 kg)',
  '24011095': '10 MIN 22 EUR MAX 56 EUR/100 kg',
};
['24011035', '24011060', '24011070', '24011085', '24012035', '24012060', '24012070', '24012085', '24012095', '24013000'].forEach(c => EU_BASE[c] = TOB);
['91011100', '91011900', '91012100', '91012900', '91019100', '91019900', '91021100', '91021200', '91021900', '91022100', '91022900', '91029100', '91029900'].forEach(c => EU_BASE[c] = WATCH);
Object.assign(EU_BASE, { '04022911': '1.31 EUR/kg + 22 EUR/100 kg', '08101000': '12.8 MIN 2.4 EUR/100 kg/net', '20096971': '22.4 + 131 EUR/hl + 20.6 EUR/100 kg' });

/* ---------- Appendix 2-A-2 (Indonesia) ---------- */
const ID_STG = { '02022000': 'B5 50' };                              // Excel: "B5_a"
const ID_UNIT = b => b.replace(/\/lit$/, '/liter').replace(/\/m$/, '/minute');   // satuan terpotong di Excel

/* ---------- Annex 2-A: modalitas ---------- */
const P = "a Party's Schedule", UN = 'Appendix 2-A-1 (Tariff Schedule of the Union)', IDN = 'Appendix 2-A-2 (Tariff Schedule of Indonesia)';
const elim = (c, w, y) => `Customs duties on originating goods provided for in the items in staging category ‘${c}’ in ${P} shall be eliminated in ${w} equal annual stages beginning upon the entry into force of this Agreement and such goods shall be duty-free on 1 January of Year ${y}.`;
const ep = (c, w, y) => `The ad valorem component of the customs duties on originating goods provided for in the items in staging category ‘${c}’ in ${UN} shall be eliminated in ${w} equal annual stages beginning upon the entry into force of this Agreement and shall be eliminated on 1 January of Year ${y}. For greater certainty the specific duty on originating goods triggered in a situation where the import price falls below the entry price, shall be maintained.`;
const MOD_EU = {
  A: `Customs duties on originating goods provided for in the items in staging category ‘A’ in ${P} shall be duty-free upon the entry into force of the Agreement.`,
  B3: elim('B3', 'four', 3), 'B3(EP)': ep('B3(EP)', 'four', 3), B5: elim('B5', 'six', 5),
  B550: `Customs duties on originating goods provided for in the items in staging category ‘B5 50’ in ${IDN} shall be reduced by 50 % upon the entry into force of this Agreement until Year 4 and such goods shall be duty-free on 1 January of Year 5.`,
  B7: elim('B7', 'eight', 7), C: elim('C', '11', 10), 'C(EP)': ep('C(EP)', '11', 10), D: elim('D', '16', 15),
  MOP50: `Customs duties on originating goods provided for in the items in staging category ‘MOP 50’ in ${IDN} shall remain as the base rate from the date of entry into force of this Agreement and the customs duties of such goods shall be reduced by 50 % from the base rate on 1 January of Year 15.`,
  X: `Customs duties on originating goods provided for in the items in staging category ‘X’ in ${P} shall be excluded from tariff elimination commitments.`,
  'TRQ-HS': `Customs duties on originating goods provided for in the items in the staging category ‘TRQ-HS / B5’ in ${UN} containing less than 70 % of sugar shall be eliminated in six equal annual stages and such goods shall be duty-free on 1 January of Year 5; the tariff-rate quota part ‘TRQ-HS’ applies for products containing a sugar content equal to or above 70 % of net weight, pursuant to paragraph 27 of this Annex (8 000 tonnes per year, duty-free).`,
};
[['GA', 'garlic', '150', 19], ['SC', 'sweet corn', '400', 20], ['MR', 'mushrooms', '150', 21], ['MS', 'manioc starch', '2 000', 22], ['SA', 'prepared or preserved sardines', '150', 23],
  ['CT', 'prepared or preserved tuna', '800', 24], ['TL', 'tuna loins', '5 000', 25], ['SU', 'preparations of surimi', '500', 26]].forEach(([k, n, v, p]) =>
  MOD_EU['TRQ-' + k] = `Tariff rate quota, ${n}: free of customs duties within ${v} tonnes per year from the entry into force, first come, first served (Annex 2-A, paragraphs 13 and ${p}).`);
const MOD_ID = {   // [ringkasan, rujukan]
  'B5 50': ['Dipotong 50% saat berlaku sampai Tahun 4, lalu 0% pada 1 Januari Tahun 5.', 'Para 1(e): reduced by 50 % upon the entry into force ... until Year 4 ... duty-free on 1 January of Year 5.'],
  'MOP 50': ['Tetap tarif dasar saat berlaku, lalu dipotong 50% dari tarif dasar pada 1 Januari Tahun 15. Tidak menjadi 0%.', 'Para 1(j): shall remain as the base rate ... and ... reduced by 50 % from the base rate on 1 January of Year 15.'],
  'TRQ-WI': ['Kuota tarif anggur (HS 2204): bea dalam kuota 5,0%, volume 1.985 ton/tahun sejak berlaku; di luar kuota tarif dasar.', 'Annex 2-A Sec. C para 28.'],
  'TRQ-SP': ['Kuota tarif minuman beralkohol/spirits (HS 2208): bea dalam kuota 5,0%, volume 400 ton/tahun sejak berlaku; di luar kuota tarif dasar.', 'Annex 2-A Sec. C para 29.'],
};

/* ---------- Annex 3-B: ROO ---------- */
// [indeks baris Excel (0 = baris pertama setelah judul), awalan kolom HS lama, { hs, rule, join: gabung dengan baris berikutnya }]
const PSR_OPS = [
  [2, '03.01-03.08', { hs: '03.01-03.09' }],
  [52, '2104.10-', { hs: '2104.10-2106.10', join: 1 }],
  [69, '2402.10-', { hs: '2402.10-2402.90' }],
  [103, '3301.12-', { hs: '33.01' }],
  [193, '- Other', { hs: '- Others:' }],
  [205, '- Containing not more than', { join: 1 }], [215, '- Other fabrics made of synthetic', { join: 1 }],
  [224, '- Woven fabrics, of a kind', { hs: '- Woven fabrics, of a kind commonly used in papermaking or other technical uses, felted or not, whether or not impregnated or coated, tubular or endless with single or multiple warp or weft, or flat woven with multiple warp or weft of heading 5911', join: 1 }],
  [229, '- Obtained by sewing together', { join: 1 }], [246, '- Women', { join: 1 }], [256, '- Obtained by sewing together', { join: 1 }],
  [369, 'other', { hs: '- Others:' }],
  [423, '8452.30-', { hs: '8452.30-8452.90', join: 1 }],
];
function psrText(s) {
  return s.replace(/natural and\/or (of )?man-\s?made/g, 'natural or $1man-made').replace(/\[or\]/g, 'or').replace(/non-\s+originating/g, 'non-originating').replace(/man-\s+made/g, 'man-made')
    .replace(/(?:;|(?<!and))\s+- the total weight of non-originating materials of headings 17\.01/g, '; and - the total weight of non-originating materials of headings 17.01').replace(/;?\s*and;? and - the/g, '; and - the')
    .replace(/(\d)\.(\d)%/g, '$1.$2 %').replace(/(\d)%/g, '$1 %');
}

function applyPsr(rows, log) {
  const out = rows.map(r => r.slice()), drop = new Set(); let n = 0;
  for (const [i, old, op] of PSR_OPS) {
    const r = out[i], cell = String((r && r[5]) || '').trim();
    if (!cell.startsWith(old)) { log.push('PSR baris ' + i + ': "' + cell.slice(0, 40) + '" ≠ "' + old + '"'); continue; }
    if (op.join) { const q = out[i + 1]; r[5] = op.hs || (cell + ' ' + q[5]); r[6] = [r[6], q[6]].filter(Boolean).join(' '); r[7] = [r[7], q[7]].filter(Boolean).join(' '); drop.add(i + 1); }
    else if (op.hs) r[5] = op.hs;
    n++;
  }
  const res = out.filter((_, i) => !drop.has(i));
  res.forEach(r => { r[6] = psrText(String(r[6] || '')); });
  const r17 = res.find(r => String(r[5]).trim() === '17.02'); if (r17) r17[6] = r17[6].replace('do not respect that condition', 'do not meet that condition');
  return [res, n];
}
function applyEU(lines, modality, log) {
  let n = 0; const idx = new Map(lines.map((l, i) => [l[0], i]));
  for (const [c, b] of Object.entries(EU_BASE)) { const i = idx.get(c); if (i === undefined) log.push('EU ' + c + ' tidak ada'); else if (lines[i][2] !== b) { lines[i][2] = b; n++; } }
  for (const l of EU_ADD) if (!idx.has(l[0])) { let k = lines.findIndex(x => x[0] > l[0]); lines.splice(k < 0 ? lines.length : k, 0, l.slice()); n++; }
  for (const k of Object.keys(modality)) delete modality[k]; Object.assign(modality, MOD_EU);
  return n;
}
function applyID(lines, modality, log) {
  let n = 0;
  for (const l of lines) { const b = /^Rp/i.test(l[2]) ? ID_UNIT(l[2]) : l[2]; if (b !== l[2]) { l[2] = b; n++; } if (ID_STG[l[0]] && l[3] !== ID_STG[l[0]]) { l[3] = ID_STG[l[0]]; n++; } }
  delete modality.B5_a; Object.assign(modality, MOD_ID);
  return n;
}

/* ---------- Daftar isi OJ: [grup, bagian, judul EN, judul ID, halaman PDF] ---------- */
const TOC = [
  ['CEPA', 'Chapter 1', 'Initial provisions and general definitions', 'Ketentuan awal dan definisi umum', 2], ['CEPA', 'Chapter 2', 'National treatment and market access for goods', 'Perlakuan nasional dan akses pasar barang', 6],
  ['CEPA', 'Annex 2-A', 'Elimination of customs duties (staging categories, TRQs)', 'Penghapusan bea masuk (kategori penurunan, kuota tarif)', 245], ['CEPA', 'Appendix 2-A-1', 'Tariff schedule of the Union', 'Jadwal tarif EU', 252], ['CEPA', 'Appendix 2-A-2', 'Tariff schedule of Indonesia', 'Jadwal tarif Indonesia', 1489], ['CEPA', 'Annex 2-B', 'Export duty quota schedule', 'Jadwal kuota bea keluar', 2373],
  ['CEPA', 'Chapter 3', 'Rules of origin and origin procedures', 'Ketentuan asal barang dan prosedurnya', 14], ['CEPA', 'Annex 3-A', 'Introductory notes to Annex 3-B', 'Catatan pengantar Annex 3-B', 2375], ['CEPA', 'Annex 3-B', 'Product-specific rules of origin', 'Aturan asal barang per produk (PSR)', 2384], ['CEPA', 'Appendix 3-B-1', 'Origin quota (crab)', 'Kuota asal barang (kepiting/rajungan)', 2444], ['CEPA', 'Appendix 3-B-2', 'Cumulation with Japan and ASEAN Member States', 'Kumulasi dengan Jepang dan negara ASEAN', 2445], ['CEPA', 'Annex 3-C', 'Text of the statement on origin', 'Teks pernyataan asal barang', 2446], ['CEPA', 'Annex 3-D', 'Explanatory notes', 'Catatan penjelasan', 2472], ['CEPA', 'Annex 3-E', 'Principality of Andorra', 'Kepangeranan Andorra', 2474], ['CEPA', 'Annex 3-F', 'Republic of San Marino', 'Republik San Marino', 2475],
  ['CEPA', 'Chapter 4', 'Customs and trade facilitation', 'Kepabeanan dan fasilitasi perdagangan', 31], ['CEPA', 'Chapter 5', 'Trade remedies', 'Pemulihan perdagangan', 42], ['CEPA', 'Chapter 6', 'Sanitary and phytosanitary measures', 'Sanitary & phytosanitary (SPS)', 49],
  ['CEPA', 'Chapter 7', 'Technical barriers to trade', 'Hambatan teknis perdagangan (TBT)', 60], ['CEPA', 'Annex 7-A', 'International standardising bodies', 'Lembaga standardisasi internasional', 2476], ['CEPA', 'Annex 7-B', "Supplier's declaration of conformity", 'Deklarasi kesesuaian pemasok', 2477], ['CEPA', 'Annex 7-C', 'Motor vehicles and equipment and parts thereof', 'Kendaraan bermotor, perlengkapan, dan komponennya', 2478],
  ['CEPA', 'Chapter 8', 'Liberalisation of investment and trade in services', 'Liberalisasi investasi dan perdagangan jasa', 69], ['CEPA', 'Annex 8-A', 'Commitments on cross-border supply of services', 'Komitmen pasokan jasa lintas batas', 2491], ['CEPA', 'Annex 8-B', 'Specific commitments on liberalisation of investment', 'Komitmen spesifik liberalisasi investasi', 2543], ['CEPA', 'Annex 8-C', 'Commitments on temporary presence of natural persons', 'Komitmen kehadiran sementara orang perseorangan', 2608], ['CEPA', 'Annex 8-D', 'MFN treatment', 'Perlakuan MFN', 2626], ['CEPA', 'Annex 8-E', 'Commitments on cross-border supply of services', 'Komitmen pasokan jasa lintas batas', 2640], ['CEPA', 'Annex 8-F', 'Specific commitments on liberalisation of investment', 'Komitmen spesifik liberalisasi investasi', 2680], ['CEPA', 'Annex 8-G', 'Commitments on temporary presence of natural persons', 'Komitmen kehadiran sementara orang perseorangan', 2750], ['CEPA', 'Annex 8-H', 'Mutual recognition of professional qualifications: guidelines', 'Pedoman saling pengakuan kualifikasi profesi', 2807],
  ['CEPA', 'Chapter 9', 'Capital movements, payments and transfers', 'Pergerakan modal, pembayaran, dan transfer', 104], ['CEPA', 'Chapter 10', 'Digital trade', 'Perdagangan digital', 107], ['CEPA', 'Chapter 11', 'Government procurement', 'Pengadaan pemerintah', 114], ['CEPA', 'Annex 11-A', 'Procurement market access schedule of the Union', 'Akses pasar pengadaan EU', 2813], ['CEPA', 'Annex 11-B', 'Procurement market access schedule of Indonesia', 'Akses pasar pengadaan Indonesia', 2814],
  ['CEPA', 'Chapter 12', 'Intellectual property', 'Hak kekayaan intelektual', 137], ['CEPA', 'Annex 12-A', 'Requirements for laws on geographical indications', 'Syarat peraturan indikasi geografis', 2815], ['CEPA', 'Annex 12-B', 'Criteria for the opposition procedure', 'Kriteria prosedur keberatan', 2817], ['CEPA', 'Annex 12-C', 'Geographical indications for products', 'Daftar indikasi geografis', 2819],
  ['CEPA', 'Chapter 13', 'Competition', 'Persaingan usaha', 164], ['CEPA', 'Annex 13-A', 'Specific rules for Indonesia on state-owned enterprises', 'Aturan khusus Indonesia tentang BUMN', 2838], ['CEPA', 'Chapter 14', 'Energy and raw materials', 'Energi dan bahan mentah', 174], ['CEPA', 'Annex 14-A', 'List of energy goods', 'Daftar barang energi', 2840], ['CEPA', 'Annex 14-B', 'List of raw materials', 'Daftar bahan mentah', 2841],
  ['CEPA', 'Chapter 15', 'Trade and sustainable growth and development', 'Perdagangan dan pertumbuhan berkelanjutan', 182], ['CEPA', 'Chapter 16', 'Sustainable food systems', 'Sistem pangan berkelanjutan', 198], ['CEPA', 'Chapter 17', 'Economic cooperation and capacity building', 'Kerja sama ekonomi dan peningkatan kapasitas', 201], ['CEPA', 'Chapter 18', 'Small and medium-sized enterprises', 'UMKM', 204], ['CEPA', 'Chapter 19', 'Good regulatory practices', 'Praktik regulasi yang baik', 207], ['CEPA', 'Chapter 20', 'Transparency', 'Transparansi', 210], ['CEPA', 'Chapter 21', 'Bilateral dialogue mechanism', 'Mekanisme dialog bilateral', 212],
  ['CEPA', 'Chapter 22', 'Dispute settlement', 'Penyelesaian sengketa', 215], ['CEPA', 'Annex 22-A', 'Rules of procedure', 'Aturan prosedur', 2842], ['CEPA', 'Annex 22-B', 'Code of conduct for panellists and mediators', 'Kode etik panelis dan mediator', 2849], ['CEPA', 'Chapter 23', 'Exceptions', 'Pengecualian', 231], ['CEPA', 'Chapter 24', 'Institutional provisions', 'Ketentuan kelembagaan', 234], ['CEPA', 'Chapter 25', 'Final provisions (entry into force: Article 25.2)', 'Ketentuan akhir (mulai berlaku: Pasal 25.2)', 240], ['CEPA', 'Annex 25-A', 'Joint declaration concerning customs unions', 'Deklarasi bersama tentang serikat pabean', 2852],
  ['Protokol', 'Protocol', 'Mutual administrative assistance in customs matters', 'Bantuan administratif timbal balik di bidang kepabeanan', 2853], ['Protokol', 'Protocol', 'Trade in sustainable palm oil', 'Perdagangan minyak sawit berkelanjutan', 2860],
];
module.exports = { applyEU, applyID, applyPsr, TOC, META: { eli: ELI, pdf: PDF, ref: 'OJ L, 2026/2586, 23.12.2026', signed: '2026-11-21', checked: '2026-12-29' } };
