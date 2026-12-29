// Data untuk tab "Hambatan Non-Tarif": menandai pos CN 2023 di jadwal tarif EU dengan aturan di data/ntb.json.
// row[i] = daftar [indeks aturan, 1 jika "ex" (hanya sebagian pos yang kena)].
const fs = require('fs'), path = require('path');
module.exports = function (dir, lines) {
  const f = path.join(dir, 'ntb.json');
  if (!fs.existsSync(f)) return null;
  const { checked, measures } = JSON.parse(fs.readFileSync(f, 'utf8')), row = {}, miss = [];
  // nilai (EUR) dan volume (ton) tahun terakhir per kode CN8, untuk kategori kuota baja
  const T = path.join(dir, 'eurostat_ID_to_EU27_cn8.csv'), tr = !fs.existsSync(T) ? [] : fs.readFileSync(T, 'utf8').split(/\r?\n/)
    .map(r => r.split(';')).filter(c => /^\d{8}$/.test(c[0])).map(c => [c[0], +c[c.length - 2] || 0, (+c[c.length - 1] || 0) / 10, +c[c.length - 3] || 0]);
  measures.forEach((m, mi) => {
    const no = m.codes.filter(c => c[0] === '!').map(c => c.slice(1)), used = new Set();
    const inc = m.codes.filter(c => c[0] !== '!').map(c => c[0] === '~' ? [c.slice(1), 1] : [c, 0]);
    lines.forEach((l, i) => {
      if (no.some(c => l[0].startsWith(c))) return;
      const h = inc.filter(([c]) => l[0].startsWith(c)); if (!h.length) return;
      h.forEach(z => used.add(z[0]));
      (row[i] = row[i] || []).push([mi, h.every(z => z[1]) ? 1 : 0]);
    });
    if (m.k === 'sq') { const r = tr.filter(x => inc.some(([c]) => x[0].startsWith(c))); m.v = r.reduce((s, x) => s + x[1], 0); m.vp = r.reduce((s, x) => s + x[3], 0); m.q = Math.round(r.reduce((s, x) => s + x[2], 0)); }
    inc.forEach(([c]) => { if (!used.has(c)) miss.push(m.id + ':' + c); });
  });
  return { checked, measures: measures.map(({ codes, ...m }) => m), row, miss };
};
