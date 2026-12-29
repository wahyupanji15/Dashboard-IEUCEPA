// Build: CSV (exported from the IEU CEPA Excel files) -> data -> single self-contained HTML
// Usage: node build.js <folder Excel sumber> <template.html> <out.html>
// Membaca .xlsx langsung (tanpa Excel).
const fs = require('fs'), path = require('path');
const { readXlsx } = require('./xlsxlib.js');
const OJ = require('./official_oj.js'), ojLog = [];   // koreksi ke teks resmi OJ L, 2026/2586
const [docsRoot, tplFile, outFile] = process.argv.slice(2);
const TARIFF_XLSX = 'EU_Tariff_Schedule_Chapter_2_Appendix_2-A-1.xlsx';
const PSR_XLSX = 'Annex 3-B - Product-Specific Rules of Origin (EU-Indonesia CEPA).xlsx';
const wbT = readXlsx(path.join(docsRoot, TARIFF_XLSX)), wbP = readXlsx(path.join(docsRoot, PSR_XLSX));
function sheet(wb, name, idx) { const k = wb[name] ? name : Object.keys(wb)[idx]; if (!k) throw new Error('Sheet tidak ditemukan: ' + name); return wb[k](); }
const SHEETS = { 's1.csv': () => sheet(wbT, 'Tariff Schedule EU', 0), 's2.csv': () => sheet(wbT, 'Modality', 1),
  's4.csv': () => sheet(wbP, 'Annex 3-B PSR', 0), 's5.csv': () => sheet(wbP, 'Appendix 3-B-1 (Quota)', 1), 's6.csv': () => sheet(wbP, 'Appendix 3-B-2 (Cumulation)', 2) };
const R = f => SHEETS[f]();

// ---------- Tariff schedule ----------
const R1 = R('s1.csv').slice(1).map(r => { r = r.slice(); const c = String(r[0] ?? '').trim(); if (/^\d{7}$/.test(c)) r[0] = '0' + c; return r; });
const tariffRows = R1.filter(r => /^\d{8}$/.test((r[0] || '').trim()));
const modality = {};
R('s2.csv').slice(1).forEach(r => { if (r[0]) modality[r[0].replace(/\s+/g, '')] = (r[1] || '').replace(/\s+/g, ' ').trim(); });

const lines = tariffRows.map(r => {
  let stg = (r[3] || '').trim().replace(/\s*\/\s*/g, ' / ');
  if (stg === 'x') stg = 'X';
  const base = (r[2] || '').trim();
  return [r[0].trim(), (r[1] || '').replace(/\s+/g, ' ').trim(), base, stg];
});

const ojN = { eu: OJ.applyEU(lines, modality, ojLog) };

// ---------- PSR (Annex 3-B) ----------
const [psrRaw, ojPsr] = OJ.applyPsr(R('s4.csv').slice(4).filter(r => r[0] || r[5] || r[6]), ojLog); ojN.psr = ojPsr;
const norm = s => (s || '').replace(/[\u2013\u2014]/g, '-').replace(/\s+/g, ' ').trim();
function codeToBounds(c) { // returns [lo,hi] as 6-digit ints
  const d = c.replace(/[\s.]/g, '');
  if (/^\d{2}$/.test(d)) return [+d * 10000, +d * 10000 + 9999];   // chapter
  if (/^\d{4}$/.test(d)) return [+d * 100, +d * 100 + 99];         // heading
  if (/^\d{6}$/.test(d)) return [+d, +d];                          // subheading
  return null;
}
// Salah ketik yang juga ada di teks OJ L, 2026/2586: teksnya ditampilkan apa adanya, hanya pemetaan ke kode HS yang dibetulkan.
const HS_FIX = { '315.81- 7326.90': '7315.81-7326.90', '8518.21- 8418.29': '8518.21-8518.29' };
function parseHS(s) {
  s = norm(HS_FIX[norm(s)] || s);
  const m = s.match(/^(\d[\d.]*)(?:\s*-\s*(\d[\d.]*)|\s+(\d[\d.]*))?\s*(?:-\s*)?(.*)$/);
  if (!m) return null;
  const a = codeToBounds(m[1]); if (!a) return null;
  const end = m[2] || m[3]; let b = a;
  if (end) {
    b = codeToBounds(end);
    if (!b && /^\d{2}$/.test(end)) { const h = Math.floor(a[0] / 100); b = [h * 100 + +end, h * 100 + +end]; } // "8471.30-50"
    if (!b) return null;
  }
  return { lo: a[0], hi: b[1], label: /[a-z]/i.test(m[4]) ? m[4] : '', open: !end && /-\s*$/.test(s) };
}
const psr = []; const unparsed = [];
let last = null;
for (const r of psrRaw) {
  const hsTxt = norm(r[5]);
  const bounds = parseHS(hsTxt);
  let sec = norm(r[1]), secDesc = norm(r[2]), secNote = '';
  const sn = secDesc.match(/^(.*?)\s*Section note:\s*(.*)$/i);
  if (sn) { secDesc = sn[1]; secNote = sn[2]; }
  let chDesc = norm(r[4]), chNote = '';
  const cn = chDesc.match(/^(.*?)\s*Chapter note:\s*(.*)$/i);
  if (cn) { chDesc = cn[1]; chNote = cn[2]; }
  const rec = { no: +r[0] || null, sec, secDesc, secNote, ch: norm(r[3]).replace(/Chapter\s*/i, ''), chDesc, chNote,
    hs: hsTxt, rule: norm(r[6]), cmt: norm(r[7]) };
  if (bounds) { rec.lo = bounds.lo; rec.hi = bounds.hi; if (bounds.label) rec.label = bounds.label; last = rec; }
  else if (last) { rec.lo = last.lo; rec.hi = last.hi; rec.sub = true; rec.label = hsTxt.replace(/^-\s*/, ''); rec.parent = last.hs; }
  else unparsed.push(hsTxt);
  psr.push(rec);
}
// open-ended ranges like "2104.10-": extend to just before the next coded row (within the same chapter)
psr.forEach((p, i) => {
  if (!p.open) return;
  const nxt = psr.slice(i + 1).find(q => !q.sub && q.lo != null && q.lo > p.lo);
  const chEnd = Math.floor(p.lo / 10000) * 10000 + 9999;
  p.hi = nxt ? Math.min(nxt.lo - 1, chEnd) : chEnd;
  psr.slice(i + 1).forEach(q => { if (q.sub && q.parent === p.hs) q.hi = p.hi; });
  delete p.open;
});
psr.forEach(p => delete p.open);
// map each tariff line to most specific PSR rows
let mapped = 0;
function mapPsr(ls, count) { return ls.map(l => {
  const c6 = +l[0].slice(0, 6);
  let best = null, span = Infinity;
  psr.forEach((p, i) => { if (p.lo != null && c6 >= p.lo && c6 <= p.hi) { const sp = p.hi - p.lo; if (sp < span) { span = sp; best = []; } if (sp === span) best.push(i); } });
  if (best && count) mapped++;
  return best || [];
}); }
const psrIdx = mapPsr(lines, true);

