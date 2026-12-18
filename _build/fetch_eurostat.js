// Mengunduh perdagangan EU27-Indonesia per CN8 dari Eurostat Comext (dataset DS-045409), dua arah:
//   flow 1 (impor EU dari Indonesia = ekspor Indonesia) -> data/eurostat_ID_to_EU27_cn8.csv
//   flow 2 (ekspor EU ke Indonesia = impor Indonesia)   -> data/eurostat_EU27_to_ID_cn8.csv
// Menyimpan 3 tahun penuh terakhir. Usage: node fetch_eurostat.js [folderData]
const https = require('https'), fs = require('fs'), path = require('path');
const dataDir = process.argv[2] || path.join(__dirname, 'data');
const urlFor = flow => 'https://ec.europa.eu/eurostat/api/comext/dissemination/statistics/1.0/data/DS-045409' +
  '?freq=A&reporter=EU27_2020&partner=ID&flow=' + flow + '&indicators=VALUE_IN_EUROS&indicators=QUANTITY_IN_100KG' +
  '&sinceTimePeriod=' + (new Date().getFullYear() - 5) + '&format=JSON&lang=en';
function get(u) {
  return new Promise((res, rej) => https.get(u, r => {
    if (r.statusCode !== 200) { r.resume(); return rej(new Error('HTTP ' + r.statusCode + ' (coba lagi beberapa menit lagi)')); }
    const ch = []; r.on('data', c => ch.push(c)); r.on('end', () => res(Buffer.concat(ch).toString('utf8')));
  }).on('error', rej));
}
async function fetchFlow(flow, out) {
  console.log('Mengunduh dari Eurostat, flow ' + flow + '…');
  const j = JSON.parse(await get(urlFor(flow)));
  const [, , , , , nI, nT] = j.size;
  const P = j.dimension.product.category.index, I = j.dimension.indicators.category.index, T = j.dimension.time.category.index;
  const val = (p, ind, t) => j.value[(P[p] * nI + I[ind]) * nT + T[t]];
  // tahun penuh terakhir = tahun terbaru yang punya nilai TOTAL
  const years = Object.keys(T).filter(y => (val('TOTAL', 'VALUE_IN_EUROS', y) || 0) > 0).sort().slice(-3);
  if (years.length < 1) throw new Error('Tidak ada data tahunan.');
  const ly = years[years.length - 1];
  const head = ['cn8', ...years.map(y => 'v' + y), 'q' + ly + '_100kg'];
  const rows = [head.join(';')];
  rows.push(['TOTAL', ...years.map(y => val('TOTAL', 'VALUE_IN_EUROS', y) || 0), ''].join(';'));
  for (const p of Object.keys(P)) {
    if (!/^\d{8}$/.test(p)) continue;
    const r = [p, ...years.map(y => val(p, 'VALUE_IN_EUROS', y) || 0), val(p, 'QUANTITY_IN_100KG', ly) || 0];
    if (r.slice(1).some(x => x > 0)) rows.push(r.join(';'));
  }
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, '# Eurostat Comext DS-045409, diperbarui ' + j.updated + ', diunduh ' + new Date().toISOString().slice(0, 10) + '\n' + rows.join('\n'));
  console.log('Tersimpan:', out, '| tahun', years.join(', '), '| kode', rows.length - 2);
}
(async () => {
  await fetchFlow(1, path.join(dataDir, 'eurostat_ID_to_EU27_cn8.csv'));
  await fetchFlow(2, path.join(dataDir, 'eurostat_EU27_to_ID_cn8.csv'));
})().catch(e => { console.error('Gagal:', e.message); process.exit(1); });
