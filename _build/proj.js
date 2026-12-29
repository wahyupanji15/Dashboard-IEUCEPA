// Data untuk tab "Proyeksi Ekspor": tarif GSP (estimasi) dan elastisitas per pos CN.
//  - data/gsp_annexV.json : daftar produk Annex V Reg. (EU) 978/2012 (S = sensitive, NS = non-sensitive), hasil gsp_parse.js
//  - data/ProTEE_0_1.csv  : CEPII ProTEE 0.1 (Fontagne, Guimbard & Orefice 2022), lisensi Etalab 2.0
const fs = require('fs'), path = require('path');
const GRADUATED = ['S-1a', 'S-3', 'S-5', 'S-9a'];            // seksi yang sudah graduasi untuk Indonesia
const UTIL = { avg: 0.78, foot: 0.9, low: 0.5 };              // GSP Hub 2024: rata-rata; alas kaki >90%; pakaian/tekstil & mesin ~50%
const FOOT_MFN = 16.9, FOOT_GSP = 11.9;                       // Art. 7(3); TARIC 6404 11 00 (dicek 23-12-2026)

function loadGsp(file) {
  const V = JSON.parse(fs.readFileSync(file, 'utf8')), exc = [];
  const lo8 = s => +s.replace(/ /g, '').padEnd(8, '0'), hi8 = s => +s.replace(/ /g, '').padEnd(8, '9');
  // pengecualian yang hanya disebut di uraian ("except for ...", "excluding ...")
  V.forEach(r => { if (!r.ex) return; const m = r.desc.match(/(except (?:for |the |products)|excluding )(.*)$/i); if (!m) return;
    for (const c of m[2].matchAll(/(\d{4}(?: \d{2}){0,2})(?: to (\d{4}(?: \d{2}){0,2}))?/g)) { const lo = lo8(c[1]), hi = hi8(c[2] || c[1]); if (lo >= r.lo && hi <= r.hi) exc.push({ lo, hi, flag: 'X', sec: r.sec, p: 1 }); } });
  const all = V.map(r => ({ lo: r.lo, hi: r.hi, flag: r.flag, sec: r.sec, p: 0 })).concat(exc);
  return cn => {                                              // entri paling spesifik yang memuat kode ini
    const n = +cn; let b = null, bs = Infinity;
    for (const r of all) if (n >= r.lo && n <= r.hi) { const s = r.hi - r.lo; if (s < bs || (s === bs && r.p < b.p)) { b = r; bs = s; } }
    if (b) return b;
    const near = V.filter(r => Math.floor(r.lo / 100) === Math.floor(n / 100));  // kode CN8 berubah sejak 2012: pakai HS6 yang sama
    return near.length ? { flag: near.some(x => x.flag === 'S') ? 'S' : 'NS', sec: near[0].sec } : null;
  };
}
function gspRate(cn, mfn, hit) {                              // Art. 7 Reg. 978/2012
  if (!hit || hit.flag === 'X' || GRADUATED.includes(hit.sec)) return mfn;
  if (hit.flag === 'NS') return 0;
  const ch = +cn.slice(0, 2);
  if (ch >= 50 && ch <= 63) return +(mfn * 0.8).toFixed(2);
  if (ch === 64 && mfn >= FOOT_MFN) return FOOT_GSP;
  return +Math.max(0, mfn - 3.5).toFixed(2);
}
function gspUtil(cn) { const ch = +cn.slice(0, 2); return ch === 64 ? UTIL.foot : (ch >= 50 && ch <= 63) || ch === 84 || ch === 85 ? UTIL.low : UTIL.avg; }
function loadElast(file) {
  const E = {}, G = {}, all = [];
  fs.readFileSync(file, 'utf8').trim().split(/\r?\n/).slice(1).forEach(r => { const c = r.split(','); if (c[3] === '' || c[3] == null) return; const e = -Number(c[3]); E[c[0]] = e; all.push(e); [4, 2].forEach(n => (G[c[0].slice(0, n)] = G[c[0].slice(0, n)] || []).push(e)); });
  all.sort((a, b) => a - b); const q = p => all[Math.floor(p * (all.length - 1))], mean = a => a.reduce((x, y) => x + y, 0) / a.length;
  const cap = +q(0.9).toFixed(1), median = +q(0.5).toFixed(1);  // batas atas persentil ke-90, supaya angka ekstrem tidak mendominasi
  const get = cn => { const h = cn.slice(0, 6); const [e, src] = E[h] ? [E[h], 6] : G[cn.slice(0, 4)] ? [mean(G[cn.slice(0, 4)]), 4] : G[cn.slice(0, 2)] ? [mean(G[cn.slice(0, 2)]), 2] : [median, 0]; return [+Math.min(e, cap).toFixed(2), src, e > cap ? 1 : 0]; };
  return { get, cap, median, n: all.length };
}
// lines: [cn, desc, base, stg]; byLine: nilai per tahun. Hasil hanya untuk pos ad valorem > 0 yang ada ekspornya.
module.exports = function buildProj(dataDir, lines, byLine) {
  const fG = path.join(dataDir, 'gsp_annexV.json'), fE = path.join(dataDir, 'ProTEE_0_1.csv');
  if (!byLine || !fs.existsSync(fG) || !fs.existsSync(fE)) return null;
  const find = loadGsp(fG), el = loadElast(fE), row = {}; let nCap = 0;
  lines.forEach((l, i) => {
    const v = byLine[i], mfn = l[2] !== '' && !isNaN(Number(l[2])) ? Number(l[2]) : null;
    if (!v || !(v[v.length - 1] > 0) || !(mfn > 0)) return;
    const [e, src, capped] = el.get(l[0]); nCap += capped;
    row[i] = [gspRate(l[0], mfn, find(l[0])), gspUtil(l[0]), e, src];
  });
  return { row, cap: el.cap, median: el.median, nEl: el.n, nCap, gspEnd: 2026 };
};