// ---------- Appendices ----------
const quota = R('s5.csv').slice(3).filter(r => r[0]).map(r => r.map(norm));
const cumul = R('s6.csv').slice(3).filter(r => r[0]).map(r => r.map(norm));

// ---------- Eurostat trade (impor EU27 dari Indonesia, per CN8) ----------
const TRADE_CSV = path.join(__dirname, 'data', 'eurostat_ID_to_EU27_cn8.csv');
let trade = null;
if (fs.existsSync(TRADE_CSV)) {
  const raw = fs.readFileSync(TRADE_CSV, 'utf8').split(/\r?\n/);
  const meta = (raw[0].startsWith('#') ? raw.shift() : '').replace(/^#\s*/, '');
  const head = raw.shift().split(';'), years = head.filter(h => /^v\d{4}$/.test(h)).map(h => h.slice(1));
  const sched = new Map(lines.map((l, i) => [l[0], i])), s6 = new Set(lines.map(l => l[0].slice(0, 6)));
  const byLine = {}, unmatched = []; let totals = null;
  for (const r of raw) { if (!r) continue; const c = r.split(';'), v = years.map((_, k) => +c[k + 1] || 0);
    if (c[0] === 'TOTAL') { totals = v; continue; }
    if (sched.has(c[0])) byLine[sched.get(c[0])] = v; else if (v[v.length - 1] > 0) unmatched.push([c[0], v[v.length - 1], s6.has(c[0].slice(0, 6))]); }
  unmatched.sort((x, y) => y[1] - x[1]);
  trade = { meta, years, totals, byLine, unmatched };
  console.log('trade lines', Object.keys(byLine).length, 'unmatched', unmatched.length, 'years', years.join(','));
} else console.log('(tidak ada data Eurostat: jalankan fetch_eurostat.js)');
// ---------- Sisi Indonesia: Appendix 2-A-2 (diekstrak dari PDF ke Excel) + impor Indonesia dari EU ----------
const ID_XLSX = path.join(docsRoot, 'ID_Tariff_Schedule_Chapter_2_Appendix_2-A-2.xlsx');
let idSide = null;
if (fs.existsSync(ID_XLSX)) {
  const wbI = readXlsx(ID_XLSX);
  const linesID = sheet(wbI, 'Tariff Schedule ID', 0).slice(1).filter(r => /^\d{8}$/.test(String(r[2] || '').trim()))
    .map(r => [String(r[2]).trim(), (r[3] || '').replace(/\s+/g, ' ').trim(), (r[4] || '').trim(), (r[6] || '').trim(), (r[7] || '').trim()]);
  const modalityID = {};
  sheet(wbI, 'Modality', 1).slice(1).forEach(r => { if (r[0]) modalityID[r[0].trim()] = [(r[2] || '').trim(), (r[3] || '').trim()]; });
  ojN.id = OJ.applyID(linesID, modalityID, ojLog);
  const psrIdxID = mapPsr(linesID);
  let tradeID = null;
  const TCSV = path.join(__dirname, 'data', 'eurostat_EU27_to_ID_cn8.csv');
  if (fs.existsSync(TCSV)) {
    const raw = fs.readFileSync(TCSV, 'utf8').split(/\r?\n/);
    const meta = (raw[0].startsWith('#') ? raw.shift() : '').replace(/^#\s*/, '');
    const head = raw.shift().split(';'), years = head.filter(h => /^v\d{4}$/.test(h)).map(h => h.slice(1));
    const byH6 = {}; let totals = null;
    for (const r of raw) { if (!r) continue; const c = r.split(';'), v = years.map((_, k) => +c[k + 1] || 0);
      if (c[0] === 'TOTAL') { totals = v; continue; }
      const code = c[0].padStart(8, '0'), h6 = code.slice(0, 6); byH6[h6] = (byH6[h6] || years.map(() => 0)).map((x, k) => x + v[k]); }
    const linesBy6 = {}; linesID.forEach((l, i) => (linesBy6[l[0].slice(0, 6)] = linesBy6[l[0].slice(0, 6)] || []).push(i));
    const byLine = {}, unmatched = [];
    for (const [h6, v] of Object.entries(byH6)) {
      const ls = linesBy6[h6];
      if (ls) ls.forEach(i => byLine[i] = v.map(x => x / ls.length));
      else if (v[v.length - 1] > 0) unmatched.push([h6, v[v.length - 1], false]);
    }
    unmatched.sort((x, y) => y[1] - x[1]);
    tradeID = { meta, years, totals, byLine, unmatched, h6: byH6, alloc: 'hs6' };
    console.log('ID trade hs6', Object.keys(byH6).length, 'lines with value', Object.keys(byLine).length, 'unmatched hs6', unmatched.length);
  }
  idSide = { lines: linesID, psrIdx: psrIdxID, modality: modalityID, trade: tradeID };
  console.log('ID lines', linesID.length, 'mapped psr', psrIdxID.filter(x => x.length).length);
} else console.log('(tidak ada ' + path.basename(ID_XLSX) + ')');
// ---------- Proyeksi ekspor: tarif GSP + elastisitas ----------
const proj = require('./proj.js')(path.join(__dirname, 'data'), lines, trade && trade.byLine);
console.log(proj ? 'proj lines ' + Object.keys(proj.row).length + ' cap ' + proj.cap + ' capped ' + proj.nCap : '(data proyeksi tidak lengkap: tab Proyeksi Ekspor tidak aktif)');
// ---------- Hambatan non-tarif EU: EUDR, CBAM, antidumping, kuota baja ----------
const ntb = require('./ntb.js')(path.join(__dirname, 'data'), lines);
if (ntb) { console.log('ntb lines', Object.keys(ntb.row).length, '| kode tanpa padanan CN 2023:', ntb.miss.join(' ') || '-'); delete ntb.miss; } else console.log('(data/ntb.json tidak ada: tab Hambatan Non-Tarif tidak aktif)');
console.log('koreksi ke teks OJ:', JSON.stringify(ojN), ojLog.length ? 'DILEWATI: ' + ojLog.join('; ') : '');
const DATA = { oj: { ...OJ.META, toc: OJ.TOC }, proj, ntb, id: idSide, built: new Date().toISOString().slice(0, 10), lines, psrIdx, psr, modality, quota, cumul, trade };
const json = JSON.stringify(DATA).replace(/</g, '\\u003c');
const tpl = fs.readFileSync(tplFile, 'utf8');
const PPTX_LIB = path.join(__dirname, 'vendor', 'pptxgen.bundle.js');
const lib = fs.existsSync(PPTX_LIB) ? fs.readFileSync(PPTX_LIB, 'utf8').replace(/<\/script/gi, '<\\/script') : '';
if (!lib) console.log('(PptxGenJS tidak ada di _build/vendor: menu Generate PPT tidak aktif)');
fs.writeFileSync(outFile, tpl.replace('/*__PPTXGEN__*/', () => lib).replace('/*__ART__*/', () => fs.readFileSync(path.join(__dirname, 'art.js'), 'utf8')).replace('/*__DATA__*/null', () => json));

console.log('lines', lines.length, 'psr', psr.length, 'mapped', mapped, 'unmapped', lines.length - mapped, 'out KB', Math.round(fs.statSync(outFile).size / 1024));
console.log('stagings', JSON.stringify(lines.reduce((a, l) => (a[l[3]] = (a[l[3]] || 0) + 1, a), {})));
console.log('unparsed/odd PSR:', JSON.stringify(unparsed.slice(0, 40)));
const um = lines.filter((l, i) => !psrIdx[i].length); console.log('unmapped chapters', JSON.stringify([...new Set(um.map(l => l[0].slice(0, 4)))].slice(0, 40)));
console.log('notes', psr.filter(p => p.secNote).length, psr.filter(p => p.chNote).length);
