// Sumber daftar kode hambatan non-tarif EU untuk barang asal Indonesia. Dibaca dari EUR-Lex, dicek 29-12-2026.
// Jalankan "node ntb_data.js" untuk menulis ulang data/ntb.json setelah mengubah daftar di bawah.
// Awalan "~" = "ex" (hanya sebagian barang dalam kode itu yang kena). Awalan "!" = dikecualikan.
const fs = require('fs'), path = require('path');
const E = 'https://eur-lex.europa.eu/', eli = (y, n, t = 'reg_impl') => `${E}eli/${t}/${y}/${n}/oj`;
// "7219 31 00, 32 10" -> 72193100, 72193210
function x(s) {
  const out = []; let head = '';
  for (let c of s.split(',').map(v => v.trim()).filter(Boolean)) {
    const m = c.match(/^([~!]?)(.*)$/), p = m[2].split(' ');
    if (p[0].length === 4) head = p[0]; else if (p[0].length === 2 && head && p.length <= 2 && !/^\d{2}$/.test(c)) p.unshift(head);
    out.push(m[1] + p.join(''));
  }
  return out;
}
const SSCR = x('7219 31 00, 32 10, 32 90, 33 10, 33 90, 34 10, 34 90, 35 10, 35 90, 90 20, 90 80, 7220 20 21, 20 29, 20 41, 20 49, 20 81, 20 89, 90 20, 90 80');
const SSHR = x('7219 11 00, 12 10, 12 90, 13 10, 13 90, 14 10, 14 90, 22 10, 22 90, 23 00, 24 00, 7220 11 00, 12 00');
const ex = a => a.map(c => '~' + c);
// 2710 19 43 (CN 2023) sekarang menjadi 2710 19 42 dan 2710 19 44
const BIO = x('~1516 20 98, ~1518 00 91, ~1518 00 95, ~1518 00 99, ~2710 19 11, ~2710 19 15, ~2710 19 21, ~2710 19 25, ~2710 19 29, ~2710 19 42, ~2710 19 43, ~2710 19 44, ~2710 19 46, ~2710 19 47, 2710 20 11, 2710 20 16, ~3824 99 92, 3826 00 10, ~3826 00 90');
const cbamIron = x('72, !7202 2, !7202 30 00, !7202 50 00, !7202 70 00, !7202 80 00, !7202 91 00, !7202 92 00, !7202 93 00, !7202 99, !7204, 2601 12 00, 7301, 7302, 7303 00, 7304, 7305, 7306, 7307, 7308, 7309, 7310, 7311 00, 7318, 7326');
const Q = [
  ['1A', x('7208 10 00, 25 00, 26 00, 27 00, 36 00, 37 00, 38 00, 39 00, 40 00, 52 10, 52 99, 53 10, 53 90, 54 00, 7211 13 00, 14 00, 19 00, 7225 19 10, 30 10, 30 30, 30 90, 40 15, 40 90, 7226 19 10, 91 20, 91 91, 91 99'), 127337.84],
  ['1B', x('7212 60 00')],
  ['2', x('7209 15 00, 16 90, 17 90, 18 91, 25 00, 26 90, 27 90, 28 90, 90 20, 90 80, 7211 23 20, 23 30, 23 80, 29 00, 90 20, 90 80, 7225 50 20, 50 80, 7226 20 00, 92 00')],
  ['3', x('7209 16 10, 17 10, 18 10, 26 10, 27 10, 28 10, 7225 19 90, 7226 19 80')],
  ['4', x('7212 50 20, 7210 20 00, 30 00, 90 80, 41 00, 49 00, 61 00, 69 00, 7212 20 00, 30 00, 50 30, 50 40, 50 61, 50 69, 50 90, 7225 91 00, 92 00, 99 00, 7226 99 10, 99 30, 99 70')],
  ['5', x('7210 70 80, 7212 40 80')],
  ['6', x('7209 18 99, 7210 11 00, 12 20, 12 80, 50 00, 70 10, 90 40, 7212 10 10, 10 90, 40 20')],
  ['7', x('7208 51 20, 51 91, 51 98, 52 91, 90 20, 90 80, 7210 90 30, 7225 40 12, 40 40, 40 60'), 212610.33],
  ['8', SSHR, 35842.79],
  ['9', SSCR],
  ['10', x('7219 21 10, 21 90')],
  ['12', x('7214 30 00, 91 10, 91 90, 99 31, 99 39, 99 50, 99 71, 99 79, 99 95, 7215 90 00, 7216 10 00, 21 00, 22 00, 40 10, 40 90, 50 10, 50 91, 50 99, 99 00, 7228 10 20, 20 10, 20 91, 30 20, 30 41, 30 49, 30 61, 30 69, 30 70, 30 89, 60 20, 60 80, 70 10, 70 90, 80 00')],
  ['13', x('7214 20 00, 99 10')],
  ['14', x('7222 11 11, 11 19, 11 81, 11 89, 19 10, 19 90, 20 11, 20 19, 20 21, 20 29, 20 31, 20 39, 20 81, 20 89, 30 51, 30 91, 30 97, 40 10, 40 50, 40 90')],
  ['15', x('7221 00 10, 00 90')],
  ['16', x('7213 10 00, 20 00, 91 10, 91 20, 91 41, 91 49, 91 70, 91 90, 99 10, 99 90, 7227 10 00, 20 00, 90 10, 90 50, 90 95')],
  ['17', x('7216 31 10, 31 90, 32 11, 32 19, 32 91, 32 99, 33 10, 33 90')],
  ['18', x('7301 10 00')],
  ['19', x('7302 10 22, 10 28, 10 40, 10 50, 40 00')],
  ['20', x('7306 30 41, 30 49, 30 72, 30 77')],
  ['21', x('7306 61 10, 61 92, 61 99')],
  ['22', x('7304 11 00, 22 00, 24 00, 41 00, 49 83, 49 85, 49 89')],
  ['24', x('7304 19 10, 19 30, 19 90, 23 00, 29 10, 29 30, 29 90, 31 20, 31 80, 39 50, 39 82, 39 83, 39 88, 51 81, 51 89, 59 30, 59 82, 59 83, 59 89, 90 00')],
  ['25', x('7305 11 00, 12 00, 19 00, 20 00, 31 00, 39 00, 90 00')],
  ['26', x('7306 11 00, 19 00, 21 00, 29 00, 30 12, 30 18, 30 80, 40 20, 40 80, 50 21, 50 29, 50 80, 69 10, 69 90, 90 00')],
  ['27', x('7215 10 00, 50 11, 50 19, 50 80, 7228 10 90, 20 99, 50 20, 50 40, 50 61, 50 69, 50 80')],
  ['28', x('7217 10 10, 10 31, 10 39, 10 50, 10 90, 20 10, 20 30, 20 50, 20 90, 30 41, 30 49, 30 50, 30 90, 90 20, 90 50, 90 90')],
];
// Kuota yang diperebutkan dengan negara lain (ton/tahun), Annex I & II Reg. 2026/2819: kategori 7 dan 8 = 'FTA Quota - CSQ';
// 1A = tidak ada (Annex II.3-II.5, recital 13); lainnya = 'Other countries' + 'FTA Quota - Other countries'. Kategori 4 = 4A + 4B.
const SHARED = { 2: 99735.70 + 85134.42, 4: 133355.04 + 48171.08 + 92698.72 + 90340.68, 5: 27872.37 + 7750.69, 6: 25786.02 + 20993.08, 7: 81114.11, 8: 11224.60, 9: 33770.28 + 20667.69, 10: 1085.51 + 1084.93, 15: 580.83 + 582.75, 16: 153927.34 + 137117.46 };
// k = kelompok: eudr | eudr27 | cbam | td (antidumping/antisubsidi) | sq (kuota baja)
const M = [
  { k: 'eudr', id: 'eudr', url: E + 'legal-content/EN/TXT/?uri=CELEX:02023R1115-20260918', reg: 'Reg. (EU) 2023/1115',
    codes: x('~0102, ~0201, ~0202, ~0206 10, ~0206 22, ~0206 29, ~1602 50, 1801, 1802, 1803, 1804, 1805, 1806, 0901, ~1207 10 00, ~1511, ~1513 21, ~1513 29, ~2306 60 00, ~2905 45, ~2915 70, ~2915 90, ~3823 11 00, ~3823 12 00, ~3823 19, ~3823 70 00, ~4001, ~4005, ~4006, ~4007, ~4008, ~4011, ~4012 90 30, ~4013, ~4015, ~4017, 1201 90 00, 1208 10, 1507, 2304')
      .concat(Array.from({ length: 21 }, (_, i) => '~' + (4401 + i)), x('~47, ~48, ~9401 31 00, ~9401 41 00, ~9401 61 00, ~9401 69 00, ~9401 80 00, ~9401 91 90, ~9403 30, ~9403 40, ~9403 50, ~9403 60, ~9403 91, ~9406 10 00')) },
  { k: 'eudr27', id: 'eudr27', url: E + 'legal-content/EN/TXT/?uri=CELEX:02023R1115-20260918', reg: 'Reg. (EU) 2023/1115',
    codes: x('~0206 21 00, 2101 11 00, ~1516 20, ~1518 00, ~1520 00, ~2905 16, ~2905 17 00, ~2905 19 00, ~2915 39, ~2916 15, ~2916 19 10, ~2921 19, ~2923 90 00, ~2924 19 00, ~3401 11 00, ~3401 20, ~3824 99, ~3907 29') },
  { k: 'cbam', id: 'cbam', url: E + 'legal-content/EN/TXT/?uri=CELEX:02023R0956-20251020', reg: 'Reg. (EU) 2023/956',
    codes: x('~2507 00 80, 2523 10 00, 2523 21 00, 2523 29 00, 2523 30 00, 2523 90 00, 2716 00 00, 2808 00 00, 2814, 2834 21 00, 3102, 3105, !3105 60 00, 7601, 7603, 7604, 7605, 7606, 7607, 7608, 7609 00 00, 7610, 7611 00 00, 7612, 7613 00 00, 7614, 7616, 2804 10 00').concat(cbamIron) },
  { k: 'td', id: 'fa', ty: 'AD', p: ['Asam lemak', 'Fatty acid'], r: ['15,2%–46,4%', '15.2%–46.4%'], reg: 'Reg. (EU) 2023/111', url: eli(2023, 111),
    st: ['Peninjauan pelaksanaan putusan WTO DS622 dibuka 23-11-2026', 'Review to implement WTO ruling DS622 opened 23-11-2026'],
    codes: x('~2915 70 40, ~2915 70 50, ~2915 90 30, ~2915 90 70, ~2916 15 00, ~3823 11 00, ~3823 12 00, ~3823 19 10, ~3823 19 90') },
  { k: 'td', id: 'bio', ty: 'CVD', p: ['Biodiesel', 'Biodiesel'], r: ['8,0%–18,0%', '8.0%–18.0%'], reg: 'Reg. (EU) 2026/479', url: eli(2026, 479),
    st: ['Diperpanjang Maret 2026', 'Renewed March 2026'], codes: BIO },
  { k: 'td', id: 'msg', ty: 'AD', p: ['Monosodium glutamat (MSG)', 'Monosodium glutamate (MSG)'], r: ['7,2%–28,4%', '7.2%–28.4%'], reg: 'Reg. (EU) 2021/633', url: eli(2021, 633),
    st: ['Peninjauan masa berakhir dibuka 16-4-2026', 'Expiry review opened 16-4-2026'], codes: x('~2922 42 00') },
  { k: 'td', id: 'cyc', ty: 'AD', p: ['Natrium siklamat', 'Sodium cyclamate'], r: ['€0,24–0,27 per kg', '€0.24–0.27 per kg'], reg: 'Reg. (EU) 2022/1924', url: eli(2022, 1924),
    st: ['Berlaku', 'In force'], codes: x('~2929 90 00') },
  { k: 'td', id: 'cr', ty: 'AD', p: ['Baja nirkarat canai dingin (antidumping)', 'Stainless steel cold-rolled (anti-dumping)'], r: ['9,3%–20,2%', '9.3%–20.2%'], reg: 'Reg. (EU) 2021/2012, 2022/433', url: eli(2021, 2012),
    st: ['Peninjauan masa berakhir dibuka 15-9-2026', 'Expiry review opened 15-9-2026'], codes: SSCR },
  { k: 'td', id: 'crs', ty: 'CVD', p: ['Baja nirkarat canai dingin (antisubsidi)', 'Stainless steel cold-rolled (anti-subsidy)'], r: ['0%–21,4%', '0%–21.4%'], reg: 'Reg. (EU) 2022/433', url: eli(2022, 433),
    st: ['Peninjauan masa berakhir dibuka 30-9-2026', 'Expiry review opened 30-9-2026'], codes: SSCR },
  { k: 'td', id: 'hr', ty: 'AD', p: ['Baja nirkarat canai panas', 'Stainless steel hot-rolled'], r: ['17,3%', '17.3%'], reg: 'Reg. (EU) 2026/2756', url: eli(2026, 2756),
    st: ['Diperpanjang Desember 2026', 'Renewed December 2026'], codes: ex(SSHR) },
  { k: 'td', id: 'bic', ty: 'AC', p: ['Sepeda', 'Bicycles'], r: ['48,5%', '48.5%'], reg: 'Reg. (EU) 2025/2146', url: eli(2025, 2146),
    st: ['Bea atas produk Tiongkok yang diperluas ke kiriman dari Indonesia. Dikecualikan: Insera Sena, Wijaya Indonesia Makmur, Terang Dunia Internusa', 'Duty on Chinese goods extended to goods consigned from Indonesia. Exempt: Insera Sena, Wijaya Indonesia Makmur, Terang Dunia Internusa'],
    codes: x('8712 00 30, ~8712 00 70') },
  { k: 'td', id: 'fit', ty: 'AC', p: ['Alat sambung pipa baja', 'Steel tube and pipe fittings'], r: ['58,6%', '58.6%'], reg: 'Reg. (EU) 2022/95', url: eli(2022, 95),
    st: ['Bea atas produk Tiongkok yang diperluas ke kiriman dari Indonesia', 'Duty on Chinese goods extended to goods consigned from Indonesia'], codes: x('~7307 93 11, ~7307 93 19, ~7307 99 80') },
  { k: 'td', id: 'gfm', ty: 'AC', p: ['Jaring serat kaca', 'Glass fibre open mesh fabrics'], r: ['62,9%', '62.9%'], reg: 'Reg. (EU) 2024/357', url: eli(2024, 357),
    st: ['Bea atas produk Tiongkok yang diperluas ke kiriman dari Indonesia', 'Duty on Chinese goods extended to goods consigned from Indonesia'], codes: x('~7019 63 00, ~7019 64 00, ~7019 65 00, ~7019 66 00, ~7019 69 90') },
].concat(Q.map(([c, codes, t]) => ({ k: 'sq', id: 'sq' + c, cat: c, t: t || 0, sh: +(SHARED[c] || 0).toFixed(2), reg: 'Reg. (EU) 2026/1384, 2026/2819', url: eli(2026, 1384, 'reg'), codes })));
fs.writeFileSync(path.join(__dirname, 'data', 'ntb.json'), JSON.stringify({ checked: '2026-12-29', measures: M }, null, 1));
console.log('ntb.json:', M.length, 'aturan,', M.reduce((s, m) => s + m.codes.length, 0), 'kode');
