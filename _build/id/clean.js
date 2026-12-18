// Rapikan hasil ekstraksi: kolom tarif/staging yang terbelah, tarif spesifik Rp
const fs = require('fs');
const J = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const fixes = { trq: 0, mop: 0, rp: 0 };
J.rows.forEach(r => {
  let m;
  if ((m = r.base.match(/^(.*?)\s*TRQ$/)) && /^-\s*\w+$/.test(r.stg)) { r.base = m[1]; r.stg = 'TRQ-' + r.stg.replace(/^-\s*/, ''); fixes.trq++; }
  if ((m = r.base.match(/^(.*?)\s*MOP$/)) && /^\d+$/.test(r.stg)) { r.base = m[1]; r.stg = 'MOP ' + r.stg; fixes.mop++; }
  if ((m = r.desc.match(/^(.*?)\s+(Rp\.?\s*[\d.]+,)\s*(.*)$/))) { r.desc = (m[1] + ' ' + m[3]).trim(); r.base = (m[2] + ' ' + r.base).replace(/\s*,\s*-\s*/g, ',-').replace(/\s+/g, ' '); fixes.rp++; }
  if ((m = r.desc.match(/^(.*?)\s+Rp\.?$/))) { r.desc = m[1]; r.base = 'Rp. ' + r.base; fixes.rp++; }
  r.base = r.base.replace(/\s*,\s*-\s*\//g, ',-/');
  r.num = /^\d+,\d+%$/.test(r.base) ? +r.base.replace('%', '').replace(',', '.') : null;
});
fs.writeFileSync(process.argv[3], JSON.stringify(J));
const cnt = f => { const o = {}; J.rows.forEach(r => { const k = f(r); o[k] = (o[k] || 0) + 1; }); return Object.entries(o).sort((a, b) => b[1] - a[1]); };
console.log('fixes', JSON.stringify(fixes));
console.log('rows', J.rows.length, '| orphans', J.orphans.length);
console.log('stg', JSON.stringify(cnt(r => r.stg)));
console.log('non-numeric base', JSON.stringify(cnt(r => r.num === null ? r.base : '(numeric)')));
console.log('desc without dash', J.rows.filter(r => !r.desc.startsWith('-')).length);
