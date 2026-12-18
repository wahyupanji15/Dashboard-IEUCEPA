// Minimal .xlsx reader (no dependencies, no Excel needed): returns sheet rows as arrays of strings.
const fs = require('fs'), zlib = require('zlib');

function unzip(file) {
  const b = fs.readFileSync(file), out = {};
  let e = b.length - 22; while (e >= 0 && b.readUInt32LE(e) !== 0x06054b50) e--;
  if (e < 0) throw new Error('Bukan file xlsx/zip: ' + file);
  let p = b.readUInt32LE(e + 16); const n = b.readUInt16LE(e + 10);
  for (let i = 0; i < n; i++) {
    const method = b.readUInt16LE(p + 10), csize = b.readUInt32LE(p + 20);
    const nl = b.readUInt16LE(p + 28), xl = b.readUInt16LE(p + 30), cl = b.readUInt16LE(p + 32), off = b.readUInt32LE(p + 42);
    const name = b.toString('utf8', p + 46, p + 46 + nl);
    const ds = off + 30 + b.readUInt16LE(off + 26) + b.readUInt16LE(off + 28);
    const raw = b.subarray(ds, ds + csize);
    out[name] = () => (method === 8 ? zlib.inflateRawSync(raw) : raw).toString('utf8');
    p += 46 + nl + xl + cl;
  }
  return out;
}
const dec = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'")
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d)).replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&amp;/g, '&');
const texts = xml => [...xml.matchAll(/<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g)].map(m => dec(m[1])).join('');
const colIdx = ref => { let n = 0; for (const ch of ref.replace(/\d+/g, '')) n = n * 26 + ch.charCodeAt(0) - 64; return n - 1; };

function readXlsx(file) {
  const z = unzip(file);
  const ss = z['xl/sharedStrings.xml'] ? [...z['xl/sharedStrings.xml']().matchAll(/<si>([\s\S]*?)<\/si>/g)].map(m => texts(m[1])) : [];
  const rels = {}; for (const m of z['xl/_rels/workbook.xml.rels']().matchAll(/<Relationship\b[^>]*>/g)) {
    const id = m[0].match(/Id="([^"]+)"/)[1], t = m[0].match(/Target="([^"]+)"/)[1];
    rels[id] = t.startsWith('/') ? t.slice(1) : 'xl/' + t.replace(/^\.\//, '');
  }
  const sheets = {};
  for (const m of z['xl/workbook.xml']().matchAll(/<sheet\b[^>]*>/g)) {
    const name = dec(m[0].match(/name="([^"]+)"/)[1]), rid = m[0].match(/r:id="([^"]+)"/)[1];
    sheets[name] = () => {
      const xml = z[rels[rid]](), rows = [];
      for (const r of xml.matchAll(/<row\b[^>]*?(?:\/>|>([\s\S]*?)<\/row>)/g)) {
        const rn = +(r[0].match(/\br="(\d+)"/) || [])[1] - 1, row = [];
        for (const c of (r[1] || '').matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
          const attrs = c[1], body = c[2] || '', ref = (attrs.match(/\br="([A-Z]+\d+)"/) || [])[1];
          const t = (attrs.match(/\bt="(\w+)"/) || [])[1], v = (body.match(/<v>([\s\S]*?)<\/v>/) || [])[1];
          let val = t === 's' ? ss[+v] : t === 'inlineStr' ? texts(body) : v != null ? dec(v) : '';
          if (t === 'n' || (!t && v != null)) { const num = Number(val); if (!isNaN(num)) val = String(+num.toPrecision(12)); }
          row[ref ? colIdx(ref) : row.length] = val ?? '';
        }
        rows[isNaN(rn) ? rows.length : rn] = Array.from(row, x => x ?? '');
      }
      return Array.from(rows, x => x || []);
    };
  }
  return sheets;
}
module.exports = { readXlsx };
