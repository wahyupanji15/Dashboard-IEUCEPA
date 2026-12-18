// Ekstrak Appendix 2-A-2 ke JSON. node extract.mjs <pdf> <pdfjsDir> <out.json>
import { pathToFileURL } from 'url';
import fs from 'fs';
const [, , pdfPath, libDir, outPath] = process.argv;
const pdfjs = await import(pathToFileURL(libDir + '/node_modules/pdfjs-dist/legacy/build/pdf.mjs').href);
const doc = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(pdfPath)), verbosity: 0 }).promise;
const col = x => x < 140 ? 'code' : x < 335 ? 'desc' : x < 405 ? 'base' : x < 470 ? 'stg' : 'note';
const rows = [], orphans = [], nonTable = [];
let started = false, last = null;
for (let p = 1; p <= doc.numPages; p++) {
  const page = await doc.getPage(p), tc = await page.getTextContent();
  const items = tc.items.filter(i => i.str.trim()).map(i => ({ x: i.transform[4], y: i.transform[5], s: i.str.trim() })).filter(i => i.y > 85);
  // gabungkan item menjadi baris visual
  const lines = [];
  items.sort((a, b) => b.y - a.y || a.x - b.x).forEach(i => { let L = lines.find(l => Math.abs(l.y - i.y) <= 2.5); if (!L) lines.push(L = { y: i.y, items: [] }); L.items.push(i); });
  lines.sort((a, b) => b.y - a.y);
  if (!started) { const h = lines.findIndex(l => l.items.some(i => i.s === 'HS') && l.items.some(i => /Staging/.test(i.s))); if (h < 0) { nonTable.push(p); continue; } started = true; lines.splice(0, h + 1); }
  // blok: mulai baru saat baris uraian diawali '-' atau saat baris berkode muncul padahal blok sudah punya kode
  const blocks = []; let cur = null;
  for (const l of lines) {
    const its = l.items.sort((a, b) => a.x - b.x);
    if (its.some(i => /paragraph 11|^Annex$|^Section$/.test(i.s)) && its.every(i => i.x > 470)) continue; // sisa header kolom
    const code = its.find(i => col(i.x) === 'code' && /^\d{8}$/.test(i.s));
    const d = its.filter(i => col(i.x) === 'desc');
    const startsDash = d.length && d[0].s.startsWith('-');
    const startsCap = d.length && /^[A-Z]/.test(d[0].s) && !startsDash;
    if (!cur || startsDash || (code && cur.code) || (startsCap && cur.code)) blocks.push(cur = { code: null, desc: [], base: [], stg: [], note: [], other: [], page: p, y: l.y });
    for (const i of its) { const c = col(i.x); if (c === 'code') { if (/^\d{8}$/.test(i.s)) cur.code = i.s; else cur.other.push(i.s); } else cur[c].push(i.s); }
  }
  for (const b of blocks) {
    if (b.code) { rows.push(b); last = b; }
    else if (last && !b.desc.join('').startsWith('-')) { // lanjutan dari halaman sebelumnya
      for (const k of ['desc', 'base', 'stg', 'note', 'other']) last[k].push(...b[k]);
    } else orphans.push({ page: p, text: [...b.desc, ...b.base, ...b.stg, ...b.note, ...b.other].join(' ') });
  }
}
const join = a => a.join(' ').replace(/\s*-\s*(?=-)/g, '-').replace(/\s+/g, ' ').trim();
const out = rows.map(b => ({ code: b.code, desc: join(b.desc).replace(/^((?:- ?)+)/, m => m.replace(/ /g, '') + ' ').replace(/(\w) - (\w)/g, '$1-$2'), base: join(b.base), stg: join(b.stg), note: join(b.note), other: join(b.other), page: b.page }));
fs.writeFileSync(outPath, JSON.stringify({ pages: doc.numPages, nonTable, orphans, rows: out }));
console.log('rows', out.length, 'orphans', orphans.length, 'nonTablePages', nonTable.length);
