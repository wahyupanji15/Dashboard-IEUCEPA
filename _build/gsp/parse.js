// Mengurai Annex V (daftar produk GSP) dari teks PDF Reg. (EU) 978/2012 menjadi data/gsp_annexV.json.
// Cara pakai: node parse.js <teks_regulasi.txt> ../data/gsp_annexV.json
const fs=require('fs');
const [src,out]=process.argv.slice(2);
let ls=fs.readFileSync(src,'utf8').split(/\r?\n/);
const a=ls.findIndex(l=>/^\s*Section Chapter CN code Description/.test(l)), b=ls.findIndex((l,i)=>i>a&&/^\s*ANNEX VI\s*$/.test(l));
ls=ls.slice(a,b).map(l=>l.trim()).filter(l=>l&&!/^(EN (L|\d)|.*Official Journal of the European Union|Section Chapter|Sensitive\/|non-sensitive$|\[\[page)/.test(l));
const bounds=c=>{const d=c.replace(/\D/g,'');return [+d.padEnd(8,'0'),+d.padEnd(8,'9')]};
let sec='',ch='',recs=[],pend=[],desc='',lastFlag=null,amb=[];
const CODE=/^(ex )?(Chapter \d{1,2}|\d{4}(?: \d{2}){0,2})(?=\*?(?:\s|$))\*?(?: to$)?\s*(.*)$/;
const flush=f=>{pend.forEach(p=>{p.flag=f;p.desc=desc.trim();recs.push(p)});pend=[];desc='';lastFlag=f;};
let toNext=false;
for(let l of ls){
  let m;
  if(m=l.match(/^(S-\d+[a-z]?)\s+(.*)$/)){sec=m[1];l=m[2];}
  if((m=l.match(/^(\d{2}) ((?:ex )?(?:Chapter|\d{4}).*)$/))){ch=m[1];l=m[2];}
  let flag=null; const fm=l.match(/^(?:(.*\S)\s+)?(NS|S)$/); if(fm){l=fm[1]||'';flag=fm[2];}
  // a code row starts a new record only if we are not inside an unfinished description
  const inDesc=desc.length>0;
  m=l.match(CODE);
  const chapOk=m&&(/Chapter/.test(m[2])||m[2].slice(0,2)===ch);
  if(m&&chapOk&&!(inDesc)){
    const isTo=/^(ex )?\d{4}( \d{2}){0,2}\*? to$/.test(l);
    const code=/Chapter/.test(m[2])?m[2].replace(/\D/g,'').padStart(2,'0'):m[2];
    let [lo,hi]=bounds(code);
    if(toNext){pend[pend.length-1].hi=hi;toNext=false;}
    else pend.push({sec,code,ex:!!m[1],lo,hi});
    const tail=isTo?'':m[3]; if(isTo)toNext=true;
    // baris kode tanpa uraian yang langsung diikuti baris kode + uraian = lanjutan kelompok sebelumnya
    if(tail&&pend.length>1&&lastFlag){const cur=pend.pop();pend.forEach(p=>{p.flag=lastFlag;p.desc='(lanjutan)';recs.push(p)});pend=[cur];}
    if(tail){desc+=' '+tail;pend.forEach(p=>p.withDesc=true);}
  } else desc+=' '+l;
  if(flag)flush(flag);
}
if(pend.length)console.log('LEFT',pend,desc.slice(0,200));
fs.writeFileSync(out,JSON.stringify(recs));
console.log(recs.length,'S',recs.filter(r=>r.flag==='S').length,'NS',recs.filter(r=>r.flag==='NS').length);
